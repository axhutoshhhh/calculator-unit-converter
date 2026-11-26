import { create, all } from 'mathjs';

const math = create(all, {
  number: 'number',
  precision: 14
});

math.import(
  {
    factorial: (x) => {
      if (typeof x !== 'number' || x < 0 || !Number.isInteger(x)) {
        throw new Error('Factorial requires a non-negative integer');
      }
      if (x > 170) {
        throw new Error('Result is too large');
      }
      // Compute iteratively to avoid recursion/override issues
      let res = 1;
      for (let i = 2; i <= x; i++) res *= i;
      return res;
    }
  },
  { override: true }
);

// Allowed identifiers in expressions
const ALLOWED_FUNCTIONS = new Set([
  'sin', 'cos', 'tan',
  'asin', 'acos', 'atan',
  'log', 'ln', 'sqrt', 'cbrt', 'abs', 'factorial'
]);

const ALLOWED_CONSTANTS = new Set(['pi', 'e', 'ans']);

const MAX_EXPRESSION_LENGTH = 500;

/**
 * Normalizes display symbols into Math.js-compatible syntax.
 */
export function normalizeExpression(expr) {
  return expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/π/g, 'pi')
    .replace(/√\(/g, 'sqrt(')
    .replace(/∛\(/g, 'cbrt(');
}

/**
 * Checks for balanced parentheses and rejects assignments or disallowed characters.
 */
function validateExpressionSyntax(normalized) {
  if (!normalized || !normalized.trim()) {
    throw new Error('Empty expression');
  }
  if (normalized.length > MAX_EXPRESSION_LENGTH) {
    throw new Error('Expression is too long');
  }
  if (/[=;]/.test(normalized)) {
    throw new Error('Assignments and statements are not allowed');
  }
  if (/[^0-9a-zA-Z+\-*/^().!%\s,]/.test(normalized)) {
    throw new Error('Unsupported characters in expression');
  }

  // Check balanced parentheses
  let depth = 0;
  for (const ch of normalized) {
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    if (depth < 0) {
      throw new Error('Unmatched parentheses');
    }
  }
  if (depth !== 0) {
    throw new Error('Unmatched parentheses');
  }

  // Check invalid decimal numbers like 1.2.3
  if (/\d*\.\d*\./.test(normalized)) {
    throw new Error('Invalid decimal number');
  }
}

/**
 * Validates that all identifiers in the parsed AST are allowed functions or constants.
 */
function validateAstIdentifiers(node) {
  node.traverse((child, path, parent) => {
    if (child.isSymbolNode) {
      const name = child.name;
      const isFunctionCall = parent && parent.isFunctionNode && path === 'fn';
      if (isFunctionCall) {
        if (!ALLOWED_FUNCTIONS.has(name)) {
          throw new Error(`Unsupported function: ${name}`);
        }
      } else if (!ALLOWED_CONSTANTS.has(name)) {
        throw new Error(`Unsupported symbol: ${name}`);
      }
    }
  });
}

/**
 * Formats a numeric result cleanly, avoiding floating-point artifacts.
 */
export function formatResult(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    throw new Error('Result is undefined');
  }
  if (!Number.isFinite(value)) {
    throw new Error('Result is too large');
  }

  // Round very tiny floating-point noise near zero
  if (Math.abs(value) < 1e-12 && value !== 0) {
    // Keep genuine small numbers in scientific notation, but snap 1e-16 trig noise to 0
    if (Math.abs(value) < 1e-15) {
      return '0';
    }
  }

  return math.format(value, {
    precision: 12,
    lowerExp: -9,
    upperExp: 12
  });
}

/**
 * Evaluates a mathematical expression using Math.js with strict validation.
 * @param {string} rawExpression
 * @param {object} options
 * @param {'deg'|'rad'} options.angleMode
 * @param {number} options.ans
 * @returns {{ value: number, formatted: string }}
 */
export function evaluateExpression(rawExpression, { angleMode = 'deg', ans = 0 } = {}) {
  const normalized = normalizeExpression(rawExpression).trim();
  validateExpressionSyntax(normalized);

  // Convert percentage literals (e.g. 50% -> (50/100))
  const withPercent = normalized.replace(/(\d+(?:\.\d+)?|\))%/g, '($1/100)');

  let ast;
  try {
    ast = math.parse(withPercent);
  } catch {
    throw new Error('Invalid mathematical expression');
  }

  validateAstIdentifiers(ast);

  const toRad = (x) => (angleMode === 'deg' ? (x * Math.PI) / 180 : x);
  const fromRad = (x) => (angleMode === 'deg' ? (x * 180) / Math.PI : x);

  const scope = {
    pi: Math.PI,
    e: Math.E,
    ans: typeof ans === 'number' && Number.isFinite(ans) ? ans : 0,

    sin: (x) => {
      const res = Math.sin(toRad(x));
      return Math.abs(res) < 1e-15 ? 0 : res;
    },
    cos: (x) => {
      const res = Math.cos(toRad(x));
      return Math.abs(res) < 1e-15 ? 0 : res;
    },
    tan: (x) => {
      const rad = toRad(x);
      if (Math.abs(Math.cos(rad)) < 1e-15) {
        throw new Error('Undefined trigonometric result');
      }
      const res = Math.tan(rad);
      return Math.abs(res) < 1e-15 ? 0 : res;
    },
    asin: (x) => {
      if (x < -1 || x > 1) {
        throw new Error('Undefined trigonometric result');
      }
      return fromRad(Math.asin(x));
    },
    acos: (x) => {
      if (x < -1 || x > 1) {
        throw new Error('Undefined trigonometric result');
      }
      return fromRad(Math.acos(x));
    },
    atan: (x) => fromRad(Math.atan(x)),

    log: (x) => {
      if (x <= 0) throw new Error('Logarithm requires a positive number');
      return Math.log10(x);
    },
    ln: (x) => {
      if (x <= 0) throw new Error('Logarithm requires a positive number');
      return Math.log(x);
    },
    sqrt: (x) => {
      if (x < 0) throw new Error('Square root of a negative number is undefined');
      return Math.sqrt(x);
    },
    cbrt: (x) => Math.cbrt(x),
    abs: (x) => Math.abs(x),
    factorial: (x) => {
      if (typeof x !== 'number' || x < 0 || !Number.isInteger(x)) {
        throw new Error('Factorial requires a non-negative integer');
      }
      if (x > 170) {
        throw new Error('Result is too large');
      }
      return math.factorial(x);
    }
  };

  let result;
  try {
    result = ast.evaluate(scope);
  } catch (err) {
    if (err instanceof Error && err.message) {
      if (err.message.includes('Value must be non-negative') || err.message.includes('Value must be an integer')) {
        throw new Error('Factorial requires a non-negative integer');
      }
      throw err;
    }
    throw new Error('Invalid mathematical expression');
  }

  if (typeof result === 'object' && result !== null && 're' in result) {
    throw new Error('Complex results are not supported');
  }

  if (typeof result !== 'number') {
    throw new Error('Invalid mathematical expression');
  }

  if (result === Infinity || result === -Infinity) {
    // Distinguish division by zero when possible
    if (/\/\s*0(?:\.0+)?(?![0-9.])/.test(withPercent)) {
      throw new Error('Cannot divide by zero');
    }
    throw new Error('Result is too large');
  }

  if (Number.isNaN(result)) {
    throw new Error('Result is undefined');
  }

  return {
    value: result,
    formatted: formatResult(result)
  };
}
