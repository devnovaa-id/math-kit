export interface Fraction {
  numerator: number;
  denominator: number;
}

function simplify(num: number, den: number): Fraction {
  if (den === 0) throw new Error('Denominator cannot be zero');
  let a = Math.abs(num);
  let b = Math.abs(den);
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  const g = a;
  return { numerator: num / g, denominator: den / g };
}

/**
 * Parses a fraction from a string, number, or existing Fraction object.
 * @param input - Fraction as "a/b", "whole a/b", number, or Fraction.
 * @returns Simplified fraction object.
 */
export async function parseFraction(input: Fraction | string | number): Promise<Fraction> {
  if (typeof input === 'object' && 'numerator' in input && 'denominator' in input) {
    return simplify(input.numerator, input.denominator);
  }
  if (typeof input === 'number') {
    return { numerator: input, denominator: 1 };
  }
  const mixed = input.match(/(\d+)\s+(\d+)\/(\d+)/);
  if (mixed) {
    const whole = parseInt(mixed[1]);
    const num = parseInt(mixed[2]);
    const den = parseInt(mixed[3]);
    return simplify(whole * den + num, den);
  }
  const parts = input.split('/');
  if (parts.length === 2) {
    const num = parseFloat(parts[0]);
    const den = parseFloat(parts[1]);
    if (isNaN(num) || isNaN(den) || den === 0) throw new Error('Invalid fraction');
    return simplify(num, den);
  }
  throw new Error('Invalid fraction format');
}

/**
 * Converts a fraction to a decimal number.
 * @param fraction - Fraction, string, or number.
 * @returns Decimal value.
 */
export async function fractionToDecimal(fraction: Fraction | string | number): Promise<number> {
  const { numerator, denominator } = await parseFraction(fraction);
  return numerator / denominator;
}

/**
 * Approximates a decimal as a simplified fraction.
 * @param decimal - The decimal number.
 * @returns Simplified fraction approximating the decimal.
 */
export async function decimalToFraction(decimal: number): Promise<Fraction> {
  const precision = 1e-12;
  let numerator = decimal;
  let denominator = 1;
  while (Math.abs(numerator - Math.round(numerator)) > precision && denominator < 1e12) {
    numerator *= 10;
    denominator *= 10;
  }
  numerator = Math.round(numerator);
  return simplify(numerator, denominator);
}

/**
 * Simplifies a fraction.
 * @param fraction - Fraction, string, or number.
 * @returns Simplified fraction object.
 */
export async function simplifyFraction(fraction: Fraction | string | number): Promise<Fraction> {
  return parseFraction(fraction);
}

/**
 * Adds two fractions.
 * @param f1 - First fraction.
 * @param f2 - Second fraction.
 * @returns Sum as a simplified fraction.
 */
export async function addFractions(f1: Fraction | string | number, f2: Fraction | string | number): Promise<Fraction> {
  const a = await parseFraction(f1);
  const b = await parseFraction(f2);
  const num = a.numerator * b.denominator + b.numerator * a.denominator;
  const den = a.denominator * b.denominator;
  return simplify(num, den);
}

/**
 * Subtracts two fractions.
 * @param f1 - First fraction.
 * @param f2 - Second fraction.
 * @returns Difference as a simplified fraction.
 */
export async function subtractFractions(f1: Fraction | string | number, f2: Fraction | string | number): Promise<Fraction> {
  const a = await parseFraction(f1);
  const b = await parseFraction(f2);
  const num = a.numerator * b.denominator - b.numerator * a.denominator;
  const den = a.denominator * b.denominator;
  return simplify(num, den);
}

/**
 * Multiplies two fractions.
 * @param f1 - First fraction.
 * @param f2 - Second fraction.
 * @returns Product as a simplified fraction.
 */
export async function multiplyFractions(f1: Fraction | string | number, f2: Fraction | string | number): Promise<Fraction> {
  const a = await parseFraction(f1);
  const b = await parseFraction(f2);
  const num = a.numerator * b.numerator;
  const den = a.denominator * b.denominator;
  return simplify(num, den);
}

/**
 * Divides one fraction by another.
 * @param f1 - Dividend.
 * @param f2 - Divisor.
 * @returns Quotient as a simplified fraction.
 */
export async function divideFractions(f1: Fraction | string | number, f2: Fraction | string | number): Promise<Fraction> {
  const a = await parseFraction(f1);
  const b = await parseFraction(f2);
  const num = a.numerator * b.denominator;
  const den = a.denominator * b.numerator;
  return simplify(num, den);
}

/**
 * Converts a fraction object to a string.
 * @param fraction - Fraction object.
 * @returns String in "numerator/denominator" format.
 */
export async function fractionToString(fraction: Fraction): Promise<string> {
  return `${fraction.numerator}/${fraction.denominator}`;
}
