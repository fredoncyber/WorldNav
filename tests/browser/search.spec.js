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
