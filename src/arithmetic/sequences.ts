/**
 * Finds the nth term of an arithmetic sequence.
 * @param firstTerm - The first term (a₁).
 * @param commonDiff - The common difference (d).
 * @param n - The term number (1‑based).
 * @returns The nth term: a₁ + (n-1)*d.
 */
export async function nthTerm(firstTerm: number, commonDiff: number, n: number): Promise<number> {
  if (n < 1) throw new Error('n must be positive');
  return firstTerm + (n - 1) * commonDiff;
}

/**
 * Calculates the sum of the first n terms of an arithmetic sequence.
 * @param firstTerm - The first term (a₁).
 * @param commonDiff - The common difference (d).
 * @param n - Number of terms.
 * @returns Sum = n/2 * (2*a₁ + (n-1)*d).
 */
export async function sumOfNTerms(firstTerm: number, commonDiff: number, n: number): Promise<number> {
  if (n < 1) throw new Error('n must be positive');
  return (n / 2) * (2 * firstTerm + (n - 1) * commonDiff);
}

/**
 * Finds the first term given the nth term and common difference.
 * @param termN - The value of the nth term.
 * @param commonDiff - The common difference.
 * @param n - The term number.
 * @returns The first term: termN - (n-1)*d.
 */
export async function firstTermFromNth(termN: number, commonDiff: number, n: number): Promise<number> {
  if (n < 1) throw new Error('n must be positive');
  return termN - (n - 1) * commonDiff;
}

/**
 * Finds the common difference given two terms.
 * @param termN - The value of the nth term.
 * @param term1 - The value of the first term.
 * @param n - The term number of termN.
 * @returns Common difference = (termN - term1) / (n-1).
 */
export async function commonDifference(termN: number, term1: number, n: number): Promise<number> {
  if (n < 2) throw new Error('n must be at least 2');
  return (termN - term1) / (n - 1);
}
