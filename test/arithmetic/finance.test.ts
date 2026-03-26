import { describe, it } from 'node:test';
import assert from 'node:assert';
import { profitLoss, discount, tax, simpleInterest } from '../../src/arithmetic/finance.js';

describe('Finance', () => {
  it('profitLoss', async () => {
    assert.deepStrictEqual(await profitLoss(10000,12000), { profit: 2000, loss: 0, percentage: 20 });
    assert.deepStrictEqual(await profitLoss(10000,8000), { profit: 0, loss: 2000, percentage: 20 });
  });
  it('discount', async () => {
    assert.deepStrictEqual(await discount(200000,25), { discountAmount: 50000, finalPrice: 150000 });
  });
  it('tax', async () => {
    assert.deepStrictEqual(await tax(150000,10), { taxAmount: 15000, total: 165000 });
  });
  it('simpleInterest', async () => {
    assert.deepStrictEqual(await simpleInterest(1000000,5,2), { interest: 100000, total: 1100000 });
  });
});
