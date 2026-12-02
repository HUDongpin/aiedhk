// Run against a local site with: node tests/academy-card-layout.browser.mjs http://localhost:3991
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const base = new URL(process.argv[2] ?? "http://localhost:3991");
const session = `card-layout-${Date.now()}`;
const output = resolve("output/playwright", session);
mkdirSync(output, { recursive: true });
const checks = [];

function command(...args) {
  return execFileSync("npx", ["--yes", "--package", "@playwright/cli", "playwright-cli", `--session=${session}`, "--raw", ...args], {
    encoding: "utf8", timeout: 90000,
  });
}

function measure() {
  const overlaps = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 &&
    Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
  return Array.from(document.querySelectorAll("main article")).map((card) => {
    const identifiers = card.querySelectorAll('[aria-label^="Lesson identifier "], [aria-label^="Article identifier "]');
    if (identifiers.length !== 1) return { error: `Expected one identifier, found ${identifiers.length}` };
    const label = identifiers[0];
    const bounds = card.getBoundingClientRect();
    const badge = label.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(label);
    const clipped = [...range.getClientRects()].some(r => r.left < badge.left - 1 ||
      r.right > badge.right + 1 || r.top < badge.top - 1 || r.bottom > badge.bottom + 1);
    const overlapsMetadata = [...label.previousElementSibling.querySelectorAll("span")]
      .some(node => overlaps(node.getBoundingClientRect(), badge));
    const image = card.querySelector("img");
    const overlaysPhoto = image && overlaps(image.getBoundingClientRect(), badge);
    return {
      label: label.textContent.trim(),
      accessibleLabel: label.getAttribute("aria-label").replace(/^(Article|Lesson) identifier /, ""),
      top: badge.top - bounds.top, right: bounds.right - badge.right,
      visible: badge.width > 0 && badge.height > 0 && getComputedStyle(label).visibility === "visible",
      clipped, overlapsMetadata, imageCount: card.querySelectorAll("img").length,
      overlaysPhoto, background: getComputedStyle(label).backgroundColor,
      viewportOverflow: document.documentElement.scrollWidth > innerWidth,
    };
  });
}

try {
  command("open", base.href, "--browser=chrome");
  for (const channel of ["academy", "news"]) {
    for (const locale of ["en", "zh-hant", "ar"]) {
      const url = new URL(`/${locale}/${channel}?page=1`, base).href;
      const result = command("run-code", `async page => {
        await page.goto(${JSON.stringify(url)}, {waitUntil: "load"});
        await page.locator("main article").first().waitFor();
        await page.evaluate(() => document.fonts.ready);
        const cases = [];
        for (const width of [320, 390, 768, 1440]) {
          await page.setViewportSize({width, height: 844});
          const cards = await page.evaluate(${measure.toString()});
          cases.push({width, cards});
          if (width === 390 && ${JSON.stringify(channel)} === "academy") {
            for (const track of ["AI Knowledge", "Educational Theory"]) {
              const card = page.locator("main article").filter({has: page.locator('[aria-label^="Lesson identifier ' + track + ' "]')}).first();
              await card.scrollIntoViewIfNeeded();
              const clip = await card.boundingBox();
              await page.screenshot({path: ${JSON.stringify(output)} + "/" + ${JSON.stringify(locale)} + "-" + track.replaceAll(" ", "-") + ".png", clip});
            }
          }
        }
        return cases;
      }`);
      for (const { width, cards } of JSON.parse(result)) {
        const shouldOverlay = width < 768 || locale === "ar";
        const failures = cards.filter(card => card.error || !card.visible || card.label !== card.accessibleLabel ||
          !/\s\d{2,}$/.test(card.label) || card.overlapsMetadata || card.clipped || card.imageCount !== 1 ||
          card.viewportOverflow || card.top < 0 || card.top > 40 || card.right < 0 || card.right > 40 ||
          card.overlaysPhoto !== shouldOverlay || (shouldOverlay && card.background !== "rgb(255, 255, 255)"));
        checks.push({ channel, locale, width, cardsChecked: cards.length, failures });
        assert.ok(cards.length > 0, `No cards on ${url}`);
        if (channel === "academy") {
          for (const track of ["AI Knowledge", "Educational Theory"]) {
            assert.ok(cards.some(card => card.label?.startsWith(track + " ")), `Missing ${track} on ${url}`);
          }
        }
        console.log(`${channel} ${locale} ${width}px: ${cards.length} cards, ${failures.length} failures`);
      }
    }
  }
} finally {
  writeFileSync(resolve(output, "receipt.json"), JSON.stringify({ baseUrl: base.origin, checks }, null, 2) + "\n");
  command("close");
}
console.log(output);
assert.ok(checks.length === 24 && checks.every(check => !check.failures.length), "Every card identifier must remain visible at the top-right corner of its card");
