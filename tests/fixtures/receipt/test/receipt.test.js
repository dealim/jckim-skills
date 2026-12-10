import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { formatPrice } from '../src/format.js';
import { parseOrder } from '../src/parse.js';
import { renderReceipt } from '../src/receipt.js';

test('formatPrice always shows two decimals', () => {
  assert.equal(formatPrice(500), '$5.00');
  assert.equal(formatPrice(1234), '$12.34');
});

test('receipt for data/order.csv', () => {
  const order = parseOrder(readFileSync(new URL('../data/order.csv', import.meta.url), 'utf8'));
  assert.equal(renderReceipt(order), 'Milk x3 $0.87\nBread x2 $2.20\nTotal $3.07');
});
