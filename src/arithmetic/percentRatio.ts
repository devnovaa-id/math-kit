/**
 * Calculates the percentage of a value relative to a total.
 * @param value - The part.
 * @param total - The whole.
 * @throws Error if total is zero.
 * @returns Percentage (value / total) * 100.
 */
export async function percentage(value: number, total: number): Promise<number> {
  if (total === 0) throw new Error('Total cannot be zero');
  return (value / total) * 100;
}

/**
 * Calculates the amount corresponding to a percentage of a total.
 * @param percent - The percentage.
 * @param total - The whole.
 * @returns The amount (percent/100) * total.
 */
export async function percentOf(percent: number, total: number): Promise<number> {
  return (percent / 100) * total;
}

/**
 * Returns the ratio of two numbers as a string.
 * @param a - First number.
 * @param b - Second number.
 * @returns String "a:b".
 */
export async function ratio(a: number, b: number): Promise<string> {
  return `${a}:${b}`;
}

export interface ScaleResult {
  ratio: string;
  factor: number;
}

/**
 * Calculates the scale factor between an original size and a map size.
 * @param originalSize - The real size.
 * @param mapSize - The size on the map.
 * @returns Object containing the ratio "originalSize:mapSize" and the factor.
 */
export async function scale(originalSize: number, mapSize: number): Promise<ScaleResult> {
  const factor = originalSize / mapSize;
  return { ratio: `${originalSize}:${mapSize}`, factor };
}

/**
 * Solves a proportion a : b = c : x for x.
 * @param a - First term of the first ratio.
 * @param b - Second term of the first ratio.
 * @param c - First term of the second ratio.
 * @throws Error if a is zero.
 * @returns The unknown x = (b * c) / a.
 */
export async function proportion(a: number, b: number, c: number): Promise<number> {
  if (a === 0) throw new Error('First term cannot be zero');
  return (b * c) / a;
}
