export class ProviderRateLimitError extends Error {
 constructor(retryAfterSeconds=null) {
  super("Provider rate limit reached");
  this.name="ProviderRateLimitError";
  this.retryAfterSeconds=retryAfterSeconds;
 }
}
function retryAfterSeconds(header) {
 if(!header) return null;
 const value=header.trim();
 if(/^\d{1,7}$/.test(value)) {
  const seconds=Number(value);
  return seconds<=604800 ? seconds : null;
 }
 const date=Date.parse(value);
 if(!Number.isFinite(date)) return null;
 const seconds=Math.ceil((date-Date.now())/1000);
 return seconds>=0&&seconds<=604800 ? seconds : null;
}
export function weatherFailureMessage(error) {
 if(error instanceof ProviderRateLimitError) {
  const seconds=error.retryAfterSeconds;
  const wait=Number.isFinite(seconds)&&seconds>0
   ? " Wait at least "+Math.ceil(seconds/60)+" minute(s) before retrying."
   : " Please try again later.";
  return "Weather provider rate limit reached (HTTP 429)."+wait;
 }
 return "Weather unavailable. Try again.";
}
export function providerFailureMessage(error,service) {
 if(error instanceof ProviderRateLimitError) {
  const wait=Number.isFinite(error.retryAfterSeconds)&&error.retryAfterSeconds>0
    ? " Wait at least "+Math.ceil(error.retryAfterSeconds/60)+" minute(s) before retrying."
    : " Please try again later.";
  return service+" provider rate limit reached (HTTP 429)."+wait;
 }
 return service+" unavailable. Try again.";
}
export async function requestJSON(url) {
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),12000);
 try {
 const response=await fetch(url,{signal:controller.signal,credentials:"omit",redirect:"error",cache:"no-store",referrerPolicy:"no-referrer"});
 if(response.status===429) throw new ProviderRateLimitError(retryAfterSeconds(response.headers.get("Retry-After")));
 if(!response.ok) throw new Error("Provider unavailable");
 return await response.json();
 } finally {clearTimeout(timer);}
}
export function weatherLines(data,days) {
 const c=data?.current,d=data?.daily;
 if(!Number.isFinite(c?.temperature_2m)||!Number.isFinite(c?.wind_speed_10m)||typeof c.time!=="string"||!Array.isArray(d?.time)||!Array.isArray(d.temperature_2m_min)||!Array.isArray(d.temperature_2m_max)||!Array.isArray(d.precipitation_probability_max)) throw new Error("Invalid weather");
 const lines=["Current model estimate: "+c.temperature_2m+" °C; wind "+c.wind_speed_10m+" km/h","Valid at "+c.time+" ("+(data.timezone||"local time")+")","Source: Open-Meteo; retrieved "+new Date().toISOString()];
 for(let i=0;i<days;i++){
 if(typeof d.time[i]!=="string"||![d.temperature_2m_min[i],d.temperature_2m_max[i]].every(Number.isFinite)) throw new Error("Incomplete forecast");
 const rain=d.precipitation_probability_max[i];
 lines.push(d.time[i]+": "+d.temperature_2m_min[i]+"–"+d.temperature_2m_max[i]+" °C; precipitation probability "+(Number.isFinite(rain)?rain+"%":"unavailable"));
 }
 return lines;
}
export async function getWeather(location,days) {
 const url=new URL("https://api.open-meteo.com/v1/forecast");
 url.search=new URLSearchParams({latitude:location.latitude,longitude:location.longitude,current:"temperature_2m,wind_speed_10m",daily:"temperature_2m_min,temperature_2m_max,precipitation_probability_max",timezone:"auto",forecast_days:String(days)});
 return weatherLines(await requestJSON(url),days);
}
export function routeLines(data) {
 const route=data?.routes?.[0];
 if(data?.code!=="Ok"||!Number.isFinite(route?.distance)||route.distance<0||!Number.isFinite(route?.duration)||route.duration<0) throw new Error("No driving route");
 return ["Distance: "+(route.distance/1000).toFixed(1)+" km","Estimated driving time: "+Math.round(route.duration/60)+" minutes","Not live traffic: excludes current congestion and incidents.","Source: OSRM / OpenStreetMap; retrieved "+new Date().toISOString()];
}
export async function getRoute(origin,destination) {
 const coords=[origin,destination].map(p=>p.longitude+","+p.latitude).join(";");
 const url=new URL("https://routing.openstreetmap.de/routed-car/route/v1/driving/"+coords);
 url.search=new URLSearchParams({overview:"false",steps:"false"});
 return routeLines(await requestJSON(url));
}
