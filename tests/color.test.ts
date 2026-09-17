import test from "node:test";
import assert from "node:assert/strict";

import {
  ColorError,
  convertHex,
  normalizeHex,
  parseHex,
  rgbToHex,
  rgbToHsl,
} from "../src/color.ts";
import { parseArgs } from "../src/cli.ts";

test("normalizes shorthand and hash input", () => {
  assert.equal(normalizeHex("#0f0"), "00ff00");
  assert.equal(normalizeHex("3366FF"), "3366ff");
});

test("parses hex into rgb channels", () => {
  assert.deepEqual(parseHex("3366ff"), { r: 51, g: 102, b: 255 });
});

test("converts blue hex to hsl", () => {
  assert.deepEqual(rgbToHsl({ r: 51, g: 102, b: 255 }), { h: 225, s: 100, l: 60 });
});

test("formats rgb and hsl output", () => {
  assert.equal(convertHex("#3366ff", "rgb"), "rgb(51, 102, 255)");
  assert.equal(convertHex("#3366ff", "hsl"), "hsl(225, 100%, 60%)");
});

test("round trips through rgb hex", () => {
  assert.equal(rgbToHex({ r: 255, g: 128, b: 0 }), "#ff8000");
});

test("rejects bad hex values", () => {
  assert.throws(() => parseHex("12xz34"), ColorError);
  assert.throws(() => parseHex("#12"), ColorError);
});

test("parses cli flags", () => {
  assert.deepEqual(parseArgs(["3366ff", "--to", "hsl", "--json"]), {
    hex: "3366ff",
    target: "hsl",
    json: true,
    help: false,
  });
  assert.equal(parseArgs(["--help"]).help, true);
});
