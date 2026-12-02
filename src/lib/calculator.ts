import type { CalculatorConfig, ConnectionType, Range } from '../data/calculator';

export interface EstimateInput {
  /** Average monthly bill, in R$. */
  bill: number;
  regionId: string;
  connection: ConnectionType;
}

export interface Estimate {
  monthlySavings: Range;
  yearlySavings: Range;
  powerKwp: Range;
  panels: Range;
  /** Installed price, in R$. */
  price: Range;
  paybackYears: Range;
}

/**
 * Parses a pt-BR money string ("1.234,56", "R$ 450", "450.5") into a number.
 * Returns NaN when it isn't a valid amount.
 */
export function parseBill(raw: string): number {
  let value = raw.replace(/R\$|\s/gi, '');
  if (value.includes(',')) {
    value = value.replace(/\./g, '').replace(',', '.');
  } else if (/^\d{1,3}(\.\d{3})+$/.test(value)) {
    // "1.200" is a thousands separator, not decimals.
    value = value.replace(/\./g, '');
  }
  return /^\d+(\.\d+)?$/.test(value) ? Number(value) : Number.NaN;
}

export function estimate(input: EstimateInput, config: CalculatorConfig): Estimate | null {
  const region = config.regions.find((item) => item.id === input.regionId);
  if (!region) return null;

  const energyBill = Math.max(input.bill - region.publicLightingFee, 0);
  const consumptionKwh = energyBill / region.tariffPerKwh;
  // The availability cost is always billed, so that energy can't be offset by the system.
  const compensableKwh = Math.max(
    consumptionKwh - config.connectionTypes[input.connection].availabilityKwh,
    0,
  );
  // Linear model: fractional panels allowed, but never below the smallest system offered.
  const neededKwp = compensableKwh / region.monthlyGenerationPerKwp;
  const kwp = Math.max(neededKwp, config.minKwp);
  // A minimum-size system can generate more than the client uses; surplus credits don't add savings.
  const yearly = neededKwp * region.yearlySavingsPerKwp * (1 - config.fioBShare);
  const yearlySavings: Range = {
    min: yearly * (1 - config.savingsSpread),
    max: yearly * (1 + config.savingsSpread),
  };
  const monthlySavings: Range = { min: yearlySavings.min / 12, max: yearlySavings.max / 12 };

  const cost = priceFor(kwp, config);
  const paybackYears: Range = {
    min: yearlySavings.max > 0 ? cost.min / yearlySavings.max : Number.POSITIVE_INFINITY,
    max: yearlySavings.min > 0 ? cost.max / yearlySavings.min : Number.POSITIVE_INFINITY,
  };
  // Shown rounded down; at least 1 so tiny systems don't read "0 painéis".
  const shownPanels = Math.max(Math.floor((kwp * 1000) / config.panelPowerWp), 1);

  return {
    monthlySavings,
    yearlySavings,
    powerKwp: { min: kwp, max: kwp },
    panels: { min: shownPanels, max: shownPanels },
    price: cost,
    paybackYears,
  };
}

/** Installed price for a system size: base rate up to `baseKwp`, extra rate above it. */
export function priceFor(kwp: number, config: CalculatorConfig): Range {
  const { baseKwp, basePricePerKwp, extraPricePerKwp } = config.pricing;
  const base = Math.min(kwp, baseKwp);
  const extra = Math.max(kwp - baseKwp, 0);
  return {
    min: base * basePricePerKwp.min + extra * extraPricePerKwp.min,
    max: base * basePricePerKwp.max + extra * extraPricePerKwp.max,
  };
}
