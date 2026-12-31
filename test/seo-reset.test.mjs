import assert from "node:assert/strict";
import { test } from "node:test";
import fs from "node:fs";

test("production keeps the new identity without publishing the previous SEO setup", () => {
  const shell = fs.readFileSync("dist/index.html", "utf8");
  assert.match(shell, /<title>SolveX<\/title>/);
  assert.doesNotMatch(shell, /google-site-verification|canonical|application\/ld\+json|og:|twitter:/);
  for (const file of ["dist/sitemap.xml", "dist/seo", "api/page.mjs", "scripts/build-seo.mjs"])
    assert.equal(fs.existsSync(file), false, file);
  assert.equal(fs.readdirSync("dist").some(file => /^google.*\.html$/.test(file)), false);
  const robots = fs.readFileSync("dist/robots.txt", "utf8");
  assert.doesNotMatch(robots, /Sitemap:/);
  assert.match(robots, /Disallow: \/admin/);
  const config = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
  assert.ok(config.rewrites.every(rule => rule.destination === "/index.html"));
});
