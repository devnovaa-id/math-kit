import { describe, it } from 'node:test';
import assert from 'node:assert';
import { digitAtPlace, splitNumber } from '../../src/arithmetic/placeValue.js';

describe('Place Value', () => {
  it('digitAtPlace', async () => {
    assert.strictEqual(await digitAtPlace(1234, 2), 2);
    assert.strictEqual(await digitAtPlace(1234.56, 0), 4);
    assert.strictEqual(await digitAtPlace(1234.56, -1), 5); // tenths digit
  });
  it('splitNumber', async () => {
    const { integerPart, decimalPart } = await splitNumber(12.345);
    assert.strictEqual(integerPart, 12);
    assert.strictEqual(decimalPart, 0.345);
  });
});
