import { describe, it } from 'node:test';
import assert from 'node:assert';
import { parseFraction, fractionToDecimal, decimalToFraction, simplifyFraction, addFractions, subtractFractions, multiplyFractions, divideFractions, fractionToString } from '../../src/arithmetic/fractions.js';

describe('Fractions', () => {
  it('parseFraction', async () => {
    assert.deepStrictEqual(await parseFraction('3/4'), { numerator: 3, denominator: 4 });
    assert.deepStrictEqual(await parseFraction('1 1/2'), { numerator: 3, denominator: 2 });
    assert.deepStrictEqual(await parseFraction(0.75), { numerator: 0.75, denominator: 1 });
  });
  it('fractionToDecimal', async () => {
    assert.strictEqual(await fractionToDecimal('3/4'), 0.75);
    assert.strictEqual(await fractionToDecimal({ numerator: 3, denominator: 4 }), 0.75);
  });
  it('decimalToFraction', async () => {
    const { numerator, denominator } = await decimalToFraction(0.75);
    assert.strictEqual(numerator / denominator, 0.75);
  });
  it('simplifyFraction', async () => {
    assert.deepStrictEqual(await simplifyFraction('6/8'), { numerator: 3, denominator: 4 });
  });
  it('addFractions', async () => {
    assert.deepStrictEqual(await addFractions('1/2', '1/3'), { numerator: 5, denominator: 6 });
  });
  it('subtractFractions', async () => {
    assert.deepStrictEqual(await subtractFractions('3/4', '1/4'), { numerator: 1, denominator: 2 });
  });
  it('multiplyFractions', async () => {
    assert.deepStrictEqual(await multiplyFractions('2/3', '3/4'), { numerator: 1, denominator: 2 });
  });
  it('divideFractions', async () => {
    assert.deepStrictEqual(await divideFractions('3/4', '1/2'), { numerator: 3, denominator: 2 });
  });
  it('fractionToString', async () => {
    assert.strictEqual(await fractionToString({ numerator: 3, denominator: 4 }), '3/4');
  });
});
