import { describe, it, expect } from 'vitest';
import { evaluateExpression } from '../src/engine/calculator.js';
import { convertUnit } from '../src/engine/converter.js';

describe('Additional Validation & Security Tests', () => {
  it('V01: Rejects division by zero', () => {
    expect(() => evaluateExpression('10 / 0')).toThrow('Cannot divide by zero');
  });

  it('V02: Rejects malformed expressions', () => {
    expect(() => evaluateExpression('5 + * 3')).toThrow();
    expect(() => evaluateExpression('()')).toThrow();
  });

  it('V03: Rejects unmatched parentheses', () => {
    expect(() => evaluateExpression('(2 + 3')).toThrow('Unmatched parentheses');
    expect(() => evaluateExpression('2 + 3)')).toThrow('Unmatched parentheses');
  });

  it('V04: Rejects multiple decimal points', () => {
    expect(() => evaluateExpression('1.2.3 + 4')).toThrow('Invalid decimal number');
  });

  it('V05: Rejects square roots of negative numbers', () => {
    expect(() => evaluateExpression('sqrt(-9)')).toThrow('Square root of a negative number is undefined');
  });

  it('V06: Rejects logarithms of zero and negative numbers', () => {
    expect(() => evaluateExpression('log(0)')).toThrow('Logarithm requires a positive number');
    expect(() => evaluateExpression('ln(-5)')).toThrow('Logarithm requires a positive number');
  });

  it('V07: Rejects negative and fractional factorials', () => {
    expect(() => evaluateExpression('(-3)!')).toThrow('Factorial requires a non-negative integer');
    expect(() => evaluateExpression('2.5!')).toThrow('Factorial requires a non-negative integer');
  });

  it('V08: Rejects excessively large factorials', () => {
    expect(() => evaluateExpression('171!')).toThrow('Result is too large');
  });

  it('V09: Rejects undefined trigonometric results', () => {
    expect(() => evaluateExpression('tan(90)', { angleMode: 'deg' })).toThrow('Undefined trigonometric result');
    expect(() => evaluateExpression('asin(2)', { angleMode: 'deg' })).toThrow('Undefined trigonometric result');
    expect(() => evaluateExpression('acos(-1.5)', { angleMode: 'deg' })).toThrow('Undefined trigonometric result');
  });

  it('V10: Rejects temperatures below absolute zero', () => {
    expect(() => convertUnit('temperature', -274, 'Celsius', 'Kelvin')).toThrow('absolute zero');
    expect(() => convertUnit('temperature', -460, 'Fahrenheit', 'Celsius')).toThrow('absolute zero');
    expect(() => convertUnit('temperature', -1, 'Kelvin', 'Celsius')).toThrow('absolute zero');
  });

  it('V11: Rejects unsupported functions', () => {
    expect(() => evaluateExpression('import("fs")')).toThrow();
    expect(() => evaluateExpression('evaluate(1+1)')).toThrow('Unsupported function');
  });

  it('V12: Rejects assignment expressions', () => {
    expect(() => evaluateExpression('x = 5')).toThrow('Assignments and statements are not allowed');
  });

  it('V13: Rejects non-mathematical input', () => {
    expect(() => evaluateExpression('hello world')).toThrow();
    expect(() => evaluateExpression('alert(1)')).toThrow('Unsupported function');
  });

  it('V14: Rejects NaN, Infinity, and overflow', () => {
    expect(() => evaluateExpression('10^400')).toThrow('Result is too large');
    expect(() => convertUnit('length', 'NaN', 'm', 'cm')).toThrow('valid number');
  });

  it('V15: Rejects excessively long expressions', () => {
    const longExpr = '1+'.repeat(300) + '1';
    expect(() => evaluateExpression(longExpr)).toThrow('Expression is too long');
  });
});
