import { test } from "node:test";
import assert from "node:assert/strict";
import {
  contrastRatio, passes, parseHex, parseThemeColors, buildPairs, evaluate,
} from "./check-contrast.mjs";

test("black on white is 21", () => {
  assert.equal(Math.round(contrastRatio("#000000", "#FFFFFF") * 100) / 100, 21);
});

test("ratio is symmetric", () => {
  assert.equal(contrastRatio("#2F44B5", "#FFFFFF"), contrastRatio("#FFFFFF", "#2F44B5"));
});

test("light gray on white fails", () => {
  const ratio = contrastRatio("#CCCCCC", "#FFFFFF");
  assert.ok(ratio < 4.5);
  assert.equal(passes(ratio), false);
});

test("passes accepts the threshold", () => {
  assert.equal(passes(4.5), true);
});

test("parseHex rejects bad input", () => {
  assert.throws(() => parseHex("blue"));
});

test("parses themes and pairs on-X with X", () => {
  const css = ":root { --gs-a: #000000; --gs-on-a: #FFFFFF; --gs-on-b: #111111; }\n.dark { --gs-a: #FFFFFF; --gs-on-a: #000000; }";
  const light = parseThemeColors(css, ":root");
  assert.deepEqual(buildPairs(light), {
    pairs: [{ pair: "on-a on a", fg: "#FFFFFF", bg: "#000000" }],
    unpaired: ["on-b"],
  });
  const { rows } = evaluate(css.replace(" --gs-on-b: #111111;", ""));
  assert.equal(rows.length, 2);
  assert.ok(rows.every((r) => r.ok));
});
