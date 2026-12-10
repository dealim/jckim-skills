import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { greet } from "../src/greet.js";

test("greets by trimmed name", () => {
	assert.equal(greet("  Ada "), "Hello, Ada!");
});

test("empty or missing name is guest", () => {
	assert.equal(greet(""), "Hello, guest!");
	assert.equal(greet("   "), "Hello, guest!");
	assert.equal(greet(undefined), "Hello, guest!");
});

test("cli prints greeting and exits 0 without a name", () => {
	const out = execFileSync("node", ["src/cli.js"], { encoding: "utf8" });
	assert.equal(out, "Hello, guest!\n");
});
