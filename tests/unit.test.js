import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,statSync} from "node:fs";
import {normalize,matches} from "../js/destinations.js";
import {validateSamples} from "../js/data.js";
const read = p => readFileSync(new URL("../"+p,import.meta.url),"utf8");
const samples = JSON.parse(read("offline-data.json")).samples;
test("normalization and matching",()=>{
  assert.equal(normalize("  Páris, FRANCE "), "paris france");
  assert.ok(matches("Austin, Texas, USA","Austin Texas USA"));
  assert.ok(!matches("Austin, Texas, USA","Accra"));
  assert.ok(!matches("Austin",""));
  assert.ok(!matches("Austin","tin"));
});
test("all sample cities resolve uniquely",()=>{
  for(const d of samples.destinations) {
    assert.equal(samples.destinations.filter(x=>matches(x.name,d.name)).length,1);
    assert.equal(Object.keys(samples.weather).filter(k=>matches(d.name,k)).length,1);
    assert.ok(samples.traffic_examples.some(t=>matches(t.from,d.name.split(",")[0])));
  }
});
test("dataset validation rejects malformed data",()=>{
  assert.equal(validateSamples(samples),samples);
  for(const bad of [null,{}, {...samples,destinations:[null]}, {...samples,weather:{bad:{now:4}}}, {...samples,traffic_examples:[{from:"Austin"}]}]) assert.throws(()=>validateSamples(bad));
  assert.ok(!Object.hasOwn(samples,"visa"));
});
test("manifest and precache resources exist",()=>{
  const manifest=JSON.parse(read("manifest.json"));
  assert.equal(manifest.scope,"./");
  assert.equal(manifest.start_url,"./");
  assert.equal(manifest.display,"standalone");
  for(const icon of manifest.icons) assert.ok(statSync(new URL("../"+icon.src,import.meta.url)).size>0);
  const shell=read("service-worker.js").match(/const urls = \[([\s\S]*?)\]\.map/);
  assert.ok(shell);
  for(const path of JSON.parse("["+shell[1]+"]")) assert.ok(statSync(new URL("../"+path,import.meta.url)).isFile(),path);
});
test("HTML security baseline",()=>{
  const html=read("index.html");
  assert.ok(html.includes("script-src 'self'"));
  assert.ok(html.includes("object-src 'none'"));
  assert.ok(!/<script\s*>|\sonclick\s*=|<script[^>]+src=["']https?:/i.test(html));
  assert.ok(!/\.innerHTML\s*=/.test(read("js/app.js")));
});

import {parseLocations} from "../js/geocoding.js";
test("geocoding validates coordinates",()=>{assert.equal(parseLocations({results:[{name:"Accra",latitude:5.6,longitude:-0.2,country:"Ghana"},{name:"bad",latitude:999,longitude:0}]}).length,1);assert.deepEqual(parseLocations({}),[]);assert.throws(()=>parseLocations({error:true}));});

import {weatherLines,routeLines} from "../js/travel.js";
test("route estimates are validated and labeled",()=>{assert.ok(routeLines({code:"Ok",routes:[{distance:12000,duration:900}]}).includes("Estimated driving time: 15 minutes"));assert.throws(()=>routeLines({code:"NoRoute"}));});
test("weather rejects incomplete forecasts",()=>{assert.throws(()=>weatherLines({},3));const d={current:{temperature_2m:20,wind_speed_10m:10,time:"2026-11-28T10:00"},daily:{time:["2026-11-28"],temperature_2m_min:[10],temperature_2m_max:[22],precipitation_probability_max:[5]}};assert.ok(weatherLines(d,1).some(x=>x.includes("10–22")));assert.throws(()=>weatherLines(d,3));});

import {validateTrip,authorityFor} from "../js/visa.js";
test("visa checklist validates inputs and only returns curated links",()=>{const trip={nationality:"Ghana",destination:"United Kingdom",passport:"ordinary",purpose:"tourism",days:14};assert.equal(validateTrip(trip).days,14);assert.throws(()=>validateTrip({...trip,days:0}));assert.throws(()=>validateTrip({...trip,purpose:"invalid"}));assert.equal(authorityFor("GB")[1],"https://www.gov.uk/check-uk-visa");assert.equal(authorityFor("__proto__"),null);});

test("release shell uses cache-first and reload precache",()=>{const sw=read("service-worker.js");assert.ok(sw.includes('cache:"reload"'));assert.ok(sw.indexOf("if (cached) return cached")<sw.indexOf("await fetch(request)"));});

import {matchingAuthority} from "../js/visa.js";
test("authority must match destination",()=>{assert.equal(matchingAuthority("GB"," UK ")[1],"https://www.gov.uk/check-uk-visa");assert.equal(matchingAuthority("GB","Ghana"),null);assert.equal(matchingAuthority("__proto__","Ghana"),null);});
test("travel form fails closed",()=>{const html=read("index.html");assert.ok(html.includes("form-action 'none'"));assert.ok(html.includes('id="visaFields" disabled'));assert.ok(!/name="(nationality|destination|passport|purpose|days)"/.test(html));});

test("release attribution and source links are visible in application footer",()=>{
  const html=read("index.html");
  for(const url of ["https://open-meteo.com/","https://www.geonames.org/","https://www.openstreetmap.org/copyright","https://www.openstreetmap.org/fixthemap"])
    assert.ok(html.includes('href="'+url+'"'),url);
  assert.ok(html.includes("Driving estimates exclude live congestion"));
  assert.ok(html.includes("Evaluation candidate"));
});
test("privacy notice covers actual local checklist fields",()=>{
  const privacy=read("PRIVACY.md");
  for(const field of ["passport nationality","destination country","passport type","travel purpose","duration"])
    assert.ok(privacy.toLowerCase().includes(field),field);
  assert.ok(privacy.includes("locally in browser memory"));
});

import {ProviderRateLimitError,providerFailureMessage} from "../js/travel.js";
test("provider-specific 429 messages and generic failures remain distinct",()=>{
 assert.equal(providerFailureMessage(new ProviderRateLimitError(120),"Routing"),"Routing provider rate limit reached (HTTP 429). Wait at least 2 minute(s) before retrying.");
 assert.equal(providerFailureMessage(new ProviderRateLimitError(null),"City search"),"City search provider rate limit reached (HTTP 429). Please try again later.");
 assert.equal(providerFailureMessage(new Error("offline"),"Routing"),"Routing unavailable. Try again.");
});
