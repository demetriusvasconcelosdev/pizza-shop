import test from "node:test";
import assert from "node:assert/strict";
import * as d from "../src/domain/orders.ts";
test("orders rules", () => {
  assert.deepEqual(d.transitions(1), [2, 4]);
  assert.deepEqual(d.transitions(3), []);
});
