/**
 * Registers global keyboard shortcuts for the calculator.
 * @param {object} handlers
 * @param {() => string} handlers.getMode
 * @param {(token: string) => void} handlers.onInput
 * @param {() => void} handlers.onEvaluate
 * @param {() => void} handlers.onBackspace
 * @param {() => void} handlers.onClear
 * @param {() => void} handlers.onCopy
 */
export function setupKeyboardHandlers(handlers) {
  window.addEventListener('keydown', (event) => {
    const target = event.target;
    const isFormField =
      target instanceof HTMLInputElement ||
      target instanceof HTMLSelectElement ||
      target instanceof HTMLTextAreaElement;

    if (isFormField) return;
    if (handlers.getMode() === 'converter') return;

    const { key, ctrlKey, metaKey, altKey } = event;
    if (altKey) return;

    if ((ctrlKey || metaKey) && key.toLowerCase() === 'c') {
      // Allow native text selection copy if user highlighted text
      const selection = window.getSelection()?.toString();
      if (!selection) {
        event.preventDefault();
        handlers.onCopy();
      }
      return;
    }

    if (ctrlKey || metaKey) return;

    if (/^[0-9.]$/.test(key)) {
      event.preventDefault();
      handlers.onInput(key);
    } else if (key === '+') {
      event.preventDefault();
      handlers.onInput('+');
    } else if (key === '-') {
      event.preventDefault();
      handlers.onInput('−');
    } else if (key === '*') {
      event.preventDefault();
      handlers.onInput('×');
    } else if (key === '/') {
      event.preventDefault();
      handlers.onInput('÷');
    } else if (key === '(' || key === ')' || key === '%' || key === '^' || key === '!') {
      event.preventDefault();
      handlers.onInput(key);
    } else if (key === 'Enter' || key === '=') {
      event.preventDefault();
      handlers.onEvaluate();
    } else if (key === 'Backspace') {
      event.preventDefault();
      handlers.onBackspace();
    } else if (key === 'Escape' || key === 'Delete') {
      event.preventDefault();
      handlers.onClear();
    }
  });
}
