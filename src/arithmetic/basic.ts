/**
 * Adds all provided numbers.
 * @param numbers - List of numbers to sum.
 * @returns The sum of the numbers.
 */
export async function add(...numbers: number[]): Promise<number> {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) sum += numbers[i];
  return sum;
}

/**
 * Subtracts the second number from the first.
 * @param a - Minuend.
 * @param b - Subtrahend.
 * @returns The difference a - b.
 */
export async function subtract(a: number, b: number): Promise<number> {
  return a - b;
}

/**
 * Multiplies all provided numbers.
 * @param numbers - List of numbers to multiply.
 * @returns The product.
 */
export async function multiply(...numbers: number[]): Promise<number> {
  let product = 1;
  for (let i = 0; i < numbers.length; i++) product *= numbers[i];
  return product;
}

/**
 * Divides the first number by the second.
 * @param a - Dividend.
 * @param b - Divisor.
 * @throws Error if divisor is zero.
 * @returns The quotient a / b.
 */
export async function divide(a: number, b: number): Promise<number> {
  if (b === 0) throw new Error('Division by zero');
  return a / b;
}

/**
 * Raises a base to an exponent.
 * @param base - The base number.
 * @param exponent - The exponent.
 * @returns base ^ exponent.
 */
export async function power(base: number, exponent: number): Promise<number> {
  return Math.pow(base, exponent);
}

/**
 * Calculates the square root of a number.
 * @param n - A non‑negative number.
 * @throws Error if n is negative.
 * @returns The square root.
 */
export async function sqrt(n: number): Promise<number> {
  if (n < 0) throw new Error('Square root of negative number');
  return Math.sqrt(n);
}
