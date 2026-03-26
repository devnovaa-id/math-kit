/**
 * Rounds a number to a specified number of decimal places.
 * @param number - The number to round.
 * @param decimals - Number of decimal places (non‑negative).
 * @throws Error if decimals < 0.
 * @returns Rounded number.
 */
export async function roundToDecimal(number: number, decimals: number): Promise<number> {
  if (decimals < 0) throw new Error('Decimals must be non-negative');
  const factor = Math.pow(10, decimals);
  return Math.round(number * factor) / factor;
}

/**
 * Converts a number to scientific notation.
 * @param number - The number.
 * @returns String in scientific notation.
 */
export async function scientificNotation(number: number): Promise<string> {
  return number.toExponential();
}

/**
 * Rounds a number to a specified precision (nearest multiple of 10^precision).
 * @param number - The number to estimate.
 * @param precision - Power of ten (e.g., 3 rounds to nearest thousand).
 * @throws Error if precision < 0.
 * @returns Rounded number.
 */
export async function estimate(number: number, precision: number): Promise<number> {
  if (precision < 0) throw new Error('Precision must be non-negative');
  const factor = Math.pow(10, precision);
  return Math.round(number / factor) * factor;
}
