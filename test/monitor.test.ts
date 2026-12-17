import { test } from "node:test";
import assert from "node:assert/strict";
import { newState, statusPage, update } from "../src/monitor.ts";

test("alerts after two failures, once, then on recovery", () => {
  const s = newState();
  assert.equal(update(s, false, 1), null);
  assert.equal(update(s, false, 1), "down");
  assert.equal(update(s, false, 1), null);
  assert.equal(update(s, true, 1), "up");
});

test("escapes site names", () => {
  assert.ok(!statusPage([{ name: "<script>", state: newState() }]).includes("<script>"));
});
