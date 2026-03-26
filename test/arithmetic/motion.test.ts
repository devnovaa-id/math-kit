import { describe, it } from 'node:test';
import assert from 'node:assert';
import { speed, distance, time } from '../../src/arithmetic/motion.js';

describe('Motion', () => {
  it('speed', async () => {
    assert.strictEqual(await speed(150,3), 50);
    await assert.rejects(async () => await speed(150,0));
  });
  it('distance', async () => {
    assert.strictEqual(await distance(60,2.5), 150);
  });
  it('time', async () => {
    assert.strictEqual(await time(180,60), 3);
    await assert.rejects(async () => await time(180,0));
  });
});
