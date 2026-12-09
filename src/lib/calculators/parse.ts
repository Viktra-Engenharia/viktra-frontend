/**
 * Parses a pt-BR number string ("1.234,56", "R$ 450", "450.5", "7,5") into a number.
 * Returns NaN when it isn't a valid amount.
 */
export function parseNumber(raw: string): number {
  let value = raw.replace(/R\$|\s/gi, '');
  if (value.includes(',')) {
    value = value.replace(/\./g, '').replace(',', '.');
  } else if (/^\d{1,3}(\.\d{3})+$/.test(value)) {
    // "1.200" is a thousands separator, not decimals.
    value = value.replace(/\./g, '');
  }
  return /^\d+(\.\d+)?$/.test(value) ? Number(value) : Number.NaN;
}
