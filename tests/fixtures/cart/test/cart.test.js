import { test } from "node:test";
import assert from "node:assert/strict";
import { cartTotal } from "../src/cart.js";

test("empty cart totals 0", () => {
	assert.equal(cartTotal([]), 0);
});

test("single item, no coupon", () => {
	assert.equal(cartTotal([{ name: "pen", price: 250, qty: 1 }]), 250);
});

test("10% coupon", () => {
	assert.equal(cartTotal([{ name: "pen", price: 1000, qty: 1 }], 10), 900);
});
