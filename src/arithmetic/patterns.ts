/**
 * Generates the first `count` square numbers (1², 2², …).
 * @param count - Number of squares to generate.
 * @returns Array of square numbers.
 */
export async function squareNumbers(count: number): Promise<number[]> {
  const result: number[] = new Array(count);
  for (let i = 1; i <= count; i++) result[i - 1] = i * i;
  return result;
}

/**
 * Generates the first `count` triangle numbers (1, 3, 6, 10, …).
 * @param count - Number of triangle numbers to generate.
 * @returns Array of triangle numbers.
 */
export async function triangleNumbers(count: number): Promise<number[]> {
  const result: number[] = new Array(count);
  for (let i = 1; i <= count; i++) result[i - 1] = (i * (i + 1)) / 2;
  return result;
}

/**
 * Generates the first `n` Fibonacci numbers.
 * @param n - Number of Fibonacci numbers to generate.
 * @returns Array of Fibonacci numbers starting from 0.
 */
export async function fibonacci(n: number): Promise<number[]> {
  if (n <= 0) return [];
  if (n === 1) return [0];
  const seq = new Array(n);
  seq[0] = 0;
  seq[1] = 1;
  for (let i = 2; i < n; i++) seq[i] = seq[i - 1] + seq[i - 2];
  return seq;
}
