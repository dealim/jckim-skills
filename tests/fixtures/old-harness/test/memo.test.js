import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addMemo, createBook, listMemos } from '../src/memo.js';

test('addMemo trims text and rejects blanks', () => {
  const book = createBook();
  assert.equal(addMemo(book, '  milk  ').text, 'milk');
  assert.throws(() => addMemo(book, '   '), /memo text required/);
});

test('listMemos shows newest first', () => {
  const book = createBook();
  addMemo(book, 'first');
  addMemo(book, 'second');
  assert.deepEqual(listMemos(book).map((m) => m.text), ['second', 'first']);
});
