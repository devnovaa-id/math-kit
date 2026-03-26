import { describe, it } from 'node:test';
import assert from 'node:assert';
import { add, subtract, multiply, divide, power, sqrt } from '../../src/arithmetic/basic.js';

describe('Basic Arithmetic', () => {
  it('add', async () => {
    assert.strictEqual(await add(1,2,3), 6);
    assert.strictEqual(await add(-1,1), 0);
    assert.strictEqual(await add(), 0);
  });
  it('subtract', async () => {
    assert.strictEqual(await subtract(10,3), 7);
    assert.strictEqual(await subtract(3,10), -7);
  });
  it('multiply', async () => {
    assert.strictEqual(await multiply(2,3,4), 24);
    assert.strictEqual(await multiply(), 1);
  });
  it('divide', async () => {
    assert.strictEqual(await divide(10,2), 5);
    await assert.rejects(async () => await divide(10,0), /Division by zero/);
  });
  it('power', async () => {
    assert.strictEqual(await power(2,3), 8);
    assert.strictEqual(await power(2,0), 1);
  });
  it('sqrt', async () => {
    assert.strictEqual(await sqrt(16), 4);
    await assert.rejects(async () => await sqrt(-1), /Square root of negative number/);
  });
});
