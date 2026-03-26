import { describe, it } from 'node:test';
import assert from 'node:assert';
import { squareNumbers, triangleNumbers, fibonacci } from '../../src/arithmetic/patterns.js';

describe('Patterns', () => {
  it('squareNumbers', async () => {
    assert.deepStrictEqual(await squareNumbers(5), [1,4,9,16,25]);
  });
  it('triangleNumbers', async () => {
    assert.deepStrictEqual(await triangleNumbers(5), [1,3,6,10,15]);
  });
  it('fibonacci', async () => {
    assert.deepStrictEqual(await fibonacci(7), [0,1,1,2,3,5,8]);
    assert.deepStrictEqual(await fibonacci(1), [0]);
    assert.deepStrictEqual(await fibonacci(0), []);
  });
});
