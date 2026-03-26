/**
 * Checks if a number is prime.
 * @param n - The integer to test.
 * @returns True if prime, false otherwise.
 */
export async function isPrime(n: number): Promise<boolean> {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  const limit = Math.sqrt(n);
  for (let i = 3; i <= limit; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

/**
 * Returns the prime factors of a number.
 * @param n - The integer to factor.
 * @returns Array of prime factors (with repetitions).
 */
export async function primeFactors(n: number): Promise<number[]> {
  const factors: number[] = [];
  let num = Math.abs(n);
  for (let i = 2; i <= num; i++) {
    while (num % i === 0) {
      factors.push(i);
      num /= i;
    }
  }
  return factors;
}

/**
 * Returns all positive divisors of a number.
 * @param n - The integer.
 * @returns Array of factors sorted ascending.
 */
export async function factors(n: number): Promise<number[]> {
  const result: number[] = [];
  const absN = Math.abs(n);
  for (let i = 1; i <= absN; i++) {
    if (absN % i === 0) result.push(i);
  }
  return result;
}

/**
 * Generates the first `count` multiples of a number.
 * @param n - The base number.
 * @param count - Number of multiples to generate (positive).
 * @throws Error if count ≤ 0.
 * @returns Array of multiples.
 */
export async function multiples(n: number, count: number): Promise<number[]> {
  if (count <= 0) throw new Error('Count must be positive');
  const result: number[] = new Array(count);
  for (let i = 1; i <= count; i++) result[i - 1] = n * i;
  return result;
}

/**
 * Checks if a number is even.
 * @param n - The integer.
 * @returns True if even.
 */
export async function isEven(n: number): Promise<boolean> {
  return n % 2 === 0;
}

/**
 * Checks if a number is odd.
 * @param n - The integer.
 * @returns True if odd.
 */
export async function isOdd(n: number): Promise<boolean> {
  return n % 2 !== 0;
}

/**
 * Computes the greatest common divisor (GCD) of two integers.
 * @param a - First integer.
 * @param b - Second integer.
 * @returns GCD(|a|, |b|).
 */
export async function gcd(a: number, b: number): Promise<number> {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

/**
 * Computes the least common multiple (LCM) of two integers.
 * @param a - First integer.
 * @param b - Second integer.
 * @returns LCM(|a|, |b|), or 0 if either is 0.
 */
export async function lcm(a: number, b: number): Promise<number> {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / (await gcd(a, b));
}

/**
 * Computes the GCD of an array of numbers.
 * @param numbers - Array of integers (at least one).
 * @throws Error if array is empty.
 * @returns GCD of all numbers.
 */
export async function gcdMany(numbers: number[]): Promise<number> {
  if (numbers.length === 0) throw new Error('At least one number required');
  let g = numbers[0];
  for (let i = 1; i < numbers.length; i++) g = await gcd(g, numbers[i]);
  return g;
}

/**
 * Computes the LCM of an array of numbers.
 * @param numbers - Array of integers (at least one).
 * @throws Error if array is empty.
 * @returns LCM of all numbers.
 */
export async function lcmMany(numbers: number[]): Promise<number> {
  if (numbers.length === 0) throw new Error('At least one number required');
  let l = numbers[0];
  for (let i = 1; i < numbers.length; i++) l = await lcm(l, numbers[i]);
  return l;
}
