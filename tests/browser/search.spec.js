import {test,expect} from "@playwright/test";
test("search, no fallback and feature cards",async({page})=>{
 await page.goto("/");
 const input=page.locator("#locationInput");
 await input.fill("Austin Texas USA");
 await input.press("Enter");
 await expect(page.locator("#placesResults")).toContainText("Zilker Park");
 await expect(page.locator("#weatherResults")).toContainText("not a live forecast");
 await expect(page.locator("#trafficResults")).toContainText("Austin Downtown");
 await expect(page.locator("#visaResults")).toContainText("No verified visa");
 for(const panel of ["places","weather","traffic","visa"]){
   await page.locator('[data-panel="'+panel+'Section"]').click();
   await expect(page.locator("#"+panel+"Section")).toBeVisible();
   await expect(page.locator("#searchStatus")).toContainText("Showing local demonstration data");
 }
 await input.fill("Accra");
 await page.locator("#btnSearch").click();
 await expect(page.locator("#searchStatus")).toContainText("Destination unavailable");
 await expect(page.locator("#placesResults")).not.toContainText("Zilker Park");
 await input.fill("");
 await input.press("Enter");
 await expect(page.locator("#searchStatus")).toContainText("Enter a destination");
});
test("offline reload and search",async({page,context})=>{
 await page.goto("/");
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
 await expect.poll(()=>page.evaluate(()=>Boolean(navigator.serviceWorker.controller))).toBe(true);
 await context.setOffline(true);
 await page.reload();
 await page.locator("#locationInput").fill("Paris");
 await page.locator("#btnSearch").click();
 await expect(page.locator("#placesResults")).toContainText("Eiffel Tower");
});
test("failed data request is visible",async({browser})=>{
 const context=await browser.newContext({serviceWorkers:"block"});
 try{
 const page=await context.newPage();
 await page.route("**/offline-data.json",route=>route.fulfill({status:503,body:"Unavailable"}));
 await page.goto("http://127.0.0.1:8765/");
 await page.locator("#locationInput").fill("Tokyo");
 await page.locator("#btnSearch").click();
 await expect(page.locator("#searchStatus")).toContainText("Could not load destination data");
 await expect(page.locator("#btnSearch")).toBeEnabled();
 }finally{await context.close();}
});

test("online city selection uses explicit geographic match",async({page})=>{
 await page.route("https://geocoding-api.open-meteo.com/**",route=>route.fulfill({json:{results:[{name:"Springfield",admin1:"Illinois",country:"United States",latitude:39.8,longitude:-89.6},{name:"Springfield",admin1:"Missouri",country:"United States",latitude:37.2,longitude:-93.3}]},headers:{"access-control-allow-origin":"*"}}));
 await page.goto("/");
 await page.locator("#searchMode").selectOption("online");
 await page.locator("#locationInput").fill("Springfield");
 await page.locator("#btnSearch").click();
 await expect(page.locator(".destination-choice")).toHaveCount(2);
 await page.getByRole("button",{name:/Springfield, Missouri/}).click();
 await expect(page.locator("#placesResults")).toContainText("37.2000");
 await expect(page.locator("#searchStatus")).toContainText("Missouri");
});

test("online weather and route estimates",async({page})=>{
 const headers={"access-control-allow-origin":"*"};
 await page.route("https://geocoding-api.open-meteo.com/**",route=>{
 const name=new URL(route.request().url()).searchParams.get("name");
 return route.fulfill({headers,json:{results:[{name,country:"United States",latitude:30,longitude:name==="Austin"?-97:-98}]}});
 });
 await page.route("https://api.open-meteo.com/**",route=>route.fulfill({headers,json:{timezone:"America/Chicago",current:{temperature_2m:20,wind_speed_10m:10,time:"2026-11-28T10:00"},daily:{time:["2026-11-28","2026-11-29","2026-11-30"],temperature_2m_min:[10,11,12],temperature_2m_max:[20,21,22],precipitation_probability_max:[5,10,15]}}}));
 await page.route("https://routing.openstreetmap.de/**",route=>route.fulfill({headers,json:{code:"Ok",routes:[{distance:120000,duration:5400}]}}));
 await page.goto("/");
 await page.locator("#searchMode").selectOption("online");
 await page.locator("#locationInput").fill("Austin");
 await page.locator("#btnSearch").click();
 await page.locator("#locationChoices button").click();
 await page.locator("#loadWeather").click();
 await expect(page.locator("#weatherResults")).toContainText("20 °C");
 await page.locator("#originInput").fill("San Antonio");
 await page.locator("#findOrigin").click();
 await page.locator("#originChoices button").click();
 await expect(page.locator("#trafficResults")).toContainText("90 minutes");
 await expect(page.locator("#trafficResults")).toContainText("Not live traffic");
});

test("visa checklist works without city search",async({page})=>{
 await page.goto("/");
 await page.locator('[data-panel="visaSection"]').click();
 await page.locator("#visaNationality").fill("Ghana");
 await page.locator("#visaDestination").fill("United Kingdom");
 await page.locator("#visaDays").fill("14");
 await page.locator("#visaAuthority").selectOption("GB");
 await page.getByRole("button",{name:"Prepare verification checklist"}).click();
 await expect(page.locator("#visaChecklist")).toContainText("no eligibility decision");
 await expect(page.locator("#visaChecklist a")).toHaveAttribute("href","https://www.gov.uk/check-uk-visa");
 await page.locator("#visaDays").fill("15");
 await expect(page.locator("#visaChecklist")).toBeEmpty();
});

test("mismatched authority is not linked",async({page})=>{
 await page.goto("/");
 await page.locator('[data-panel="visaSection"]').click();
 await page.locator("#visaNationality").fill("Ghana");
 await page.locator("#visaDestination").fill("France");
 await page.locator("#visaDays").fill("14");
 await page.locator("#visaAuthority").selectOption("GB");
 await page.getByRole("button",{name:"Prepare verification checklist"}).click();
 await expect(page.locator("#visaChecklist a")).toHaveCount(0);
 await expect(page.locator("#visaChecklist")).toContainText("No matching curated");
});
test("travel controls disabled without JavaScript",async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false});
 try{const page=await context.newPage();await page.goto("http://127.0.0.1:8765/");await expect(page.locator("#visaNationality")).toBeDisabled();await expect(page.locator("#visaForm button")).toBeDisabled();}finally{await context.close();}
});

test("online results survive navigation and forecast changes invalidate stale data",async({page})=>{
 const headers={"access-control-allow-origin":"*"};
 await page.route("https://geocoding-api.open-meteo.com/**",route=>route.fulfill({headers,json:{results:[{name:"Austin",country:"United States",latitude:30,longitude:-97}]}}));
 await page.route("https://api.open-meteo.com/**",route=>{
 const days=Number(new URL(route.request().url()).searchParams.get("forecast_days"));
 const arr=Array.from({length:days},(_,i)=>i);
 return route.fulfill({headers,json:{timezone:"America/Chicago",current:{temperature_2m:20,wind_speed_10m:10,time:"2026-11-28T10:00"},daily:{time:arr.map(i=>"2026-12-0"+(i+1)),temperature_2m_min:arr.map(()=>10),temperature_2m_max:arr.map(()=>20),precipitation_probability_max:arr.map(()=>5)}}});
 });
 await page.goto("/");
 await page.locator("#searchMode").selectOption("online");
 await page.locator("#locationInput").fill("Austin");
 await page.locator("#btnSearch").click();
 await page.locator("#locationChoices button").click();
 await page.locator("#forecastDays").selectOption("7");
 await page.locator("#loadWeather").click();
 await expect(page.locator("#weatherResults")).toContainText("2026-12-07");
 await page.locator('[data-panel="placesSection"]').click();
 await page.locator('[data-panel="weatherSection"]').click();
 await expect(page.locator("#weatherResults")).toContainText("2026-12-07");
 await page.locator("#forecastDays").selectOption("3");
 await expect(page.locator("#weatherResults")).toContainText("Forecast length changed");
 await expect(page.locator("#weatherResults")).not.toContainText("2026-12-07");
});

test("mobile layout and keyboard navigation",async({page})=>{
 await page.setViewportSize({width:320,height:720});
 await page.goto("/");
 await page.keyboard.press("Tab");
 await expect(page.getByRole("link",{name:"Skip to main content"})).toBeFocused();
 await page.keyboard.press("Enter");
 await expect(page.locator("#mainContent")).toBeFocused();
 await page.locator('[data-panel="visaSection"]').click();
 await expect(page.locator('[data-panel="visaSection"]')).toHaveAttribute("aria-pressed","true");
 await expect(page.locator("#visaNationality")).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
});

test("weather HTTP 429 displays rate-limit guidance without repeated requests",async({page})=>{
 const headers={"access-control-allow-origin":"*"};
 await page.route("https://geocoding-api.open-meteo.com/**",route=>route.fulfill({headers,json:{results:[{name:"Austin",admin1:"Texas",country:"United States",latitude:30.26,longitude:-97.74}]}}));
 let requests=0;
 await page.route("https://api.open-meteo.com/**",route=>{requests++;return route.fulfill({status:429,headers:{...headers,"retry-after":"3600","access-control-expose-headers":"retry-after"},body:"Rate limited"});});
 await page.goto("/");
 await page.locator("#searchMode").selectOption("online");
 await page.locator("#locationInput").fill("Austin");
 await page.locator("#btnSearch").click();
 await page.locator("#locationChoices button").click();
 await page.locator("#loadWeather").click();
 await expect(page.locator("#weatherResults")).toContainText("rate limit reached (HTTP 429)");
 await expect(page.locator("#weatherResults")).toContainText("60 minute(s)");
 await page.locator("#loadWeather").click();
 expect(requests).toBe(1);
});

test("geocoding HTTP 429 is explained and repeated searches do not recontact the provider",async({page})=>{
 const headers={"access-control-allow-origin":"*","access-control-expose-headers":"retry-after"};
 let requests=0;
 await page.route("https://geocoding-api.open-meteo.com/**",route=>{
   requests++;
   return route.fulfill({status:429,headers:{...headers,"retry-after":"3600"},body:"Rate limited"});
 });
 await page.goto("/");
 await page.locator("#searchMode").selectOption("online");
 await page.locator("#locationInput").fill("Austin");
 await page.locator("#btnSearch").click();
 await expect(page.locator("#searchStatus")).toContainText("City search provider rate limit reached (HTTP 429)");
 await expect(page.locator("#searchStatus")).toContainText("60 minute(s)");
 await page.locator("#locationInput").fill("Dallas");
 // Wait out the normal one-second UI search throttle before testing the longer provider 429 cooldown.
 await page.waitForTimeout(1100);
 await page.locator("#btnSearch").click();
 await expect(page.locator("#searchStatus")).toContainText("rate limit reached (HTTP 429)");
 expect(requests).toBe(1);
});
test("routing HTTP 429 is explained and repeated requests are suppressed",async({page})=>{
 const headers={"access-control-allow-origin":"*","access-control-expose-headers":"retry-after"};
 await page.route("https://geocoding-api.open-meteo.com/**",route=>{
  const name=new URL(route.request().url()).searchParams.get("name");
  return route.fulfill({headers,json:{results:[{name,admin1:"Texas",country:"United States",latitude:name==="Austin"?30:29,longitude:-97}]}});
 });
 let requests=0;
 await page.route("https://routing.openstreetmap.de/**",route=>{
   requests++;
   return route.fulfill({status:429,headers:{...headers,"retry-after":"3600"},body:"Rate limited"});
 });
 await page.goto("/");
 await page.locator("#searchMode").selectOption("online");
 await page.locator("#locationInput").fill("Austin");
 await page.locator("#btnSearch").click();
 await page.locator("#locationChoices button").click();
 await page.locator("#originInput").fill("San Antonio");
 await page.locator("#findOrigin").click();
 await page.locator("#originChoices button").click();
 await expect(page.locator("#trafficResults")).toContainText("Routing provider rate limit reached (HTTP 429)");
 await expect(page.locator("#trafficResults")).toContainText("60 minute(s)");
 await page.locator("#originInput").fill("Houston");
 await page.locator("#findOrigin").click();
 await expect(page.locator("#trafficResults")).toContainText("Routing provider rate limit reached (HTTP 429)");
 expect(requests).toBe(1);
});

// Regression: browser-computed logo size must match the intended larger header artwork.
test("site header displays original WorldNav logo at readable size",async({page})=>{
 await page.goto("/");
 const logo=page.locator(".site-header img");
 await expect(logo).toHaveAttribute("src","./icons/icon-192.png");
 await expect(logo).toBeVisible();
 const info=await logo.evaluate(async image=>{
  await image.decode();
  const style=getComputedStyle(image);
  return {naturalWidth:image.naturalWidth,naturalHeight:image.naturalHeight,width:parseFloat(style.width),height:parseFloat(style.height)};
 });
 expect(info.naturalWidth).toBe(192);
 expect(info.naturalHeight).toBe(192);
 expect(info.width).toBeGreaterThanOrEqual(80);
 expect(info.height).toBeGreaterThanOrEqual(80);
});

test("website metadata and dynamic travel results expose accessible status updates",async({page})=>{
 await page.goto("/");
 await expect(page.locator('meta[name="description"]')).toHaveAttribute("content",/WorldNav/);
 for(const id of ["weatherResults","trafficResults"]){
  const region=page.locator("#"+id);
  await expect(region).toHaveAttribute("role","status");
  await expect(region).toHaveAttribute("aria-live","polite");
  await expect(region).toHaveAttribute("aria-atomic","true");
 }
 await expect(page.locator(".site-header img")).toBeVisible();
});
