import type { SolarConfig } from '../../data/calculators/solar';
import { connectionLabel, resolveConnection, type ConnectionType } from '../../data/calculators/shared';
import { decimal, formatRange, money, moneyRange } from './format';
import type { CalculatorOutcome, FormValues, Range } from './types';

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

export function estimate(input: EstimateInput, config: SolarConfig): Estimate | null {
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
export function priceFor(kwp: number, config: SolarConfig): Range {
  const { baseKwp, basePricePerKwp, extraPricePerKwp } = config.pricing;
  const base = Math.min(kwp, baseKwp);
  const extra = Math.max(kwp - baseKwp, 0);
  return {
    min: base * basePricePerKwp.min + extra * extraPricePerKwp.min,
    max: base * basePricePerKwp.max + extra * extraPricePerKwp.max,
  };
}

/** Form values → presentable outcome (the price stays internal: only savings, size and payback are shown). */
export function evaluateSolar(
  values: FormValues,
  config: SolarConfig,
  emptyMessage: string | null,
): CalculatorOutcome | null {
  const bill = Number(values.bill);
  const regionId = String(values.region);
  const connectionValue = String(values.connection);

  const figures = estimate({ bill, regionId, connection: resolveConnection(connectionValue) }, config);
  if (!figures) return null;

  const region = config.regions.find((item) => item.id === regionId);
  const hasSavings = figures.monthlySavings.max >= 10;
  const monthly = moneyRange(figures.monthlySavings);
  const system = formatRange(figures.powerKwp, (value) => decimal.format(value), ' kWp');

  const whatsappLines = [
    `• Conta média: ${money.format(bill)}`,
    `• Região: ${region?.label ?? regionId}`,
    `• Ligação: ${connectionLabel(connectionValue)}`,
  ];
  if (hasSavings) {
    whatsappLines.push(`• Estimativa do site: economia de ${monthly}/mês, sistema de ${system}`);
  }

  return {
    hasResult: hasSavings,
    message: hasSavings ? null : emptyMessage,
    outputs: hasSavings
      ? {
          monthly,
          yearly: moneyRange(figures.yearlySavings),
          system: `${system} (${formatRange(figures.panels, String)} painéis)`,
          payback: Number.isFinite(figures.paybackYears.max)
            ? formatRange(figures.paybackYears, (value) => decimal.format(value), ' anos')
            : '—',
        }
      : {},
    whatsappLines,
    track: { region: regionId, connection: connectionValue, hasSavings },
  };
}
