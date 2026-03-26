type Token = number | string;

function tokenize(expr: string): Token[] {
  const tokens: Token[] = [];
  const regex = /(\d+(?:\.\d+)?)|([+\-*/^()])/g;
  let match;
  while ((match = regex.exec(expr)) !== null) {
    if (match[1]) tokens.push(parseFloat(match[1]));
    else if (match[2]) tokens.push(match[2]);
  }
  return tokens;
}

function toRPN(tokens: Token[]): Token[] {
  const output: Token[] = [];
  const operators: string[] = [];
  const precedence: Record<string, number> = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };
  const associativity: Record<string, 'left' | 'right'> = { '+': 'left', '-': 'left', '*': 'left', '/': 'left', '^': 'right' };

  for (const token of tokens) {
    if (typeof token === 'number') {
      output.push(token);
    } else if ('+-*/^'.includes(token)) {
      while (operators.length > 0 && operators[operators.length - 1] !== '(' &&
             (precedence[operators[operators.length - 1]] > precedence[token] ||
              (precedence[operators[operators.length - 1]] === precedence[token] && associativity[token] === 'left'))) {
        output.push(operators.pop()!);
      }
      operators.push(token);
    } else if (token === '(') {
      operators.push(token);
    } else if (token === ')') {
      while (operators.length > 0 && operators[operators.length - 1] !== '(') {
        output.push(operators.pop()!);
      }
      if (operators.length === 0 || operators.pop() !== '(') throw new Error('Mismatched parentheses');
    } else {
      throw new Error(`Unknown token: ${token}`);
    }
  }
  while (operators.length > 0) {
    const op = operators.pop()!;
    if (op === '(' || op === ')') throw new Error('Mismatched parentheses');
    output.push(op);
  }
  return output;
}

function evaluateRPN(rpn: Token[]): number {
  const stack: number[] = [];
  for (const token of rpn) {
    if (typeof token === 'number') {
      stack.push(token);
    } else {
      const b = stack.pop()!;
      const a = stack.pop()!;
      switch (token) {
        case '+': stack.push(a + b); break;
        case '-': stack.push(a - b); break;
        case '*': stack.push(a * b); break;
        case '/':
          if (b === 0) throw new Error('Division by zero');
          stack.push(a / b);
          break;
        case '^': stack.push(Math.pow(a, b)); break;
        default: throw new Error(`Unknown operator: ${token}`);
      }
    }
  }
  if (stack.length !== 1) throw new Error('Invalid expression');
  return stack[0];
}

/**
 * Evaluates a mathematical expression.
 * Supports +, -, *, /, ^, parentheses, and decimal numbers.
 * @param expression - The expression string (e.g., "3+4*2/(1-5)^2").
 * @returns The computed result.
 */
export async function evaluate(expression: string): Promise<number> {
  const expr = expression.replace(/\s/g, '');
  if (!expr) throw new Error('Empty expression');
  const tokens = tokenize(expr);
  const rpn = toRPN(tokens);
  return evaluateRPN(rpn);
}
