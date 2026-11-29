import {defineConfig} from "@playwright/test";
export default defineConfig({
 testDir:"./tests/acceptance", workers:1, retries:0, timeout:90000,
 expect:{timeout:20000},
 use:{baseURL:"https://fredoncyber.github.io/WorldNav/",browserName:"chromium",trace:"retain-on-failure",screenshot:"only-on-failure"},
 reporter:[["list"],["html",{open:"never",outputFolder:"acceptance-report"}]],
 outputDir:"acceptance-results"
});
