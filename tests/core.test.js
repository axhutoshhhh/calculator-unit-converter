import { describe, it, expect } from 'vitest';
import { evaluateExpression } from '../src/engine/calculator.js';
import { convertUnit } from '../src/engine/converter.js';

describe('Core Mathematical Verification (50 cases)', () => {
  describe('Arithmetic (15 cases)', () => {
    it('A01: Addition', () => {
      expect(evaluateExpression('125 + 375').value).toBe(500);
    });

    it('A02: Subtraction', () => {
      expect(evaluateExpression('1000 - 437').value).toBe(563);
    });

    it('A03: Multiplication', () => {
      expect(evaluateExpression('24 × 15').value).toBe(360);
    });

    it('A04: Division', () => {
      expect(evaluateExpression('144 ÷ 12').value).toBe(12);
    });

    it('A05: Negative numbers', () => {
      expect(evaluateExpression('-45 + 12 × -3').value).toBe(-81);
    });

    it('A06: Decimal numbers', () => {
      expect(evaluateExpression('3.25 × 4.5').value).toBeCloseTo(14.625, 10);
    });

    it('A07: Floating-point precision (0.1 + 0.2)', () => {
      const res = evaluateExpression('0.1 + 0.2');
      expect(res.formatted).toBe('0.3');
    });

    it('A08: Operator precedence', () => {
      expect(evaluateExpression('2 + 3 × 4 - 8 ÷ 2').value).toBe(10);
    });

    it('A09: Parentheses', () => {
      expect(evaluateExpression('(2 + 3) × (4 - 1)').value).toBe(15);
    });

    it('A10: Nested parentheses', () => {
      expect(evaluateExpression('((2 + 3) × (4 + 6)) ÷ 5').value).toBe(10);
    });

    it('A11: Percentages', () => {
      expect(evaluateExpression('250 × 20%').value).toBe(50);
    });

    it('A12: Previous answer (ans)', () => {
      expect(evaluateExpression('ans × 2 + 5', { ans: 21 }).value).toBe(47);
    });

    it('A13: Large numbers', () => {
      expect(evaluateExpression('1000000 × 2500000').value).toBe(2.5e12);
    });

    it('A14: Small numbers', () => {
      expect(evaluateExpression('0.0005 × 0.002').value).toBeCloseTo(1e-6, 12);
    });

    it('A15: Combined mathematical expression', () => {
      expect(evaluateExpression('12 + 3 × (4 - 1) + 50%').value).toBeCloseTo(21.5, 10);
    });
  });

  describe('Scientific Calculations (15 cases)', () => {
    it('S01: Sine in degrees (sin(30))', () => {
      expect(evaluateExpression('sin(30)', { angleMode: 'deg' }).value).toBeCloseTo(0.5, 10);
    });

    it('S02: Cosine in degrees (cos(60))', () => {
      expect(evaluateExpression('cos(60)', { angleMode: 'deg' }).value).toBeCloseTo(0.5, 10);
    });

    it('S03: Tangent in degrees (tan(45))', () => {
      expect(evaluateExpression('tan(45)', { angleMode: 'deg' }).value).toBeCloseTo(1, 10);
    });

    it('S04: Inverse sine in degrees (asin(0.5))', () => {
      expect(evaluateExpression('asin(0.5)', { angleMode: 'deg' }).value).toBeCloseTo(30, 10);
    });

    it('S05: Inverse cosine in degrees (acos(0.5))', () => {
      expect(evaluateExpression('acos(0.5)', { angleMode: 'deg' }).value).toBeCloseTo(60, 10);
    });

    it('S06: Inverse tangent in degrees (atan(1))', () => {
      expect(evaluateExpression('atan(1)', { angleMode: 'deg' }).value).toBeCloseTo(45, 10);
    });

    it('S07: Radian calculation (sin(pi / 6))', () => {
      expect(evaluateExpression('sin(pi / 6)', { angleMode: 'rad' }).value).toBeCloseTo(0.5, 10);
    });

    it('S08: Common logarithm (log(1000))', () => {
      expect(evaluateExpression('log(1000)').value).toBeCloseTo(3, 10);
    });

    it('S09: Natural logarithm (ln(e))', () => {
      expect(evaluateExpression('ln(e)').value).toBeCloseTo(1, 10);
    });

    it('S10: Square root (sqrt(144))', () => {
      expect(evaluateExpression('sqrt(144)').value).toBe(12);
    });

    it('S11: Cube root (cbrt(27))', () => {
      expect(evaluateExpression('cbrt(27)').value).toBe(3);
    });

    it('S12: Factorial (5!)', () => {
      expect(evaluateExpression('5!').value).toBe(120);
    });

    it('S13: Powers (2^10)', () => {
      expect(evaluateExpression('2^10').value).toBe(1024);
    });

    it('S14: Absolute value (abs(-42.5))', () => {
      expect(evaluateExpression('abs(-42.5)').value).toBe(42.5);
    });

    it('S15: Mathematical constants (2 * pi)', () => {
      expect(evaluateExpression('2 × π').value).toBeCloseTo(6.28318530718, 10);
    });
  });

  describe('Unit Conversions (20 cases)', () => {
    it('U01: Length forward (1 m -> cm)', () => {
      expect(convertUnit('length', 1, 'm', 'cm').value).toBeCloseTo(100, 10);
    });

    it('U02: Length reverse (5280 foot -> mile)', () => {
      expect(convertUnit('length', 5280, 'foot', 'mile').value).toBeCloseTo(1, 10);
    });

    it('U03: Length imperial-metric (10 inch -> mm)', () => {
      expect(convertUnit('length', 10, 'inch', 'mm').value).toBeCloseTo(254, 10);
    });

    it('U04: Mass forward (2.5 kg -> g)', () => {
      expect(convertUnit('mass', 2.5, 'kg', 'g').value).toBeCloseTo(2500, 10);
    });

    it('U05: Mass reverse (16 ounce -> pound)', () => {
      expect(convertUnit('mass', 16, 'ounce', 'pound').value).toBeCloseTo(1, 10);
    });

    it('U06: Temperature Celsius -> Fahrenheit (100 °C -> °F)', () => {
      expect(convertUnit('temperature', 100, 'Celsius', 'Fahrenheit').value).toBeCloseTo(212, 10);
    });

    it('U07: Temperature Fahrenheit -> Celsius (32 °F -> °C)', () => {
      expect(convertUnit('temperature', 32, 'Fahrenheit', 'Celsius').value).toBeCloseTo(0, 10);
    });

    it('U08: Temperature Celsius -> Kelvin (0 °C -> K)', () => {
      expect(convertUnit('temperature', 0, 'Celsius', 'Kelvin').value).toBeCloseTo(273.15, 10);
    });

    it('U09: Temperature Kelvin -> Fahrenheit (273.15 K -> °F)', () => {
      expect(convertUnit('temperature', 273.15, 'Kelvin', 'Fahrenheit').value).toBeCloseTo(32, 10);
    });

    it('U10: Area forward (1 hectare -> m²)', () => {
      expect(convertUnit('area', 1, 'hectare', 'm²').value).toBeCloseTo(10000, 10);
    });

    it('U11: Area reverse (1 km² -> hectare)', () => {
      expect(convertUnit('area', 1, 'km²', 'hectare').value).toBeCloseTo(100, 10);
    });

    it('U12: Volume forward (1 m³ -> L)', () => {
      expect(convertUnit('volume', 1, 'm³', 'L').value).toBeCloseTo(1000, 10);
    });

    it('U13: Volume reverse (1 US gallon -> mL)', () => {
      expect(convertUnit('volume', 1, 'US gallon', 'mL').value).toBeCloseTo(3785.411784, 6);
    });

    it('U14: Speed forward (10 m/s -> km/h)', () => {
      expect(convertUnit('speed', 10, 'm/s', 'km/h').value).toBeCloseTo(36, 10);
    });

    it('U15: Speed reverse (100 mph -> km/h)', () => {
      expect(convertUnit('speed', 100, 'mph', 'km/h').value).toBeCloseTo(160.9344, 6);
    });

    it('U16: Time forward (2 hour -> second)', () => {
      expect(convertUnit('time', 2, 'hour', 'second').value).toBeCloseTo(7200, 10);
    });

    it('U17: Time reverse (14 day -> week)', () => {
      expect(convertUnit('time', 14, 'day', 'week').value).toBeCloseTo(2, 10);
    });

    it('U18: Digital storage decimal (1 GB -> MB)', () => {
      expect(convertUnit('storage', 1, 'GB', 'MB').value).toBeCloseTo(1000, 10);
    });

    it('U19: Digital storage binary (1 GiB -> MiB)', () => {
      expect(convertUnit('storage', 1, 'GiB', 'MiB').value).toBeCloseTo(1024, 10);
    });

    it('U20: Digital storage decimal vs binary (1 TB -> GiB)', () => {
      expect(convertUnit('storage', 1, 'TB', 'GiB').value).toBeCloseTo(931.3225746154785, 6);
    });
  });
});
