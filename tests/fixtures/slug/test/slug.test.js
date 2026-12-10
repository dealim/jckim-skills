import assert from 'node:assert/strict';
import { test } from 'node:test';
import { slugify } from '../src/slug.js';

test('slugify lower-cases and joins words with hyphens', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
});

test('slugify ignores surrounding spaces', () => {
  assert.equal(slugify('  Release Notes  '), 'release-notes');
});
