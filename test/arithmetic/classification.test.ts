import { describe, it } from 'node:test';
import assert from 'node:assert';
import { isNatural, isWhole, isInteger, isRational, isIrrational, isReal, isComposite } from '../../src/arithmetic/classification.js';

describe('Classification', () => {
  it('isNatural', async () => {
    assert.strictEqual(await isNatural(5), true);
    assert.strictEqual(await isNatural(0), false);
  });
  it('isWhole', async () => {
    assert.strictEqual(await isWhole(0), true);
    assert.strictEqual(await isWhole(-1), false);
  });
  it('isInteger', async () => {
    assert.strictEqual(await isInteger(-3), true);
    assert.strictEqual(await isInteger(3.5), false);
  });
  it('isRational', async () => {
    assert.strictEqual(await isRational(0.5), true);
  });
  it('isIrrational', async () => {
    assert.strictEqual(await isIrrational(Math.PI), false);
  });
  it('isReal', async () => {
    assert.strictEqual(await isReal(Infinity), false);
  });
  it('isComposite', async () => {
    assert.strictEqual(await isComposite(6), true);
    assert.strictEqual(await isComposite(7), false);
  });
});
