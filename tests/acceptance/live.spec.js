import {test,expect} from "@playwright/test";
async function open(page){const response=await page.goto("./");expect(response?.ok()).toBe(true);}
async function selectCity(page,city,match){
 await page.locator("#searchMode").selectOption("online");
 await page.locator("#locationInput").fill(city);
 await page.locator("#btnSearch").click();
 await page.locator("#locationChoices button").filter({hasText:match}).first().click();
 await expect(page.locator("#searchStatus")).toContainText("Selected destination:");
}
test("live destination selection and driving estimates",async({page})=>{
 await open(page);
 await selectCity(page,"Austin",/Austin, Texas, United States/);
 await expect(page.locator("#placesResults")).toContainText("Open-Meteo");
 await page.locator('[data-panel="trafficSection"]').click();
 await page.locator("#originInput").fill("San Antonio");
 await page.locator("#findOrigin").click();
 await page.locator("#originChoices button").filter({hasText:/San Antonio, Texas, United States/}).first().click();
 await expect(page.locator("#trafficResults")).toContainText(/Distance: [1-9][0-9.]* km/);
 await expect(page.locator("#trafficResults")).toContainText(/Estimated driving time: [1-9][0-9]* minutes/);
 await expect(page.locator("#trafficResults")).toContainText("Not live traffic");
});
test("live weather, forecast lengths and feature navigation",async({page})=>{
 await open(page);
 await selectCity(page,"Austin",/Austin, Texas, United States/);
 await page.locator("#loadWeather").click();
 await expect(page.locator("#weatherResults")).toContainText("Current model estimate:");
 await expect(page.locator("#weatherResults li")).toHaveCount(6);
 await page.locator("#forecastDays").selectOption("7");
 await expect(page.locator("#weatherResults")).toContainText("Forecast length changed");
 await page.waitForTimeout(1100);
 await page.locator("#loadWeather").click();
 await expect(page.locator("#weatherResults li")).toHaveCount(10);
 await page.locator('[data-panel="placesSection"]').click();
 await page.locator('[data-panel="weatherSection"]').click();
 await expect(page.locator("#weatherResults li")).toHaveCount(10);
});
test("local visa checklist and matching authority",async({page})=>{
 await open(page);
 await page.locator('[data-panel="visaSection"]').click();
 await page.locator("#visaNationality").fill("Ghana");
 await page.locator("#visaDestination").fill("United Kingdom");
 await page.locator("#visaDays").fill("14");
 await page.locator("#visaAuthority").selectOption("GB");
 await page.locator("#visaForm button").click();
 await expect(page.locator("#visaChecklist")).toContainText("no eligibility decision");
 await expect(page.locator("#visaChecklist a")).toHaveAttribute("href","https://www.gov.uk/check-uk-visa");
 await page.locator("#visaDestination").fill("France");
 await page.locator("#visaForm button").click();
 await expect(page.locator("#visaChecklist a")).toHaveCount(0);
});
test("mobile viewport and system theme emulation",async({page})=>{
 await page.setViewportSize({width:320,height:720});
 await page.emulateMedia({colorScheme:"light"});
 await open(page);
 const light=await page.locator("body").evaluate(el=>getComputedStyle(el).backgroundColor);
 await page.emulateMedia({colorScheme:"dark"});
 await expect.poll(()=>page.locator("body").evaluate(el=>getComputedStyle(el).backgroundColor)).not.toBe(light);
 await page.locator('[data-panel="visaSection"]').click();
 await expect(page.locator("#visaNationality")).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test("offline reload and invalid destination handling",async({page,context})=>{
 await open(page);
 await expect.poll(()=>page.evaluate(()=>Boolean(navigator.serviceWorker.controller))).toBe(true);
 await context.setOffline(true);
 try{
 await page.reload();
 await page.locator("#locationInput").fill("Paris");
 await page.locator("#btnSearch").click();
 await expect(page.locator("#placesResults")).toContainText("Eiffel Tower");
 await page.locator("#locationInput").fill("WorldNavInvalidCity123");
 await page.locator("#btnSearch").click();
 await expect(page.locator("#searchStatus")).toContainText("Destination unavailable");
 await expect(page.locator("#placesResults")).not.toContainText("Eiffel Tower");
 }finally{await context.setOffline(false);}
});
