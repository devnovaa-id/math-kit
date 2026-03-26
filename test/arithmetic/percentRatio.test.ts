import { describe, it } from 'node:test';
import assert from 'node:assert';
import { percentage, percentOf, ratio, scale, proportion } from '../../src/arithmetic/percentRatio.js';

describe('Percent & Ratio', () => {
  it('percentage', async () => {
    assert.strictEqual(await percentage(30,150), 20);
    await assert.rejects(async () => await percentage(30,0));
  });
  it('percentOf', async () => {
    assert.strictEqual(await percentOf(20,500), 100);
  });
  it('ratio', async () => {
    assert.strictEqual(await ratio(3,5), '3:5');
  });
  it('scale', async () => {
    const res = await scale(100,5);
    assert.ok('ratio' in res && 'factor' in res);
    assert.strictEqual(res.ratio, '100:5');
    assert.strictEqual(res.factor, 20);
  });
  it('proportion', async () => {
    assert.strictEqual(await proportion(2,4,3), 6);
    await assert.rejects(async () => await proportion(0,4,3));
  });
});
