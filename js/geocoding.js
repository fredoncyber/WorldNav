export function parseLocations(payload) {
 if (!payload || typeof payload !== "object" || payload.error || (payload.results !== undefined && !Array.isArray(payload.results))) throw new Error("Invalid geocoding response");
 return (payload.results || []).filter(x=>x && typeof x.name==="string" && x.name.trim() && Number.isFinite(x.latitude) && Math.abs(x.latitude)<=90 && Number.isFinite(x.longitude) && Math.abs(x.longitude)<=180).slice(0,10).map(x=>({name:x.name.slice(0,200),region:typeof x.admin1==="string"?x.admin1.slice(0,200):"",country:typeof x.country==="string"?x.country.slice(0,200):"",latitude:x.latitude,longitude:x.longitude}));
}
export async function searchLocations(query) {
 const name=query.trim();
 if(name.length<2 || name.length>120) throw new Error("Invalid query");
 const url=new URL("https://geocoding-api.open-meteo.com/v1/search");
 url.search=new URLSearchParams({name,count:"10",language:"en",format:"json"});
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),10000);
 try {
 const response=await fetch(url,{signal:controller.signal,credentials:"omit",redirect:"error",cache:"no-store",referrerPolicy:"no-referrer"});
 if(!response.ok) throw new Error("Geocoding unavailable");
 return parseLocations(await response.json());
 } finally {clearTimeout(timer);}
}
