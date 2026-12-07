import test from "node:test";
import assert from "node:assert/strict";
import { reducer } from "../src/topics/useReducerLogic.js";

test("counter reducer handles its displayed actions", () => {
  const start = { count: 0 };

  assert.deepEqual(reducer(start, { type: "increment" }), { count: 1 });
  assert.deepEqual(reducer({ count: 3 }, { type: "decrement" }), { count: 2 });
  assert.deepEqual(reducer({ count: 3 }, { type: "set", payload: 100 }), { count: 100 });
  assert.deepEqual(reducer({ count: 3 }, { type: "reset" }), { count: 0 });
  assert.throws(() => reducer(start, { type: "unknown" }), /Unknown action: unknown/);

  // Reducers return a new state object and leave the previous state untouched.
  assert.deepEqual(start, { count: 0 });
});
