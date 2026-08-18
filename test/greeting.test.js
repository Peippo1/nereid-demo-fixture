import assert from "node:assert/strict";
import test from "node:test";
import { greeting } from "../src/greeting.js";

test("greets a supplied name", () => {
  assert.equal(greeting("Nereid"), "Hello, Nereid!");
});

test("normalizes whitespace in a supplied name", () => {
  assert.equal(
    greeting("  Ada   Lovelace\tByron  "),
    "Hello, Ada Lovelace Byron!",
  );
});

test("uses friend when the supplied name is blank", () => {
  assert.equal(greeting("   \t\n  "), "Hello, friend!");
});
