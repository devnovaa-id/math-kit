import { describe, it } from 'node:test';
import assert from 'node:assert';
import { roundToDecimal, scientificNotation, estimate } from '../../src/arithmetic/rounding.js';

describe('Rounding', () => {
  it('roundToDecimal', async () => {
    assert.strictEqual(await roundToDecimal(3.14159,2), 3.14);
    await assert.rejects(async () => await roundToDecimal(3.14,-1));
  });
  it('scientificNotation', async () => {
    assert.strictEqual(await scientificNotation(123456), '1.23456e+5');
  });
  it('estimate', async () => {
    assert.strictEqual(await estimate(123456,3), 123000);
  });
});
