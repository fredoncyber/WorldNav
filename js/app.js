import {normalize, matches} from "./destinations.js";
import {loadData} from "./data.js";
(() => {
      "use strict";
      const $ = id => document.getElementById(id);
      const panels = ["places", "weather", "traffic", "visa"];
      let pending = false;
      function show(names) {
        panels.forEach(p => $(p + "Section").classList.toggle("hidden", !names.includes(p)));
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
        const query = $("locationInput").value.trim();
        show(names);
        panels.forEach(p => render(p, "No result yet", []));
        if (query.length > 120 || !normalize(query)) {
          $("searchStatus").textContent = "Enter a destination of 1–120 characters.";
          $("locationInput").focus();
          return;
        }
        pending = true;
        $("btnSearch").disabled = true;
        $("searchStatus").textContent = "Loading destination information…";
        try {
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
          $("searchStatus").textContent = "Could not load destination data. Check your connection and try again.";
          panels.forEach(p => render(p, "Data unavailable", []));
          console.warn("WorldNav data loading failed");
        } finally {
          pending = false;
          $("btnSearch").disabled = false;
        }
      }
      $("btnSearch").addEventListener("click", () => search());
      $("locationInput").addEventListener("keydown", event => {
        if (event.key === "Enter") { event.preventDefault(); search(); }
      });
      document.querySelectorAll("[data-panel]").forEach(button => {
        button.addEventListener("click", () => search([button.dataset.panel.replace("Section", "")]));
      });
    })();
if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./service-worker.js").catch(error => {
        console.warn("WorldNav offline setup failed", error);
        document.getElementById("offlineStatus").textContent = "Offline setup unavailable. Online search remains available.";
      });
    }
