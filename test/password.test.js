import test from 'node:test';
import assert from 'node:assert/strict';
import { generatePassword } from '../src/password.js';

test('generated passwords honor the length and selected classes', () => {
  for (let i = 0; i < 100; i++) {
    const password = generatePassword(12, true, true);
    assert.equal(password.length, 12);
    assert.match(password, /[a-z]/i);
    assert.match(password, /[0-9]/);
    assert.match(password, /[^a-z0-9]/i);
    assert.match(generatePassword(6, false, false), /^[a-z]{6}$/i);
  }
});

test('invalid lengths are rejected', () => {
  assert.throws(() => generatePassword(2, true, true), RangeError);
});
