// pt-BR formatting shared by every calculator kind.

import type { Range } from './types';

export const money = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
});
export const decimal = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });
export const integer = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

export const roundTo10 = (value: number) => Math.round(value / 10) * 10;

/** "min a max unit", or a single value when both ends read the same. */
export function formatRange(range: Range, format: (value: number) => string, unit = ''): string {
  const min = format(range.min);
  const max = format(range.max);
  return min === max ? `${min}${unit}` : `${min} a ${max}${unit}`;
}

export const moneyRange = (range: Range) => formatRange(range, (value) => money.format(roundTo10(value)));
