import { describe, it } from 'node:test';
import assert from 'node:assert';
import { isPrime, primeFactors, factors, multiples, isEven, isOdd, gcd, lcm, gcdMany, lcmMany } from '../../src/arithmetic/numberTheory.js';

describe('Number Theory', () => {
  it('isPrime', async () => {
    assert.strictEqual(await isPrime(2), true);
    assert.strictEqual(await isPrime(7), true);
    assert.strictEqual(await isPrime(1), false);
    assert.strictEqual(await isPrime(4), false);
  });
  it('primeFactors', async () => {
    assert.deepStrictEqual(await primeFactors(12), [2,2,3]);
    assert.deepStrictEqual(await primeFactors(7), [7]);
  });
  it('factors', async () => {
    assert.deepStrictEqual(await factors(12), [1,2,3,4,6,12]);
  });
  it('multiples', async () => {
    assert.deepStrictEqual(await multiples(3,5), [3,6,9,12,15]);
    await assert.rejects(async () => await multiples(3,0));
  });
  it('even/odd', async () => {
    assert.strictEqual(await isEven(4), true);
    assert.strictEqual(await isOdd(5), true);
  });
  it('gcd', async () => {
    assert.strictEqual(await gcd(12,18), 6);
    assert.strictEqual(await gcd(0,5), 5);
  });
  it('lcm', async () => {
    assert.strictEqual(await lcm(4,6), 12);
    assert.strictEqual(await lcm(0,5), 0);
  });
  it('gcdMany', async () => {
    assert.strictEqual(await gcdMany([12,18,24]), 6);
  });
  it('lcmMany', async () => {
    assert.strictEqual(await lcmMany([4,6,8]), 24);
  });
});
