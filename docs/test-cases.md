# CalcUnit — Automated Test Cases & Verification

## How to Reproduce

Run the full automated test suite (65 tests total: 50 core mathematical cases + 15 validation & security tests):

```bash
npm test
```

## Percentage Behavior

In CalcUnit, `%` is normalized to `(/100)` on the preceding number or parenthesized group (e.g., `250 × 20%` evaluates as `250 * (20 / 100) = 50`, and `50%` evaluates as `0.5`).

---

## Core Mathematical Verification (50 Cases)

### Arithmetic (15 Cases)

| Test ID | Category | Input | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A01 | Addition | `125 + 375` | `500` | `500` | Pass |
| A02 | Subtraction | `1000 - 437` | `563` | `563` | Pass |
| A03 | Multiplication | `24 × 15` | `360` | `360` | Pass |
| A04 | Division | `144 ÷ 12` | `12` | `12` | Pass |
| A05 | Negative numbers | `-45 + 12 × -3` | `-81` | `-81` | Pass |
| A06 | Decimal numbers | `3.25 × 4.5` | `14.625` | `14.625` | Pass |
| A07 | Floating-point precision | `0.1 + 0.2` | `0.3` | `0.3` | Pass |
| A08 | Operator precedence | `2 + 3 × 4 - 8 ÷ 2` | `10` | `10` | Pass |
| A09 | Parentheses | `(2 + 3) × (4 - 1)` | `15` | `15` | Pass |
| A10 | Nested parentheses | `((2 + 3) × (4 + 6)) ÷ 5` | `10` | `10` | Pass |
| A11 | Percentages | `250 × 20%` | `50` | `50` | Pass |
| A12 | Previous answer (`ans = 21`) | `ans × 2 + 5` | `47` | `47` | Pass |
| A13 | Large numbers | `1000000 × 2500000` | `2.5e12` | `2.5e12` | Pass |
| A14 | Small numbers | `0.0005 × 0.002` | `1e-6` | `1e-6` | Pass |
| A15 | Combined expression | `12 + 3 × (4 - 1) + 50%` | `21.5` | `21.5` | Pass |

### Scientific Calculations (15 Cases)

| Test ID | Category | Input | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S01 | Sine (DEG) | `sin(30)` | `0.5` | `0.5` | Pass |
| S02 | Cosine (DEG) | `cos(60)` | `0.5` | `0.5` | Pass |
| S03 | Tangent (DEG) | `tan(45)` | `1` | `1` | Pass |
| S04 | Inverse sine (DEG) | `asin(0.5)` | `30` | `30` | Pass |
| S05 | Inverse cosine (DEG) | `acos(0.5)` | `60` | `60` | Pass |
| S06 | Inverse tangent (DEG) | `atan(1)` | `45` | `45` | Pass |
| S07 | Radian calculation (RAD) | `sin(pi / 6)` | `0.5` | `0.5` | Pass |
| S08 | Common logarithm | `log(1000)` | `3` | `3` | Pass |
| S09 | Natural logarithm | `ln(e)` | `1` | `1` | Pass |
| S10 | Square root | `sqrt(144)` | `12` | `12` | Pass |
| S11 | Cube root | `cbrt(27)` | `3` | `3` | Pass |
| S12 | Factorial | `5!` | `120` | `120` | Pass |
| S13 | Powers | `2^10` | `1024` | `1024` | Pass |
| S14 | Absolute value | `abs(-42.5)` | `42.5` | `42.5` | Pass |
| S15 | Mathematical constants | `2 × π` | `6.28318530718` | `6.28318530718` | Pass |

### Unit Conversions (20 Cases)

| Test ID | Category | Input | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| U01 | Length (forward) | `1 m → cm` | `100` | `100` | Pass |
| U02 | Length (reverse) | `5280 foot → mile` | `1` | `1` | Pass |
| U03 | Length (imperial-metric) | `10 inch → mm` | `254` | `254` | Pass |
| U04 | Mass (forward) | `2.5 kg → g` | `2500` | `2500` | Pass |
| U05 | Mass (reverse) | `16 ounce → pound` | `1` | `1` | Pass |
| U06 | Temperature (°C → °F) | `100 °C → °F` | `212` | `212` | Pass |
| U07 | Temperature (°F → °C) | `32 °F → °C` | `0` | `0` | Pass |
| U08 | Temperature (°C → K) | `0 °C → K` | `273.15` | `273.15` | Pass |
| U09 | Temperature (K → °F) | `273.15 K → °F` | `32` | `32` | Pass |
| U10 | Area (forward) | `1 hectare → m²` | `10000` | `10000` | Pass |
| U11 | Area (reverse) | `1 km² → hectare` | `100` | `100` | Pass |
| U12 | Volume (forward) | `1 m³ → L` | `1000` | `1000` | Pass |
| U13 | Volume (reverse) | `1 US gallon → mL` | `3785.411784` | `3785.411784` | Pass |
| U14 | Speed (forward) | `10 m/s → km/h` | `36` | `36` | Pass |
| U15 | Speed (reverse) | `100 mph → km/h` | `160.9344` | `160.9344` | Pass |
| U16 | Time (forward) | `2 hour → second` | `7200` | `7200` | Pass |
| U17 | Time (reverse) | `14 day → week` | `2` | `2` | Pass |
| U18 | Digital storage (decimal) | `1 GB → MB` | `1000` | `1000` | Pass |
| U19 | Digital storage (binary) | `1 GiB → MiB` | `1024` | `1024` | Pass |
| U20 | Digital storage (SI vs IEC) | `1 TB → GiB` | `931.322575` | `931.322575` | Pass |

---

## Additional Validation & Security Tests (15 Cases)

Implemented in `tests/validation.test.js` (excluded from the 50-case count):

- `V01`: Division by zero (`10 / 0`) → rejects with `"Cannot divide by zero"`
- `V02`: Malformed expressions (`5 + * 3`, `()`) → rejected
- `V03`: Unmatched parentheses (`(2 + 3`, `2 + 3)`) → rejects with `"Unmatched parentheses"`
- `V04`: Multiple decimal points (`1.2.3 + 4`) → rejects with `"Invalid decimal number"`
- `V05`: Square root of negative number (`sqrt(-9)`) → rejects with `"Square root of a negative number is undefined"`
- `V06`: Logarithms of zero and negative numbers (`log(0)`, `ln(-5)`) → rejects with `"Logarithm requires a positive number"`
- `V07`: Negative and fractional factorials (`(-3)!`, `2.5!`) → rejects with `"Factorial requires a non-negative integer"`
- `V08`: Excessively large factorial (`171!`) → rejects with `"Result is too large"`
- `V09`: Undefined trigonometric results (`tan(90)` DEG, `asin(2)`, `acos(-1.5)`) → rejects with `"Undefined trigonometric result"`
- `V10`: Temperatures below absolute zero (`-274 °C`, `-460 °F`, `-1 K`) → rejects with absolute zero error
- `V11`: Unsupported functions (`import("fs")`, `evaluate(1+1)`) → rejected
- `V12`: Assignment expressions (`x = 5`) → rejects with `"Assignments and statements are not allowed"`
- `V13`: Non-mathematical input (`hello world`, `alert(1)`) → rejected
- `V14`: `NaN`, `Infinity`, and overflow (`10^400`, `'NaN'` unit input) → rejected
- `V15`: Excessively long expressions (`> 500` chars) → rejects with `"Expression is too long"`

## Conversion Factor References

- **Length, Mass, Area, Volume, Speed, Time:** NIST Special Publication 811 (*Guide for the Use of the International System of Units (SI)*) — exact international yard/pound definitions (`1 in = 25.4 mm`, `1 lb = 0.45359237 kg`, `1 US gal = 3.785411784 L`).
- **Digital Storage:** IEC 80000-13 binary prefixes (`KiB = 2¹⁰ B`, `MiB = 2²⁰ B`, `GiB = 2³⁰ B`, `TiB = 2⁴⁰ B`) vs. SI decimal prefixes (`KB = 10³ B`, `MB = 10⁶ B`, `GB = 10⁹ B`, `TB = 10¹² B`).
