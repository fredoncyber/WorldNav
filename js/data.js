const string = v => typeof v === "string" && v.length > 0 && v.length <= 2000;
const strings = v => Array.isArray(v) && v.length <= 100 && v.every(string);
const record = v => v !== null && typeof v === "object" && !Array.isArray(v);
export function validateSamples(data) {
  if (!record(data) || !Array.isArray(data.destinations) || data.destinations.length > 1000 ||
      !data.destinations.every(d => record(d) && ["name","overview","best_time"].every(k => string(d[k])) &&
      ["top_attractions","food","tips"].every(k => strings(d[k]))) ||
      !record(data.weather) || !Object.entries(data.weather).every(([k,w]) => string(k) && record(w) && string(w.now) && strings(w["3day"])) ||
      !Array.isArray(data.traffic_examples) || data.traffic_examples.length > 1000 ||
      !data.traffic_examples.every(t => record(t) && ["from","to","advice"].every(k => string(t[k])))) {
    throw new Error("Invalid demonstration dataset");
  }
  return data;
}
let dataset;
export async function loadData() {
  if (dataset) return dataset;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(new URL("../offline-data.json", import.meta.url), {signal:controller.signal,cache:"no-cache",credentials:"omit",redirect:"error"});
    if (!response.ok) throw new Error("Data request failed");
    dataset = validateSamples((await response.json()).samples);
    return dataset;
  } finally { clearTimeout(timer); }
}
