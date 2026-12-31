import fs from "node:fs/promises";
import { chromium } from "playwright";

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({ deviceScaleFactor: 2 });
  for (const variant of ["light", "dark"]) {
    const svg = await fs.readFile(`public/assets/solvex-logo-${variant}.svg`, "utf8");
    await page.setContent(`<style>body{margin:0;background:transparent}svg{display:block}</style>${svg}`);
    await page.locator("svg").screenshot({ path: `public/assets/solvex-logo-${variant}.png`, omitBackground: true });
  }
  const icon = await fs.readFile("public/favicon.svg", "utf8");
  for (const [file, size] of [["favicon.png", 192], ["admin-icon-192.png", 192], ["admin-icon-512.png", 512]]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<style>body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${icon}`);
    await page.locator("svg").screenshot({ path: `public/${file}`, scale: "css", omitBackground: true });
  }
  console.log("SolveX PNG wordmarks, favicon and app icons exported from the SVG originals.");
} finally {
  await browser.close();
}
