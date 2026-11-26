import './styles.css';
import { evaluateExpression } from './engine/calculator.js';
import { CONVERSION_CATEGORIES, convertUnit } from './engine/converter.js';
import {
  loadHistory,
  saveHistory,
  clearHistoryStorage,
  loadTheme,
  saveTheme,
  resolveTheme
} from './utils/storage.js';
import { setupKeyboardHandlers } from './utils/keyboard.js';

const state = {
  mode: 'standard', // 'standard' | 'scientific' | 'converter'
  expression: '',
  result: '0',
  hasError: false,
  justEvaluated: false,
  lastAnswer: 0,
  angleMode: 'deg', // 'deg' | 'rad'
  theme: loadTheme(),
  history: loadHistory()
};

// DOM Elements
const modeTabs = document.querySelectorAll('.mode-tab');
const calculatorView = document.getElementById('calculator-view');
const converterView = document.getElementById('converter-view');
const scientificKeypad = document.getElementById('scientific-keypad');
const angleModeBtn = document.getElementById('angle-mode-btn');
const sciAngleBtn = document.getElementById('sci-angle-btn');

const expressionDisplay = document.getElementById('expression-display');
const resultDisplay = document.getElementById('result-display');
const copyCalcBtn = document.getElementById('copy-calc-btn');

const historyToggleBtn = document.getElementById('history-toggle-btn');
const historyPanel = document.getElementById('history-panel');
const historyList = document.getElementById('history-list');
const historyEmpty = document.getElementById('history-empty');
const clearHistoryBtn = document.getElementById('clear-history-btn');

const themeToggleBtn = document.getElementById('theme-toggle-btn');
const themeIndicator = document.getElementById('theme-indicator');

const aboutBtn = document.getElementById('about-btn');
const aboutDialog = document.getElementById('about-dialog');
const aboutCloseBtn = document.getElementById('about-close-btn');

// Converter DOM
const convCategory = document.getElementById('conv-category');
const convFromUnit = document.getElementById('conv-from-unit');
const convToUnit = document.getElementById('conv-to-unit');
const convFromValue = document.getElementById('conv-from-value');
const convToValue = document.getElementById('conv-to-value');
const convSwapBtn = document.getElementById('conv-swap-btn');
const copyConvBtn = document.getElementById('copy-conv-btn');
const convFormula = document.getElementById('conv-formula');
const convError = document.getElementById('conv-error');

// --- Theme Management ---
function applyTheme(theme) {
  const resolved = resolveTheme(theme);
  document.documentElement.setAttribute('data-theme', resolved);
  const label = theme.charAt(0).toUpperCase() + theme.slice(1);
  themeIndicator.textContent = label;
  themeToggleBtn.title = `Theme: ${label}`;
}

themeToggleBtn.addEventListener('click', () => {
  const order = ['dark', 'light', 'system'];
  const next = order[(order.indexOf(state.theme) + 1) % order.length];
  state.theme = next;
  saveTheme(next);
  applyTheme(next);
});

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  if (state.theme === 'system') {
    applyTheme('system');
  }
});

// --- Mode Switching ---
function setMode(mode) {
  state.mode = mode;
  modeTabs.forEach((tab) => {
    const active = tab.dataset.mode === mode;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  if (mode === 'converter') {
    calculatorView.classList.add('hidden');
    converterView.classList.remove('hidden');
  } else {
    converterView.classList.add('hidden');
    calculatorView.classList.remove('hidden');
    const isSci = mode === 'scientific';
    scientificKeypad.classList.toggle('hidden', !isSci);
    angleModeBtn.classList.toggle('hidden', !isSci);
  }
}

modeTabs.forEach((tab) => {
  tab.addEventListener('click', () => setMode(tab.dataset.mode));
});

// --- Calculator Logic ---
function renderCalculator() {
  expressionDisplay.textContent = state.expression;
  resultDisplay.textContent = state.result;
  resultDisplay.classList.toggle('is-error', state.hasError);
  expressionDisplay.scrollLeft = expressionDisplay.scrollWidth;
  resultDisplay.scrollLeft = resultDisplay.scrollWidth;
}

function appendToken(token) {
  if (state.hasError) {
    state.expression = '';
    state.hasError = false;
  }

  const isOperator = /^[+\-−×÷*/^%]$/.test(token);
  if (state.justEvaluated) {
    state.expression = isOperator ? String(state.result) : '';
    state.justEvaluated = false;
  }

  state.expression += token;
  renderCalculator();
}

function toggleNegate() {
  if (state.hasError) return;
  if (state.justEvaluated) {
    state.expression = String(state.result);
    state.justEvaluated = false;
  }
  if (!state.expression) {
    state.expression = '-';
    renderCalculator();
    return;
  }
  // Toggle sign on the trailing number if present
  const match = state.expression.match(/(-?\d+(?:\.\d+)?)$/);
  if (match) {
    const num = match[1];
    const start = state.expression.slice(0, -num.length);
    state.expression = num.startsWith('-')
      ? start + num.slice(1)
      : start + (start && !/[+\-−×÷*/^(]$/.test(start) ? '−' : '-') + num;
  } else {
    state.expression = `-(${state.expression})`;
  }
  renderCalculator();
}

function clearAll() {
  state.expression = '';
  state.result = '0';
  state.hasError = false;
  state.justEvaluated = false;
  renderCalculator();
}

function backspace() {
  if (state.hasError) {
    clearAll();
    return;
  }
  if (state.justEvaluated) {
    state.justEvaluated = false;
  }
  state.expression = state.expression.slice(0, -1);
  if (!state.expression) {
    state.result = '0';
  }
  renderCalculator();
}

function evaluateCurrent() {
  if (!state.expression.trim()) return;
  try {
    const { value, formatted } = evaluateExpression(state.expression, {
      angleMode: state.angleMode,
      ans: state.lastAnswer
    });
    state.lastAnswer = value;
    state.result = formatted;
    state.hasError = false;
    state.justEvaluated = true;

    state.history.unshift({
      expression: state.expression,
      result: formatted
    });
    state.history = state.history.slice(0, 50);
    saveHistory(state.history);
    renderHistory();
  } catch (err) {
    state.result = err instanceof Error ? err.message : 'Invalid expression';
    state.hasError = true;
    state.justEvaluated = false;
  }
  renderCalculator();
}

function toggleAngleMode() {
  state.angleMode = state.angleMode === 'deg' ? 'rad' : 'deg';
  const label = state.angleMode.toUpperCase();
  angleModeBtn.textContent = label;
  sciAngleBtn.textContent = label;
}

angleModeBtn.addEventListener('click', toggleAngleMode);

document.getElementById('calculator-view').addEventListener('click', (event) => {
  const btn = event.target.closest('button[data-action]');
  if (!btn) return;

  const { action, value } = btn.dataset;
  if (action === 'token' || action === 'fn') {
    appendToken(value);
  } else if (action === 'ans') {
    appendToken('ans');
  } else if (action === 'clear') {
    clearAll();
  } else if (action === 'backspace') {
    backspace();
  } else if (action === 'negate') {
    toggleNegate();
  } else if (action === 'evaluate') {
    evaluateCurrent();
  } else if (action === 'toggle-angle') {
    toggleAngleMode();
  }
});

// --- Clipboard ---
async function copyText(text, buttonEl) {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    const labelSpan = buttonEl.querySelector('span');
    if (labelSpan) {
      const prev = labelSpan.textContent;
      labelSpan.textContent = 'Copied';
      setTimeout(() => {
        labelSpan.textContent = prev;
      }, 1200);
    }
  } catch {
    // Clipboard unavailable
  }
}

copyCalcBtn.addEventListener('click', () => {
  if (!state.hasError) {
    copyText(state.result, copyCalcBtn);
  }
});

copyConvBtn.addEventListener('click', () => {
  if (convError.classList.contains('hidden')) {
    copyText(convToValue.textContent, copyConvBtn);
  }
});

// --- History ---
function renderHistory() {
  historyList.innerHTML = '';
  historyEmpty.classList.toggle('hidden', state.history.length > 0);

  state.history.forEach((item) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'history-item';

    const exprSpan = document.createElement('span');
    exprSpan.className = 'history-expr';
    exprSpan.textContent = item.expression;

    const resSpan = document.createElement('span');
    resSpan.className = 'history-res';
    resSpan.textContent = item.result;

    btn.append(exprSpan, resSpan);
    btn.addEventListener('click', () => {
      if (state.mode === 'converter') setMode('standard');
      state.expression = item.expression;
      state.result = item.result;
      state.hasError = false;
      state.justEvaluated = false;
      renderCalculator();
    });

    li.appendChild(btn);
    historyList.appendChild(li);
  });
}

historyToggleBtn.addEventListener('click', () => {
  const isCollapsed = historyPanel.classList.toggle('collapsed');
  historyToggleBtn.setAttribute('aria-expanded', String(!isCollapsed));
});

clearHistoryBtn.addEventListener('click', () => {
  state.history = [];
  clearHistoryStorage();
  renderHistory();
});

// --- Unit Converter ---
function populateCategories() {
  convCategory.innerHTML = '';
  Object.entries(CONVERSION_CATEGORIES).forEach(([key, cat]) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = cat.label;
    convCategory.appendChild(opt);
  });
}

function populateUnits(categoryKey) {
  const cat = CONVERSION_CATEGORIES[categoryKey];
  if (!cat) return;

  convFromUnit.innerHTML = '';
  convToUnit.innerHTML = '';

  const unitKeys = Object.keys(cat.units);
  unitKeys.forEach((key) => {
    const label = cat.units[key].label;
    convFromUnit.add(new Option(label, key));
    convToUnit.add(new Option(label, key));
  });

  if (unitKeys.length > 1) {
    convFromUnit.value = unitKeys[0];
    convToUnit.value = unitKeys[1];
  }
}

function updateConversion() {
  const categoryKey = convCategory.value;
  const fromUnit = convFromUnit.value;
  const toUnit = convToUnit.value;
  const rawValue = convFromValue.value;

  try {
    const { formatted, formula } = convertUnit(categoryKey, rawValue, fromUnit, toUnit);
    convToValue.textContent = formatted;
    convFormula.textContent = formula;
    convError.classList.add('hidden');
    convError.textContent = '';
  } catch (err) {
    convToValue.textContent = '—';
    convError.textContent = err instanceof Error ? err.message : 'Conversion error';
    convError.classList.remove('hidden');
  }
}

convCategory.addEventListener('change', () => {
  populateUnits(convCategory.value);
  updateConversion();
});

convFromUnit.addEventListener('change', updateConversion);
convToUnit.addEventListener('change', updateConversion);
convFromValue.addEventListener('input', updateConversion);

convSwapBtn.addEventListener('click', () => {
  const prevFrom = convFromUnit.value;
  convFromUnit.value = convToUnit.value;
  convToUnit.value = prevFrom;
  updateConversion();
});

// --- About Dialog ---
aboutBtn.addEventListener('click', () => aboutDialog.showModal());
aboutCloseBtn.addEventListener('click', () => aboutDialog.close());
aboutDialog.addEventListener('click', (event) => {
  if (event.target === aboutDialog) aboutDialog.close();
});

// --- Keyboard ---
setupKeyboardHandlers({
  getMode: () => state.mode,
  onInput: appendToken,
  onEvaluate: evaluateCurrent,
  onBackspace: backspace,
  onClear: clearAll,
  onCopy: () => {
    if (!state.hasError) copyText(state.result, copyCalcBtn);
  }
});

// --- Init ---
applyTheme(state.theme);
renderCalculator();
renderHistory();
populateCategories();
populateUnits(convCategory.value);
updateConversion();
