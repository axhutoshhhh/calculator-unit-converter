# CalcUnit

A responsive desktop calculator with scientific functions and unit conversion, built using HTML5, CSS3, Vanilla JavaScript, Math.js, Vite, and Electron.

- **Live Web Demo:** https://axhutoshhhh.github.io/calculator-unit-converter/
- **macOS (Apple Silicon) Download:** [CalcUnit-1.0.0-mac-arm64.dmg](https://github.com/axhutoshhhh/calculator-unit-converter/releases/download/v1.0.0/CalcUnit-1.0.0-mac-arm64.dmg)
- **Windows (x64) Download:** [CalcUnit-1.0.0-win-x64.exe](https://github.com/axhutoshhhh/calculator-unit-converter/releases/download/v1.0.0/CalcUnit-1.0.0-win-x64.exe)
- **All Releases:** https://github.com/axhutoshhhh/calculator-unit-converter/releases/tag/v1.0.0

## Screenshots

| Standard (Dark) | Scientific (Dark) | Converter (Dark) |
| :---: | :---: | :---: |
| ![Standard Dark](docs/screenshots/standard-dark.png) | ![Scientific Dark](docs/screenshots/scientific-dark.png) | ![Converter Dark](docs/screenshots/converter-dark.png) |

| Standard (Light) | History Panel | Mobile Layout |
| :---: | :---: | :---: |
| ![Standard Light](docs/screenshots/standard-light.png) | ![History](docs/screenshots/history.png) | ![Mobile](docs/screenshots/mobile.png) |

## Features

- **Standard Calculator:** Addition, subtraction, multiplication, division, decimals, negative numbers, percentages, parentheses, operator precedence, `Ans`, clear/backspace, copy result, and physical keyboard input.
- **Scientific Calculator:** `sin`, `cos`, `tan`, inverse trig (`sin⁻¹`, `cos⁻¹`, `atan⁻¹`), `DEG`/`RAD` mode, `log`, `ln`, `√`, `∛`, `x²`, `x³`, `xʸ`, `n!`, `|x|`, `π`, `e`, and scientific notation.
- **Unit Converter:** Instant conversion with swap button, formula reference, and copy result across 8 categories:
  - **Length:** mm, cm, m, km, inch, foot, yard, mile
  - **Mass:** mg, g, kg, tonne, ounce, pound
  - **Temperature:** Celsius, Fahrenheit, Kelvin (with absolute-zero validation)
  - **Area:** cm², m², km², ft², acre, hectare
  - **Volume:** mL, L, m³, US gallon
  - **Speed:** m/s, km/h, mph, knot
  - **Time:** millisecond, second, minute, hour, day, week
  - **Digital Storage:** B, KB, MB, GB, TB (SI decimal) and KiB, MiB, GiB, TiB (IEC binary)
- **Themes & History:** Dark, Light, and System themes with `localStorage` persistence; collapsible calculation history with click-to-reuse and clear.
- **Offline Desktop App:** Runs standalone via Electron with `contextIsolation: true` and `nodeIntegration: false`.

## Technology Stack

- HTML5, CSS3, Vanilla JavaScript
- [Math.js](https://mathjs.org/) for expression parsing and evaluation
- [Vite](https://vitejs.dev/) for bundling
- [Electron](https://www.electronjs.org/) for desktop integration
- [Vitest](https://vitest.dev/) for automated testing

## Local Setup & Commands

```bash
# Install dependencies
npm install

# Run in browser (Vite dev server)
npm run dev

# Build production web bundle
npm run build

# Launch Electron desktop app
npm run electron
```

## Testing

```bash
npm test
```

- **Arithmetic:** 15 passed
- **Scientific calculations:** 15 passed
- **Unit conversions:** 20 passed
- **Validation and security:** 15 passed
- **Total:** **65 passed, 0 failed**

See [docs/test-cases.md](docs/test-cases.md) for the complete test matrix and conversion factor references.

## Known Limitations

- Desktop installers (`CalcUnit-1.0.0-mac-arm64.dmg` and `CalcUnit-1.0.0-win-x64.exe`) are unsigned and may trigger macOS Gatekeeper or Windows SmartScreen warnings on first launch.

## License

[MIT](LICENSE)
