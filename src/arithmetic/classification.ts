/**
 * Checks if a number is a natural number (positive integer ≥ 1).
 * @param n - The number.
 * @returns True if natural.
 */
export async function isNatural(n: number): Promise<boolean> {
  return Number.isInteger(n) && n >= 1;
}

/**
 * Checks if a number is a whole number (non‑negative integer).
 * @param n - The number.
 * @returns True if whole.
 */
export async function isWhole(n: number): Promise<boolean> {
  return Number.isInteger(n) && n >= 0;
}

/**
 * Checks if a number is an integer.
 * @param n - The number.
 * @returns True if integer.
 */
export async function isInteger(n: number): Promise<boolean> {
  return Number.isInteger(n);
}

/**
 * Checks if a number is rational (finite and not NaN).
 * @param n - The number.
 * @returns True if rational (in the sense of being a real number).
 */
export async function isRational(n: number): Promise<boolean> {
  return !Number.isNaN(n) && isFinite(n);
}

/**
 * Checks if a number is irrational. Always returns false because JavaScript numbers are finite.
 * @returns false
 */
export async function isIrrational(n: number): Promise<boolean> {
  return false;
}

/**
 * Checks if a number is a real number (finite and not NaN).
 * @param n - The number.
 * @returns True if real.
 */
export async function isReal(n: number): Promise<boolean> {
  return !Number.isNaN(n) && isFinite(n);
}

/**
 * Checks if a number is composite (positive integer > 1 with at least one divisor other than 1 and itself).
 * @param n - The number.
 * @returns True if composite.
 */
export async function isComposite(n: number): Promise<boolean> {
  if (!Number.isInteger(n) || n <= 1) return false;
  if (n === 2) return false;
  const sqrt = Math.sqrt(n);
  for (let i = 2; i <= sqrt; i++) {
    if (n % i === 0) return true;
  }
  return false;
}
