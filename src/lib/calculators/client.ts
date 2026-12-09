// One client script for every calculator on the page: each `form[data-calculator]` is driven on its own,
// with elements looked up inside its own section and ids prefixed per kind.

import { buildWhatsAppMessage, calculators } from '../../data/calculators';
import { getWhatsAppUrl } from '../../data/site';
import { track } from '../track';
import { decimal, money } from './format';
import { parseNumber } from './parse';
import type { CalculatorDefinition, CalculatorKind, FormValues, NumberField } from './types';

function initCalculator(form: HTMLFormElement) {
  const root = form.closest<HTMLElement>('.calculator');
  const definition: CalculatorDefinition | undefined = calculators[(form.dataset.kind ?? 'solar') as CalculatorKind];
  const result = root?.querySelector<HTMLElement>('[data-result]');
  if (!root || !definition || !result) return;

  const preview = root.querySelector<HTMLElement>('[data-preview]');
  const resultTitle = result.querySelector<HTMLElement>('[data-result-title]')!;
  const resultMessage = result.querySelector<HTMLElement>('[data-result-empty]')!;
  const resultFigures = result.querySelector<HTMLElement>('[data-result-figures]')!;
  const resultCta = result.querySelector<HTMLAnchorElement>('[data-result-cta]')!;
  const output = (name: string) => result.querySelector<HTMLElement>(`[data-out="${name}"]`);
  const byId = <T extends HTMLElement>(id: string) => form.querySelector<T>(`#${id}`)!;

  const numberFields = definition.fields.filter((field): field is NumberField => field.type === 'number');

  let started = false;
  form.addEventListener('input', () => {
    if (started) return;
    started = true;
    track('calculator_start', { kind: definition.kind });
  });

  // Picking "Não sei" opens the bill hint; it starts closed because "Não sei" is the default.
  const help = form.querySelector<HTMLDetailsElement>('[data-bill-help]');
  form.addEventListener('change', (changeEvent) => {
    const target = changeEvent.target as HTMLInputElement;
    if (help && target.type === 'radio' && target.value === 'unknown') help.open = true;
  });

  const inputOf = (field: NumberField) => byId<HTMLInputElement>(`${definition.idPrefix}-${field.name}`);
  const errorOf = (field: NumberField) => byId<HTMLElement>(`${definition.idPrefix}-${field.name}-error`);

  function setError(field: NumberField, message: string) {
    errorOf(field).textContent = message;
    inputOf(field).setAttribute('aria-invalid', String(Boolean(message)));
  }

  for (const field of numberFields) {
    const input = inputOf(field);
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') setError(field, '');
    });
  }

  /** Reads and validates one number field; shows its error and returns false when it is not acceptable. */
  function readNumber(field: NumberField, values: FormValues): boolean {
    const input = inputOf(field);
    const raw = input.value.trim();
    if (raw === '' && field.optional) {
      setError(field, '');
      values[field.name] = undefined;
      return true;
    }

    const value = parseNumber(raw);
    if (Number.isNaN(value) || (field.integer && !Number.isInteger(value))) {
      setError(field, field.errors.invalid);
      input.focus();
      return false;
    }

    const { min, max } = field.limits;
    if (value < min || value > max) {
      const format = field.limitFormat === 'money' ? money : decimal;
      setError(field, field.errors.range.replace('{min}', format.format(min)).replace('{max}', format.format(max)));
      input.focus();
      return false;
    }

    setError(field, '');
    values[field.name] = value;
    return true;
  }

  form.addEventListener('submit', (submitEvent) => {
    submitEvent.preventDefault();

    const data = new FormData(form);
    const values: FormValues = {};
    for (const field of definition.fields) {
      if (field.type === 'number') {
        if (!readNumber(field, values)) return;
      } else {
        values[field.name] = String(data.get(field.name));
      }
    }

    const outcome = definition.evaluate(values);
    if (!outcome) return;

    resultMessage.textContent = outcome.message ?? '';
    resultMessage.hidden = !outcome.message;
    resultFigures.hidden = !outcome.hasResult;
    if (outcome.hasResult) {
      for (const [key, text] of Object.entries(outcome.outputs)) {
        const element = output(key);
        if (element) element.textContent = text;
      }
    }

    resultCta.href = getWhatsAppUrl(buildWhatsAppMessage(definition, outcome));

    if (preview) preview.hidden = true;
    result.hidden = false;
    resultTitle.focus();
    track('calculator_result', { kind: definition.kind, ...outcome.track });
  });
}

export function initCalculators(): void {
  document.querySelectorAll<HTMLFormElement>('form[data-calculator]').forEach(initCalculator);
}
