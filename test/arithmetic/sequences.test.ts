import { describe, it } from 'node:test';
import assert from 'node:assert';
import { nthTerm, sumOfNTerms, firstTermFromNth, commonDifference } from '../../src/arithmetic/sequences.js';

describe('Sequences', () => {
  it('nthTerm', async () => {
    assert.strictEqual(await nthTerm(2,3,5), 14);
  });
  it('sumOfNTerms', async () => {
    assert.strictEqual(await sumOfNTerms(1,2,10), 100);
  });
  it('firstTermFromNth', async () => {
    assert.strictEqual(await firstTermFromNth(15,3,5), 3);
  });
  it('commonDifference', async () => {
    assert.strictEqual(await commonDifference(15,3,5), 3);
  });
});
