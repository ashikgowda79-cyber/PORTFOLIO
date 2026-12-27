import { chromium } from "playwright-core";
import fs from "node:fs";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const page = await browser.newPage();
page.on("pageerror", (e) => console.log(e.message));
for (const width of [1440, 390, 768, 1024, 320]) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto("http://localhost:4173/", { waitUntil: "networkidle" });
  await page.waitForSelector("canvas",{timeout:15000});
  console.log(
    width,
    await page.evaluate(() => [
      document.body.scrollWidth,
      document.querySelectorAll("canvas").length,
    ]),
  );
  if (width > 350) await page.screenshot({ path: "/tmp/" + width + ".png" });
  if (width === 390) await page.getByLabel("Toggle navigation").click();
  if (width === 390) await page.locator("nav a").first().click();
  if (width === 390 || width === 1440) {
    for (const a of await page.locator("[download]").all()) {
      const d = page.waitForEvent("download");
      await a.click();
      console.log(
        fs
          .readFileSync(await (await d).path())
          .equals(fs.readFileSync("public/resume/Ashik_SP_Resume.pdf")),
      );
    }
    await page.getByRole("button", { name: "Ledger" }).click();
    await page.locator("article h3").getByText("Ledger").waitFor();
  }
}
await browser.close();
