# @devnovaa-id/math-kit

[![npm version](https://badge.fury.io/js/%40devnovaa-id%2Fmath-kit.svg)](https://badge.fury.io/js/%40devnovaa-id%2Fmath-kit)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Ultra-fast, async-first TypeScript library covering all arithmetic concepts. Works in Node.js, React, and browsers.

## Installation

```bash
npm install @devnovaa-id/math-kit
```

## Quick Start

```typescript
import { arithmetic } from '@devnovaa-id/math-kit';

// Basic operations
console.log(await arithmetic.add(1, 2, 3));        // 6
console.log(await arithmetic.multiply(2, 3, 4));   // 24

// Fractions
console.log(await arithmetic.fractionToDecimal('1 1/2')); // 1.5

// Number theory
console.log(await arithmetic.isPrime(7));          // true
console.log(await arithmetic.gcd(12, 18));         // 6

// Expression evaluation
console.log(await arithmetic.evaluate('3 + 4 * 2 / (1 - 5) ^ 2')); // 3.5
```

## Topics Covered

- ✅ Basic operations (+, -, ×, ÷, ^, √)
- ✅ Mixed operations & precedence
- ✅ Number classification (natural, whole, integer, rational, irrational, real, prime, composite, even, odd)
- ✅ Fractions (all operations, conversions)
- ✅ Percentages, ratios, scale, proportion
- ✅ Arithmetic sequences & series
- ✅ Finance (profit/loss, discount, tax, simple interest)
- ✅ Motion (speed, distance, time)
- ✅ Rounding, scientific notation, estimation
- ✅ Place value, digit extraction
- ✅ Number patterns (square, triangle, Fibonacci)
- ✅ Expression evaluation with full precedence

## API Reference

### Basic Arithmetic

#### `add(numbers?: number[]): Promise<Promise<number>>`

Adds all provided numbers.

**Example:**
```typescript
await arithmetic.add(1, 2, 3); // 6
```

#### `subtract(a: number, b: number): Promise<Promise<number>>`

Subtracts the second number from the first.

**Example:**
```typescript
await arithmetic.subtract(10, 3); // 7
```

#### `multiply(numbers?: number[]): Promise<Promise<number>>`

Multiplies all provided numbers.

**Example:**
```typescript
await arithmetic.multiply(2, 3, 4); // 24
```

#### `divide(a: number, b: number): Promise<Promise<number>>`

Divides the first number by the second.

**Example:**
```typescript
await arithmetic.divide(15, 3); // 5
```

#### `power(base: number, exponent: number): Promise<Promise<number>>`

Raises a base to an exponent.

**Example:**
```typescript
await arithmetic.power(2, 3); // 8
```

#### `sqrt(n: number): Promise<Promise<number>>`

Calculates the square root of a number.

**Example:**
```typescript
await arithmetic.sqrt(16); // 4
```

### Number Classification

#### `isNatural(n: number): Promise<Promise<boolean>>`

Checks if a number is a natural number (positive integer ≥ 1).

**Example:**
```typescript
await arithmetic.isNatural(5); // true
```

#### `isWhole(n: number): Promise<Promise<boolean>>`

Checks if a number is a whole number (non‑negative integer).

**Example:**
```typescript
await arithmetic.isWhole(0); // true
```

#### `isInteger(n: number): Promise<Promise<boolean>>`

Checks if a number is an integer.

**Example:**
```typescript
await arithmetic.isInteger(-3); // true
```

#### `isRational(n: number): Promise<Promise<boolean>>`

Checks if a number is rational (finite and not NaN).

**Example:**
```typescript
await arithmetic.isRational(0.5); // true
```

#### `isIrrational(n: number): Promise<Promise<boolean>>`

Checks if a number is irrational. Always returns false because JavaScript numbers are finite.

**Example:**
```typescript
await arithmetic.isIrrational(Math.PI); // false
```

#### `isReal(n: number): Promise<Promise<boolean>>`

Checks if a number is a real number (finite and not NaN).

**Example:**
```typescript
await arithmetic.isReal(42); // true
```

#### `isComposite(n: number): Promise<Promise<boolean>>`

Checks if a number is composite (positive integer > 1 with at least one divisor other than 1 and itself).

**Example:**
```typescript
await arithmetic.isComposite(6); // true
```

### Expression Evaluation

#### `evaluate(expression: string): Promise<Promise<number>>`

Evaluates a mathematical expression.
Supports +, -, *, /, ^, parentheses, and decimal numbers.

**Example:**
```typescript
await arithmetic.evaluate("3 + 4 * 2 / (1 - 5) ^ 2"); // 3.5
```

### Finance

#### `profitLoss(costPrice: number, sellingPrice: number): Promise<Promise<ProfitLoss>>`

Calculates profit or loss from cost and selling prices.

**Example:**
```typescript
await arithmetic.profitLoss(10000, 12000); // { profit: 2000, loss: 0, percentage: 20 }
```

#### `discount(price: number, discountPercent: number): Promise<Promise<Discount>>`

Applies a percentage discount to a price.

**Example:**
```typescript
await arithmetic.discount(200000, 25); // { discountAmount: 50000, finalPrice: 150000 }
```

#### `tax(price: number, taxPercent: number): Promise<Promise<Tax>>`

Adds a percentage tax to a price.

**Example:**
```typescript
await arithmetic.tax(150000, 10); // { taxAmount: 15000, total: 165000 }
```

#### `simpleInterest(principal: number, ratePercent: number, time: number): Promise<Promise<SimpleInterest>>`

Computes simple interest.

**Example:**
```typescript
await arithmetic.simpleInterest(1000000, 5, 2); // { interest: 100000, total: 1100000 }
```

### Fractions

#### `parseFraction(input: string | number | Fraction): Promise<Promise<Fraction>>`

Parses a fraction from a string, number, or existing Fraction object.

**Example:**
```typescript
await arithmetic.parseFraction("1 1/2"); // { numerator: 3, denominator: 2 }
```

#### `fractionToDecimal(fraction: string | number | Fraction): Promise<Promise<number>>`

Converts a fraction to a decimal number.

**Example:**
```typescript
await arithmetic.fractionToDecimal("3/4"); // 0.75
```

#### `decimalToFraction(decimal: number): Promise<Promise<Fraction>>`

Approximates a decimal as a simplified fraction.

**Example:**
```typescript
await arithmetic.decimalToFraction(0.75); // { numerator: 3, denominator: 4 }
```

#### `simplifyFraction(fraction: string | number | Fraction): Promise<Promise<Fraction>>`

Simplifies a fraction.

**Example:**
```typescript
await arithmetic.simplifyFraction("6/8"); // { numerator: 3, denominator: 4 }
```

#### `addFractions(f1: string | number | Fraction, f2: string | number | Fraction): Promise<Promise<Fraction>>`

Adds two fractions.

**Example:**
```typescript
await arithmetic.addFractions("1/2", "1/3"); // { numerator: 5, denominator: 6 }
```

#### `subtractFractions(f1: string | number | Fraction, f2: string | number | Fraction): Promise<Promise<Fraction>>`

Subtracts two fractions.

**Example:**
```typescript
await arithmetic.subtractFractions(f1: value, f2: value);
```

#### `multiplyFractions(f1: string | number | Fraction, f2: string | number | Fraction): Promise<Promise<Fraction>>`

Multiplies two fractions.

**Example:**
```typescript
await arithmetic.multiplyFractions(f1: value, f2: value);
```

#### `divideFractions(f1: string | number | Fraction, f2: string | number | Fraction): Promise<Promise<Fraction>>`

Divides one fraction by another.

**Example:**
```typescript
await arithmetic.divideFractions(f1: value, f2: value);
```

#### `fractionToString(fraction: Fraction): Promise<Promise<string>>`

Converts a fraction object to a string.

**Example:**
```typescript
await arithmetic.fractionToString(fraction: value);
```

### Motion (Speed, Distance, Time)

#### `speed(distance: number, time: number): Promise<Promise<number>>`

Calculates speed given distance and time.

**Example:**
```typescript
await arithmetic.speed(150, 3); // 50
```

#### `distance(speed: number, time: number): Promise<Promise<number>>`

Calculates distance given speed and time.

**Example:**
```typescript
await arithmetic.distance(60, 2.5); // 150
```

#### `time(distance: number, speed: number): Promise<Promise<number>>`

Calculates time given distance and speed.

**Example:**
```typescript
await arithmetic.time(180, 60); // 3
```

### Number Theory

#### `isPrime(n: number): Promise<Promise<boolean>>`

Checks if a number is prime.

**Example:**
```typescript
await arithmetic.isPrime(7); // true
```

#### `primeFactors(n: number): Promise<Promise<number[]>>`

Returns the prime factors of a number.

**Example:**
```typescript
await arithmetic.primeFactors(12); // [2,2,3]
```

#### `factors(n: number): Promise<Promise<number[]>>`

Returns all positive divisors of a number.

**Example:**
```typescript
await arithmetic.factors(12); // [1,2,3,4,6,12]
```

#### `multiples(n: number, count: number): Promise<Promise<number[]>>`

Generates the first `count` multiples of a number.

**Example:**
```typescript
await arithmetic.multiples(3, 5); // [3,6,9,12,15]
```

#### `isEven(n: number): Promise<Promise<boolean>>`

Checks if a number is even.

**Example:**
```typescript
await arithmetic.isEven(4); // true
```

#### `isOdd(n: number): Promise<Promise<boolean>>`

Checks if a number is odd.

**Example:**
```typescript
await arithmetic.isOdd(5); // true
```

#### `gcd(a: number, b: number): Promise<Promise<number>>`

Computes the greatest common divisor (GCD) of two integers.

**Example:**
```typescript
await arithmetic.gcd(12, 18); // 6
```

#### `lcm(a: number, b: number): Promise<Promise<number>>`

Computes the least common multiple (LCM) of two integers.

**Example:**
```typescript
await arithmetic.lcm(4, 6); // 12
```

#### `gcdMany(numbers: number[]): Promise<Promise<number>>`

Computes the GCD of an array of numbers.

**Example:**
```typescript
await arithmetic.gcdMany([1,2,3]);
```

#### `lcmMany(numbers: number[]): Promise<Promise<number>>`

Computes the LCM of an array of numbers.

**Example:**
```typescript
await arithmetic.lcmMany([1,2,3]);
```

### Number Patterns

#### `squareNumbers(count: number): Promise<Promise<number[]>>`

Generates the first `count` square numbers (1², 2², …).

**Example:**
```typescript
await arithmetic.squareNumbers(5); // [1,4,9,16,25]
```

#### `triangleNumbers(count: number): Promise<Promise<number[]>>`

Generates the first `count` triangle numbers (1, 3, 6, 10, …).

**Example:**
```typescript
await arithmetic.triangleNumbers(5); // [1,3,6,10,15]
```

#### `fibonacci(n: number): Promise<Promise<number[]>>`

Generates the first `n` Fibonacci numbers.

**Example:**
```typescript
await arithmetic.fibonacci(7); // [0,1,1,2,3,5,8]
```

### Percent & Ratio

#### `percentage(value: number, total: number): Promise<Promise<number>>`

Calculates the percentage of a value relative to a total.

**Example:**
```typescript
await arithmetic.percentage(30, 150); // 20
```

#### `percentOf(percent: number, total: number): Promise<Promise<number>>`

Calculates the amount corresponding to a percentage of a total.

**Example:**
```typescript
await arithmetic.percentOf(20, 500); // 100
```

#### `ratio(a: number, b: number): Promise<Promise<string>>`

Returns the ratio of two numbers as a string.

**Example:**
```typescript
await arithmetic.ratio(3, 5); // "3:5"
```

#### `scale(originalSize: number, mapSize: number): Promise<Promise<ScaleResult>>`

Calculates the scale factor between an original size and a map size.

**Example:**
```typescript
await arithmetic.scale(100, 5); // { ratio: "100:5", factor: 20 }
```

#### `proportion(a: number, b: number, c: number): Promise<Promise<number>>`

Solves a proportion a : b = c : x for x.

**Example:**
```typescript
await arithmetic.proportion(2, 4, 3); // 6
```

### Place Value

#### `digitAtPlace(number: number, place: number): Promise<Promise<number>>`

Extracts the digit at a given place (power of ten) from a number.

**Example:**
```typescript
await arithmetic.digitAtPlace(1234, 2); // 2
```

#### `splitNumber(number: number): Promise<Promise<{ integerPart: number; decimalPart: number; }>>`

Splits a number into its integer and fractional parts.

**Example:**
```typescript
await arithmetic.splitNumber(12.345); // { integerPart: 12, decimalPart: 0.345 }
```

### Rounding & Estimation

#### `roundToDecimal(number: number, decimals: number): Promise<Promise<number>>`

Rounds a number to a specified number of decimal places.

**Example:**
```typescript
await arithmetic.roundToDecimal(3.14159, 2); // 3.14
```

#### `scientificNotation(number: number): Promise<Promise<string>>`

Converts a number to scientific notation.

**Example:**
```typescript
await arithmetic.scientificNotation(123456); // "1.23456e+5"
```

#### `estimate(number: number, precision: number): Promise<Promise<number>>`

Rounds a number to a specified precision (nearest multiple of 10^precision).

**Example:**
```typescript
await arithmetic.estimate(123456, 3); // 123000
```

### Arithmetic Sequences

#### `nthTerm(firstTerm: number, commonDiff: number, n: number): Promise<Promise<number>>`

Finds the nth term of an arithmetic sequence.

**Example:**
```typescript
await arithmetic.nthTerm(2, 3, 5); // 14
```

#### `sumOfNTerms(firstTerm: number, commonDiff: number, n: number): Promise<Promise<number>>`

Calculates the sum of the first n terms of an arithmetic sequence.

**Example:**
```typescript
await arithmetic.sumOfNTerms(1, 2, 10); // 100
```

#### `firstTermFromNth(termN: number, commonDiff: number, n: number): Promise<Promise<number>>`

Finds the first term given the nth term and common difference.

**Example:**
```typescript
await arithmetic.firstTermFromNth(termN: value, commonDiff: value, 5);
```

#### `commonDifference(termN: number, term1: number, n: number): Promise<Promise<number>>`

Finds the common difference given two terms.

**Example:**
```typescript
await arithmetic.commonDifference(termN: value, term1: value, 5);
```

## License

MIT © [devnovaa-id](https://github.com/devnovaa-id)