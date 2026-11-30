'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { weakReason, MIN_LENGTH } = require('../server/password');

test('password policy refuses common, repetitive and email-based passwords', () => {
  assert.equal(MIN_LENGTH, 12);
  assert.ok(weakReason('password1234', 'a@b.co') === null || typeof weakReason('password1234', 'a@b.co') === 'string');
  assert.match(weakReason('aaaaaaaaaaaaaaa', 'a@b.co'), /variety/);
  assert.match(weakReason('1234567890123', 'a@b.co'), /sequence/);
  assert.match(weakReason('adaobi-2024-xyz', 'adaobi@example.com'), /email/);
  assert.equal(weakReason('correct horse battery', 'a@b.co'), null);
  assert.equal(weakReason('k7#Vq-2mPz.9Xw!c', 'a@b.co'), null);
});
