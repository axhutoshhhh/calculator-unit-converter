# CalcUnit

A desktop calculator and unit converter built with HTML, CSS, JavaScript, Math.js, Vite, and Electron.

- **Live Demo:** https://axhutoshhhh.github.io/calculator-unit-converter/
- **Downloads (v1.0.0):**
  - [macOS Apple Silicon (DMG)](https://github.com/axhutoshhhh/calculator-unit-converter/releases/download/v1.0.0/CalcUnit-1.0.0-mac-arm64.dmg)
  - [Windows x64 (EXE)](https://github.com/axhutoshhhh/calculator-unit-converter/releases/download/v1.0.0/CalcUnit-1.0.0-win-x64.exe)
  - [All Release Assets](https://github.com/axhutoshhhh/calculator-unit-converter/releases/tag/v1.0.0)

## Screenshots

| Standard | Scientific | Unit Converter |
| :---: | :---: | :---: |
| ![Standard](docs/screenshots/standard-dark.png) | ![Scientific](docs/screenshots/scientific-dark.png) | ![Converter](docs/screenshots/converter-dark.png) |

## What It Does

- **Standard & Scientific Modes:** Basic arithmetic, parentheses, percentages, `Ans`, trig/inverse trig (`DEG`/`RAD`), logarithms, roots, powers, factorials, and constants (`π`, `e`).
- **Unit Converter:** Instant conversion with unit swapping across Length, Mass, Temperature, Area, Volume, Speed, Time, and Digital Storage (decimal `KB–TB` and binary `KiB–TiB`).
- **Extras:** Light, dark, and system themes, local calculation history, keyboard shortcuts, and offline desktop support.

## Setup & Running Locally

```bash
npm install
npm run dev       # Browser (Vite)
npm run electron  # Desktop (Electron)
```

## Testing

```bash
npm test
```

- **Core math & conversions:** 50 passed (15 arithmetic, 15 scientific, 20 unit conversions)
- **Validation & error handling:** 15 passed
- **Total:** 65 passed, 0 failed

Full test cases and conversion references are in [docs/test-cases.md](docs/test-cases.md).

## Known Limitations

- The macOS and Windows installers are unsigned and may trigger OS security warnings (Gatekeeper / SmartScreen) on first launch.
- Native installation of the `.dmg` and `.exe` packages has not been manually tested on target machines; both were built via GitHub Actions.

## License

[MIT](LICENSE)
