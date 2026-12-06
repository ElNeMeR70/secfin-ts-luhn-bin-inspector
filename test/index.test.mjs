import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-luhn-bin-inspector', () => {
  assert.equal(mod.detectScheme('4532015112830366'), 'visa');
});
