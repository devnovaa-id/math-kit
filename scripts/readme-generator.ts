import { readdir, writeFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { Project, SyntaxKind, FunctionDeclaration } from 'ts-morph';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src', 'arithmetic');
const outputFile = path.join(rootDir, 'README.md');

// Categories mapping
const categoryMap: Record<string, string> = {
  basic: 'Basic Arithmetic',
  numberTheory: 'Number Theory',
  fractions: 'Fractions',
  percentRatio: 'Percent & Ratio',
  sequences: 'Arithmetic Sequences',
  finance: 'Finance',
  motion: 'Motion (Speed, Distance, Time)',
  rounding: 'Rounding & Estimation',
  evaluator: 'Expression Evaluation',
  classification: 'Number Classification',
  placeValue: 'Place Value',
  patterns: 'Number Patterns',
};

/**
 * Membersihkan string tipe dari path absolut dan import(...)
 * Contoh: "Promise<import(\"/path/to/file\").ScaleResult>" -> "Promise<ScaleResult>"
 */
function cleanType(typeText: string): string {
  // Hilangkan import("...") dan ambil hanya nama setelah titik
  // Pola: import("...").TypeName
  const importPattern = /import\("[^"]+"\)\.(\w+)/g;
  let cleaned = typeText.replace(importPattern, '$1');
  // Hapus sisa path jika masih ada (misal: /data/data/.../file.ts)
  cleaned = cleaned.replace(/\/[^/]+\.(ts|js)/g, '');
  return cleaned;
}

async function generateReadme() {
  const project = new Project();
  const files = await readdir(srcDir);
  const tsFiles = files.filter(f => f.endsWith('.ts') && f !== 'index.ts');

  const sections: { title: string; functions: any[] }[] = [];

  for (const file of tsFiles) {
    const filePath = path.join(srcDir, file);
    const sourceFile = project.addSourceFileAtPath(filePath);
    const functions: any[] = [];

    const exportedDeclarations = sourceFile.getExportSymbols();
    for (const decl of exportedDeclarations) {
      const fn = decl.getDeclarations()[0];
      if (fn && (fn.isKind(SyntaxKind.FunctionDeclaration) || fn.isKind(SyntaxKind.FunctionExpression))) {
        const func = fn as FunctionDeclaration;
        const name = func.getName();
        if (!name) continue;

        // JSDoc
        const jsDocs = func.getJsDocs();
        const description = jsDocs.length > 0 ? jsDocs[0].getDescription().trim() : 'No description available.';

        // Parameter
        const params = func.getParameters().map(p => {
          let type = p.getType().getText();
          type = cleanType(type);
          return {
            name: p.getName(),
            type,
            optional: p.isOptional(),
          };
        });

        // Return type
        let returnType = func.getReturnType().getText();
        returnType = cleanType(returnType);

        // Build signature
        const signature = `${name}(${params.map(p => `${p.name}${p.optional ? '?' : ''}: ${p.type}`).join(', ')}): Promise<${returnType}>`;

        functions.push({
          name,
          signature,
          description,
          params,
          returnType,
          example: generateExample(name, params),
        });
      }
    }

    if (functions.length > 0) {
      const baseName = path.basename(file, '.ts');
      const title = categoryMap[baseName] || baseName;
      sections.push({ title, functions });
    }
  }

  // Build markdown
  let readme = `# @devnovaa-id/math-kit

[![npm version](https://badge.fury.io/js/%40devnovaa-id%2Fmath-kit.svg)](https://badge.fury.io/js/%40devnovaa-id%2Fmath-kit)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Ultra-fast, async-first TypeScript library covering all arithmetic concepts. Works in Node.js, React, and browsers.

## Installation

\`\`\`bash
npm install @devnovaa-id/math-kit
\`\`\`

## Quick Start

\`\`\`typescript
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
\`\`\`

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

`;

  for (const section of sections) {
    readme += `### ${section.title}\n\n`;
    for (const fn of section.functions) {
      readme += `#### \`${fn.signature}\`\n\n`;
      readme += `${fn.description}\n\n`;
      readme += `**Example:**\n\`\`\`typescript\n${fn.example}\n\`\`\`\n\n`;
    }
  }

  readme += `## License

MIT © [devnovaa-id](https://github.com/devnovaa-id)
`;

  await writeFile(outputFile, readme, 'utf-8');
  console.log(`README.md generated at ${outputFile}`);
}

function generateExample(name: string, params: any[]): string {
  // Heuristic to generate realistic examples
  switch (name) {
    case 'add': return 'await arithmetic.add(1, 2, 3); // 6';
    case 'subtract': return 'await arithmetic.subtract(10, 3); // 7';
    case 'multiply': return 'await arithmetic.multiply(2, 3, 4); // 24';
    case 'divide': return 'await arithmetic.divide(15, 3); // 5';
    case 'power': return 'await arithmetic.power(2, 3); // 8';
    case 'sqrt': return 'await arithmetic.sqrt(16); // 4';
    case 'isPrime': return 'await arithmetic.isPrime(7); // true';
    case 'primeFactors': return 'await arithmetic.primeFactors(12); // [2,2,3]';
    case 'factors': return 'await arithmetic.factors(12); // [1,2,3,4,6,12]';
    case 'multiples': return 'await arithmetic.multiples(3, 5); // [3,6,9,12,15]';
    case 'isEven': return 'await arithmetic.isEven(4); // true';
    case 'isOdd': return 'await arithmetic.isOdd(5); // true';
    case 'gcd': return 'await arithmetic.gcd(12, 18); // 6';
    case 'lcm': return 'await arithmetic.lcm(4, 6); // 12';
    case 'parseFraction': return 'await arithmetic.parseFraction("1 1/2"); // { numerator: 3, denominator: 2 }';
    case 'fractionToDecimal': return 'await arithmetic.fractionToDecimal("3/4"); // 0.75';
    case 'decimalToFraction': return 'await arithmetic.decimalToFraction(0.75); // { numerator: 3, denominator: 4 }';
    case 'simplifyFraction': return 'await arithmetic.simplifyFraction("6/8"); // { numerator: 3, denominator: 4 }';
    case 'addFractions': return 'await arithmetic.addFractions("1/2", "1/3"); // { numerator: 5, denominator: 6 }';
    case 'percentage': return 'await arithmetic.percentage(30, 150); // 20';
    case 'percentOf': return 'await arithmetic.percentOf(20, 500); // 100';
    case 'ratio': return 'await arithmetic.ratio(3, 5); // "3:5"';
    case 'scale': return 'await arithmetic.scale(100, 5); // { ratio: "100:5", factor: 20 }';
    case 'proportion': return 'await arithmetic.proportion(2, 4, 3); // 6';
    case 'nthTerm': return 'await arithmetic.nthTerm(2, 3, 5); // 14';
    case 'sumOfNTerms': return 'await arithmetic.sumOfNTerms(1, 2, 10); // 100';
    case 'profitLoss': return 'await arithmetic.profitLoss(10000, 12000); // { profit: 2000, loss: 0, percentage: 20 }';
    case 'discount': return 'await arithmetic.discount(200000, 25); // { discountAmount: 50000, finalPrice: 150000 }';
    case 'tax': return 'await arithmetic.tax(150000, 10); // { taxAmount: 15000, total: 165000 }';
    case 'simpleInterest': return 'await arithmetic.simpleInterest(1000000, 5, 2); // { interest: 100000, total: 1100000 }';
    case 'speed': return 'await arithmetic.speed(150, 3); // 50';
    case 'distance': return 'await arithmetic.distance(60, 2.5); // 150';
    case 'time': return 'await arithmetic.time(180, 60); // 3';
    case 'roundToDecimal': return 'await arithmetic.roundToDecimal(3.14159, 2); // 3.14';
    case 'scientificNotation': return 'await arithmetic.scientificNotation(123456); // "1.23456e+5"';
    case 'estimate': return 'await arithmetic.estimate(123456, 3); // 123000';
    case 'evaluate': return 'await arithmetic.evaluate("3 + 4 * 2 / (1 - 5) ^ 2"); // 3.5';
    case 'isNatural': return 'await arithmetic.isNatural(5); // true';
    case 'isWhole': return 'await arithmetic.isWhole(0); // true';
    case 'isInteger': return 'await arithmetic.isInteger(-3); // true';
    case 'isRational': return 'await arithmetic.isRational(0.5); // true';
    case 'isIrrational': return 'await arithmetic.isIrrational(Math.PI); // false';
    case 'isReal': return 'await arithmetic.isReal(42); // true';
    case 'isComposite': return 'await arithmetic.isComposite(6); // true';
    case 'digitAtPlace': return 'await arithmetic.digitAtPlace(1234, 2); // 2';
    case 'splitNumber': return 'await arithmetic.splitNumber(12.345); // { integerPart: 12, decimalPart: 0.345 }';
    case 'squareNumbers': return 'await arithmetic.squareNumbers(5); // [1,4,9,16,25]';
    case 'triangleNumbers': return 'await arithmetic.triangleNumbers(5); // [1,3,6,10,15]';
    case 'fibonacci': return 'await arithmetic.fibonacci(7); // [0,1,1,2,3,5,8]';
    default: {
      const exampleParams = params.map(p => {
        if (p.name === 'numbers') return '[1,2,3]';
        if (p.name === 'n') return '5';
        if (p.name === 'a' && p.name === 'b') return '10, 3';
        return `${p.name}: value`;
      }).join(', ');
      return `await arithmetic.${name}(${exampleParams});`;
    }
  }
}

generateReadme().catch(console.error);
