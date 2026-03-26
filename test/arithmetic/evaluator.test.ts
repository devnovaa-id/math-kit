import { describe, it } from 'node:test';
import assert from 'node:assert';
import { evaluate } from '../../src/arithmetic/evaluator.js';

describe('Evaluator', () => {
  it('basic operations', async () => {
    assert.strictEqual(await evaluate('3+4'), 7);
    assert.strictEqual(await evaluate('3*4+2'), 14);
    assert.strictEqual(await evaluate('(3+4)*2'), 14);
    assert.strictEqual(await evaluate('3+4*2/(1-5)^2'), 3.5);
  });
  it('handles errors', async () => {
    await assert.rejects(async () => await evaluate('(3+4'));
    await assert.rejects(async () => await evaluate('3/0'));
  });
});
