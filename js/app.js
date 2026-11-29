import {normalize, matches} from "./destinations.js";
import {loadData} from "./data.js";
import {searchLocations} from "./geocoding.js";
import {getWeather,getRoute,ProviderRateLimitError,weatherFailureMessage,providerFailureMessage} from "./travel.js";
import {setupVisa} from "./visa.js";
setupVisa();
(() => {
      "use strict";
      const $ = id => document.getElementById(id);
      const panels = ["places", "weather", "traffic", "visa"];
      let pending = false;
      let selected = null;
      let generation=0;
      let weatherRequest=0,routeRequest=0;
      let weatherBusy=false, originBusy=false, routeBusy=false;
      let weatherRetryUntil=0,weatherRateLimitNotice="";
      let routeRetryUntil=0,routeRateLimitNotice="";
      let lastWeather=-Infinity,lastOrigin=-Infinity,lastRoute=-Infinity,lastSearch=-Infinity;
      const cooldown=1000;
      $("forecastDays").addEventListener("change",()=>{weatherRequest++;if(selected)render("weather",locationLabel(selected),["Forecast length changed. Select Get weather."]);});
      const locationLabel=p=>[p.name,p.region,p.country].filter(Boolean).join(", ");
      $("loadWeather").addEventListener("click",async()=>{
        if(!selected||mode.value!=="online"||weatherBusy)return;
        if(Date.now()<weatherRetryUntil){
          render("weather",locationLabel(selected),[weatherRateLimitNotice]);
          return;
        }
        if(performance.now()-lastWeather<cooldown)return;
        weatherBusy=true;lastWeather=performance.now();$("loadWeather").disabled=true;
        const location=selected, token=generation, request=++weatherRequest;
        render("weather",locationLabel(location),["Loading forecast…"]);
        try{
          const lines=await getWeather(location,Number($("forecastDays").value));
          if(token===generation&&request===weatherRequest){weatherRetryUntil=0;weatherRateLimitNotice="";render("weather",locationLabel(location),lines);}
        }catch(error){
          if(error instanceof ProviderRateLimitError){
            const seconds=error.retryAfterSeconds??60;
            weatherRetryUntil=Date.now()+seconds*1000;
            weatherRateLimitNotice=weatherFailureMessage(error);
          }
          if(token===generation&&request===weatherRequest)render("weather",locationLabel(location),[weatherFailureMessage(error)]);
        }finally{weatherBusy=false;$("loadWeather").disabled=false;}
      });
      $("originInput").addEventListener("input",()=>{routeRequest++;$("originChoices").replaceChildren();render("traffic","Route",["Select an origin."]);});
      $("findOrigin").addEventListener("click",async()=>{
        if(!selected||mode.value!=="online"||originBusy||routeBusy)return;
        if(Date.now()<routeRetryUntil){render("traffic","Route",[routeRateLimitNotice]);return;}
        if(performance.now()-lastOrigin<cooldown)return;
        if($("originInput").value.trim().length<2){render("traffic","Route",["Enter at least two characters."]);return;}
        originBusy=true;lastOrigin=performance.now();$("findOrigin").disabled=true;
        const destination=selected,token=generation,request=++routeRequest;
        const root=$("originChoices");root.replaceChildren();
        render("traffic","Route",["Finding origin…"]);
        try{
          const locations=await searchLocations($("originInput").value);
          if(token!==generation||request!==routeRequest)return;
          render("traffic","Route",[locations.length?"Choose your origin.":"No origin found."]);
          for(const origin of locations){
            const button=document.createElement("button");button.type="button";button.className="destination-choice";button.textContent=locationLabel(origin);
            button.addEventListener("click",async()=>{
              if(token!==generation||request!==routeRequest||routeBusy||performance.now()-lastRoute<cooldown)return;
              routeBusy=true;lastRoute=performance.now();$("findOrigin").disabled=true;
              const current=++routeRequest;root.replaceChildren();
              const label=locationLabel(origin)+" → "+locationLabel(destination);
              render("traffic",label,["Calculating route…"]);
              try{
                const lines=await getRoute(origin,destination);
                if(token===generation&&current===routeRequest){routeRetryUntil=0;routeRateLimitNotice="";render("traffic",label,lines);}
              }catch(error){
                if(error instanceof ProviderRateLimitError){
                  routeRetryUntil=Date.now()+(error.retryAfterSeconds??60)*1000;
                  routeRateLimitNotice=providerFailureMessage(error,"Routing");
                }
                if(token===generation&&current===routeRequest)render("traffic",label,[error instanceof ProviderRateLimitError?routeRateLimitNotice:"Driving route unavailable. Try another origin."]);
              }finally{routeBusy=false;$("findOrigin").disabled=false;}
            });root.append(button);
          }
        }catch{if(token===generation&&request===routeRequest)render("traffic","Route",["Origin search unavailable. Enter a city and retry."]);}finally{originBusy=false;if(!routeBusy)$("findOrigin").disabled=false;}
      });
      const mode = $("searchMode"), choices = $("locationChoices");
      function clearSelection() {
        $("visaDestination").value=""; $("visaChecklist").replaceChildren(); $("visaAuthority").value="";
        generation++; selected = null; $("weatherControls").classList.add("hidden"); $("routeControls").classList.add("hidden"); $("originChoices").replaceChildren(); choices.replaceChildren(); choices.classList.add("hidden");
        show([]); $("searchStatus").textContent="";
      }
      mode.addEventListener("change",clearSelection);
      $("locationInput").addEventListener("input",clearSelection);
      function showOnline(location,names) {
        const label=[location.name,location.region,location.country].filter(Boolean).join(", ");
        show(names);
        render("places",label,["Coordinates: "+location.latitude.toFixed(4)+", "+location.longitude.toFixed(4),"Source: Open-Meteo / GeoNames. Attractions not yet integrated."]);
        generation++; $("originChoices").replaceChildren();
        $("weatherControls").classList.remove("hidden"); $("routeControls").classList.remove("hidden");
        render("weather",label,["Choose forecast length and select Get weather."]);
        render("traffic",label,["Enter an origin city to estimate driving distance and duration."]);
        if($("visaDestination").value!==location.country){$("visaDestination").value=location.country; $("visaChecklist").replaceChildren(); $("visaAuthority").value="";}
        render("visa",label,["No verified visa determination is available."]);
        $("searchStatus").textContent="Selected destination: "+label;
      }
      async function onlineSearch(query,names) {
        if(selected){show(names);return;}
        choices.replaceChildren(); choices.classList.add("hidden");
        const locations=await searchLocations(query);
        if(!locations.length){$("searchStatus").textContent="No online destinations found.";return;}
        const heading=document.createElement("h3");heading.textContent="Choose your destination";choices.append(heading);
        for(const location of locations){
          const button=document.createElement("button");button.type="button";button.className="destination-choice";
          button.textContent=[location.name,location.region,location.country].filter(Boolean).join(", ")+" ("+location.latitude.toFixed(2)+", "+location.longitude.toFixed(2)+")";
          button.addEventListener("click",()=>{selected=location;choices.classList.add("hidden");showOnline(location,names);});
          choices.append(button);
        }
        choices.classList.remove("hidden");show([]);$("searchStatus").textContent="Select the correct destination.";
      }
      function show(names) {
        panels.forEach(p => $(p + "Section").classList.toggle("hidden", !names.includes(p)));
        document.querySelectorAll("[data-panel]").forEach(button=>button.setAttribute("aria-pressed",String(names.includes(button.dataset.panel.replace("Section","")))));
      }
      function render(panel, title, lines) {
        const root = $(panel + "Results");
        const heading = document.createElement("h3");
        heading.className = "font-semibold text-lg mb-2";
        heading.textContent = title;
        const list = document.createElement("ul");
        list.className = "space-y-2";
        lines.forEach(line => {
          const item = document.createElement("li");
          item.textContent = String(line);
          list.append(item);
        });
        root.replaceChildren(heading, list);
      }
      async function search(names = panels) {
        if (pending) return;
        if(mode.value==="online"&&selected){show(names);return;}
        if(mode.value==="online"&&performance.now()-lastSearch<cooldown)return;
        const query = $("locationInput").value.trim();
        show(names);
        panels.forEach(p => render(p, "No result yet", []));
        if (query.length > 120 || !normalize(query)) {
          $("searchStatus").textContent = "Enter a destination of 1–120 characters.";
          $("locationInput").focus();
          return;
        }
        pending = true;
        if(mode.value==="online")lastSearch=performance.now();
        $("btnSearch").disabled = true;
        mode.disabled=true; $("locationInput").disabled=true;
        $("searchStatus").textContent = "Loading destination information…";
        try {
          if(mode.value==="online"){await onlineSearch(query,names);return;}
          const data = await loadData();
          const candidates = data.destinations.filter(d => matches(d.name, query));
          if (candidates.length !== 1) {
            const message = candidates.length ? "Multiple matches. Enter a more specific city." :
              "Destination unavailable in the local dataset.";
            $("searchStatus").textContent = message;
            panels.forEach(p => render(p, message, []));
            return;
          }
          const d = candidates[0];
          const city = d.name.split(",")[0].trim();
          const array = value => Array.isArray(value) ? value : [];
          render("places", d.name, [d.overview, "Attractions: " + array(d.top_attractions).join(", "),
            "Local food: " + array(d.food).join(", "), "Best time: " + (d.best_time || "Unavailable"),
            ...array(d.tips)].filter(Boolean));
          const weatherKeys = Object.keys(data.weather).filter(k => matches(d.name, k));
          const w = weatherKeys.length === 1 ? data.weather[weatherKeys[0]] : null;
          render("weather", d.name, w ? ["Illustrative sample — not a live forecast.",
            "Example conditions: " + w.now, ...array(w["3day"])] : ["No matching weather sample."]);
          const routes = data.traffic_examples.filter(t => matches(t.from, city));
          render("traffic", d.name, routes.length ? ["Illustrative routes — not live traffic.",
            ...routes.map(t => t.from + " → " + t.to + ": " + t.advice)] : ["No matching route sample."]);
          render("visa", "Visa verification required", [
            "No verified visa determination is available.",
            "Requirements depend on nationality, passport type, purpose and duration.",
            "Consult the destination country's official immigration authority or consulate before travel."
          ]);
          $("searchStatus").textContent = "Showing local demonstration data for " + d.name + ".";
        } catch (error) {
          $("searchStatus").textContent = mode.value==="online"
            ? error instanceof ProviderRateLimitError?providerFailureMessage(error,"City search"):"Online destination search unavailable. Check your connection and try again."
            : "Could not load destination data. Check your connection and try again.";
          panels.forEach(p => render(p, "Data unavailable", []));
          console.warn("WorldNav data loading failed");
        } finally {
          pending = false;
          $("btnSearch").disabled = false;
          mode.disabled=false; $("locationInput").disabled=false;
        }
      }
      $("btnSearch").addEventListener("click", () => search());
      $("locationInput").addEventListener("keydown", event => {
        if (event.key === "Enter") { event.preventDefault(); search(); }
      });
      document.querySelectorAll("[data-panel]").forEach(button => {
        button.addEventListener("click", () => {if(button.dataset.panel==="visaSection"&&!$("locationInput").value.trim()){show(["visa"]);render("visa","Visa verification required",["No verified visa determination is available."]);return;}search([button.dataset.panel.replace("Section", "")]);});
      });
    })();
if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./service-worker.js").then(registration=>{
        const notify=()=>{if(registration.waiting&&navigator.serviceWorker.controller)document.getElementById("updateStatus").textContent="An update is ready. Close all WorldNav tabs and reopen to use the new version.";};
        notify();
        registration.addEventListener("updatefound",()=>{const worker=registration.installing;if(worker)worker.addEventListener("statechange",notify);});
      }).catch(error => {
        console.warn("WorldNav offline setup failed", error);
        document.getElementById("offlineStatus").textContent = "Offline setup unavailable. Online search remains available.";
      });
    }
