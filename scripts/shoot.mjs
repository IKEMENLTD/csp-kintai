import { chromium } from "playwright";
import fs from "node:fs/promises";

const routes = [
  ["home", "/"],
  ["punch", "/punch"],
  ["shifts", "/shifts"],
  ["payslip", "/payslip"],
  ["admin", "/admin"],
  ["admin-security", "/admin/security"],
];

const targets = [
  { name: "desktop", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 },
  { name: "mobile", viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 },
];

const out = "screens";
await fs.mkdir(out, { recursive: true });

const browser = await chromium.launch();
for (const t of targets) {
  const ctx = await browser.newContext({ viewport: t.viewport, deviceScaleFactor: t.deviceScaleFactor, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
  const page = await ctx.newPage();
  for (const [name, path] of routes) {
    const url = `http://localhost:3007${path}`;
    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
      await page.waitForTimeout(500);
      const file = `${out}/${name}_${t.name}.png`;
      await page.screenshot({ path: file, fullPage: true });
      console.log("ok", file);
    } catch (e) {
      console.log("fail", name, t.name, e.message);
    }
  }
  await ctx.close();
}
await browser.close();
console.log("done");
