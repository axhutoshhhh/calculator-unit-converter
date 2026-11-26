import { formatResult } from './calculator.js';

export const CONVERSION_CATEGORIES = {
  length: {
    label: 'Length',
    baseUnit: 'm',
    units: {
      mm: { label: 'Millimeter (mm)', factor: 0.001 },
      cm: { label: 'Centimeter (cm)', factor: 0.01 },
      m: { label: 'Meter (m)', factor: 1 },
      km: { label: 'Kilometer (km)', factor: 1000 },
      inch: { label: 'Inch (in)', factor: 0.0254 },
      foot: { label: 'Foot (ft)', factor: 0.3048 },
      yard: { label: 'Yard (yd)', factor: 0.9144 },
      mile: { label: 'Mile (mi)', factor: 1609.344 }
    }
  },
  mass: {
    label: 'Mass',
    baseUnit: 'kg',
    units: {
      mg: { label: 'Milligram (mg)', factor: 1e-6 },
      g: { label: 'Gram (g)', factor: 0.001 },
      kg: { label: 'Kilogram (kg)', factor: 1 },
      tonne: { label: 'Metric Tonne (t)', factor: 1000 },
      ounce: { label: 'Ounce (oz)', factor: 0.028349523125 },
      pound: { label: 'Pound (lb)', factor: 0.45359237 }
    }
  },
  temperature: {
    label: 'Temperature',
    isTemperature: true,
    units: {
      Celsius: { label: 'Celsius (°C)' },
      Fahrenheit: { label: 'Fahrenheit (°F)' },
      Kelvin: { label: 'Kelvin (K)' }
    }
  },
  area: {
    label: 'Area',
    baseUnit: 'm²',
    units: {
      'cm²': { label: 'Square Centimeter (cm²)', factor: 0.0001 },
      'm²': { label: 'Square Meter (m²)', factor: 1 },
      'km²': { label: 'Square Kilometer (km²)', factor: 1e6 },
      'ft²': { label: 'Square Foot (ft²)', factor: 0.09290304 },
      acre: { label: 'Acre (ac)', factor: 4046.8564224 },
      hectare: { label: 'Hectare (ha)', factor: 10000 }
    }
  },
  volume: {
    label: 'Volume',
    baseUnit: 'L',
    units: {
      mL: { label: 'Milliliter (mL)', factor: 0.001 },
      L: { label: 'Liter (L)', factor: 1 },
      'm³': { label: 'Cubic Meter (m³)', factor: 1000 },
      'US gallon': { label: 'US Gallon (gal)', factor: 3.785411784 }
    }
  },
  speed: {
    label: 'Speed',
    baseUnit: 'm/s',
    units: {
      'm/s': { label: 'Meters per second (m/s)', factor: 1 },
      'km/h': { label: 'Kilometers per hour (km/h)', factor: 1 / 3.6 },
      mph: { label: 'Miles per hour (mph)', factor: 0.44704 },
      knot: { label: 'Knot (kn)', factor: 1852 / 3600 }
    }
  },
  time: {
    label: 'Time',
    baseUnit: 'second',
    units: {
      millisecond: { label: 'Millisecond (ms)', factor: 0.001 },
      second: { label: 'Second (s)', factor: 1 },
      minute: { label: 'Minute (min)', factor: 60 },
      hour: { label: 'Hour (h)', factor: 3600 },
      day: { label: 'Day (d)', factor: 86400 },
      week: { label: 'Week (wk)', factor: 604800 }
    }
  },
  storage: {
    label: 'Digital Storage',
    baseUnit: 'B',
    units: {
      B: { label: 'Byte (B)', factor: 1, system: 'base' },
      KB: { label: 'Kilobyte (KB · 10³)', factor: 1e3, system: 'decimal' },
      MB: { label: 'Megabyte (MB · 10⁶)', factor: 1e6, system: 'decimal' },
      GB: { label: 'Gigabyte (GB · 10⁹)', factor: 1e9, system: 'decimal' },
      TB: { label: 'Terabyte (TB · 10¹²)', factor: 1e12, system: 'decimal' },
      KiB: { label: 'Kibibyte (KiB · 2¹⁰)', factor: 1024, system: 'binary' },
      MiB: { label: 'Mebibyte (MiB · 2²⁰)', factor: 1024 ** 2, system: 'binary' },
      GiB: { label: 'Gibibyte (GiB · 2³⁰)', factor: 1024 ** 3, system: 'binary' },
      TiB: { label: 'Tebibyte (TiB · 2⁴⁰)', factor: 1024 ** 4, system: 'binary' }
    }
  }
};

function convertTemperature(value, fromUnit, toUnit) {
  let kelvin;
  if (fromUnit === 'Celsius') kelvin = value + 273.15;
  else if (fromUnit === 'Fahrenheit') kelvin = (value - 32) * (5 / 9) + 273.15;
  else if (fromUnit === 'Kelvin') kelvin = value;
  else throw new Error('Unsupported temperature unit');

  if (kelvin < -1e-12) {
    throw new Error('Temperature cannot be below absolute zero (0 K / -273.15 °C)');
  }
  if (kelvin < 0) kelvin = 0;

  if (toUnit === 'Celsius') return kelvin - 273.15;
  if (toUnit === 'Fahrenheit') return (kelvin - 273.15) * (9 / 5) + 32;
  if (toUnit === 'Kelvin') return kelvin;
  throw new Error('Unsupported temperature unit');
}

function getTemperatureFormula(fromUnit, toUnit) {
  if (fromUnit === toUnit) return `1 ${fromUnit} = 1 ${toUnit}`;
  const formulas = {
    'Celsius->Fahrenheit': '°F = (°C × 9/5) + 32',
    'Fahrenheit->Celsius': '°C = (°F − 32) × 5/9',
    'Celsius->Kelvin': 'K = °C + 273.15',
    'Kelvin->Celsius': '°C = K − 273.15',
    'Fahrenheit->Kelvin': 'K = (°F − 32) × 5/9 + 273.15',
    'Kelvin->Fahrenheit': '°F = (K − 273.15) × 9/5 + 32'
  };
  return formulas[`${fromUnit}->${toUnit}`] || '';
}

/**
 * Converts a numeric value between two units in a category.
 * @returns {{ value: number, formatted: string, formula: string }}
 */
export function convertUnit(categoryKey, rawValue, fromUnit, toUnit) {
  const category = CONVERSION_CATEGORIES[categoryKey];
  if (!category) {
    throw new Error('Unknown conversion category');
  }

  if (rawValue === '' || rawValue === null || rawValue === undefined) {
    return { value: 0, formatted: '0', formula: getFormulaText(categoryKey, fromUnit, toUnit) };
  }

  const num = Number(rawValue);
  if (!Number.isFinite(num)) {
    throw new Error('Please enter a valid number');
  }

  let result;
  if (category.isTemperature) {
    result = convertTemperature(num, fromUnit, toUnit);
  } else {
    const fromDef = category.units[fromUnit];
    const toDef = category.units[toUnit];
    if (!fromDef || !toDef) {
      throw new Error('Unsupported unit');
    }
    const baseValue = num * fromDef.factor;
    result = baseValue / toDef.factor;
  }

  return {
    value: result,
    formatted: formatResult(result),
    formula: getFormulaText(categoryKey, fromUnit, toUnit)
  };
}

export function getFormulaText(categoryKey, fromUnit, toUnit) {
  const category = CONVERSION_CATEGORIES[categoryKey];
  if (!category) return '';
  if (category.isTemperature) {
    return getTemperatureFormula(fromUnit, toUnit);
  }
  const fromDef = category.units[fromUnit];
  const toDef = category.units[toUnit];
  if (!fromDef || !toDef) return '';
  if (fromUnit === toUnit) return `1 ${fromUnit} = 1 ${toUnit}`;

  const ratio = fromDef.factor / toDef.factor;
  return `1 ${fromUnit} = ${formatResult(ratio)} ${toUnit}`;
}
