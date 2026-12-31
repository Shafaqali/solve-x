const assert = require('node:assert/strict');
const { test } = require('node:test');
const { defaults } = require('../src/routes/contactPage');

test('contact defaults use the temporary SolveX address without a borrowed social profile', () => {
  assert.equal(defaults.email, 'hello@solvex.example');
  assert.equal(defaults.linkedinUrl, '');
});
