import test from "node:test";
import assert from "node:assert/strict";

import { parseHex, rgbToHsl } from "../src/color.ts";

test("expands three digit hex", () => {
  assert.deepEqual(parseHex("#abc"), { r: 170, g: 187, b: 204 });
});

test("handles white and black hsl", () => {
  assert.deepEqual(rgbToHsl({ r: 255, g: 255, b: 255 }), { h: 0, s: 0, l: 100 });
  assert.deepEqual(rgbToHsl({ r: 0, g: 0, b: 0 }), { h: 0, s: 0, l: 0 });
});
