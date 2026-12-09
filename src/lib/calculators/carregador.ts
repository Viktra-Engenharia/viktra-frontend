import type { ChargerConfig } from '../../data/calculators/carregador';
import { connectionLabel, regions, resolveConnection } from '../../data/calculators/shared';
import { decimal, formatRange, moneyRange } from './format';
import type { CalculatorOutcome, FormValues, Range } from './types';

export interface ChargerInput {
  kmPerDay: number;
  /** Car consumption, in km per kWh; the configured default when omitted. */
  efficiencyKmPerKwh?: number;
  parkedHours: number;
  connection: ReturnType<typeof resolveConnection>;
}

export interface ChargerFigures {
  /** Energy drawn from the grid per charging day, in kWh. */
  energyKwhPerDay: Range;
  /** Suggested standard charger power, in kW. */
  powerKw: Range;
  /** Charging time at the suggested power, in hours. */
  hours: Range;
  /** Energy cost per month at the region tariff, in R$. */
  monthlyCost: Range;
  /** True when the connection caps the charger below what the parked time needs. */
  limitedByConnection: boolean;
  /** Highest power the connection allows, in kW. */
  maxKw: number;
}

const spread = (value: number, share: number): Range => ({
  min: value * (1 - share),
  max: value * (1 + share),
});

/** Smallest standard size that covers `kw`, or the biggest allowed one. `allowed` is ascending and non-empty. */
function snapUp(kw: number, allowed: number[]): number {
  return allowed.find((size) => size >= kw) ?? allowed[allowed.length - 1]!;
}

export function sizeCharger(input: ChargerInput, config: ChargerConfig): ChargerFigures {
  const region = regions.find((item) => item.id === config.tariffRegionId) ?? regions[0]!;
  const efficiency = input.efficiencyKmPerKwh ?? config.defaultEfficiencyKmPerKwh;

  const energy = input.kmPerDay / efficiency / config.chargingEfficiency;
  const energyKwhPerDay = spread(energy, config.spread);

  const cap = config.maxChargerKw[input.connection];
  const allowed = config.chargerSizesKw.filter((size) => size <= cap);
  if (allowed.length === 0) allowed.push(cap);
  const maxKw = allowed[allowed.length - 1]!;

  const neededKw: Range = {
    min: energyKwhPerDay.min / input.parkedHours,
    max: energyKwhPerDay.max / input.parkedHours,
  };
  const powerKw: Range = { min: snapUp(neededKw.min, allowed), max: snapUp(neededKw.max, allowed) };

  return {
    energyKwhPerDay,
    powerKw,
    hours: { min: energyKwhPerDay.min / powerKw.max, max: energyKwhPerDay.max / powerKw.min },
    monthlyCost: {
      min: energyKwhPerDay.min * config.daysPerMonth * region.tariffPerKwh,
      max: energyKwhPerDay.max * config.daysPerMonth * region.tariffPerKwh,
    },
    limitedByConnection: neededKw.max > maxKw,
    maxKw,
  };
}

export function evaluateCharger(values: FormValues, config: ChargerConfig): CalculatorOutcome | null {
  const kmPerDay = Number(values.kmPerDay);
  const parkedHours = Number(values.parkedHours);
  const efficiencyKmPerKwh = typeof values.efficiency === 'number' ? values.efficiency : undefined;
  const connectionValue = String(values.connection);
  if (!(kmPerDay > 0) || !(parkedHours > 0)) return null;

  const figures = sizeCharger(
    { kmPerDay, parkedHours, efficiencyKmPerKwh, connection: resolveConnection(connectionValue) },
    config,
  );

  const power = formatRange(figures.powerKw, (value) => decimal.format(value), ' kW');
  const energy = formatRange(figures.energyKwhPerDay, (value) => decimal.format(value), ' kWh');
  const time = formatRange(figures.hours, (value) => decimal.format(value), ' h');

  return {
    hasResult: true,
    message: figures.limitedByConnection
      ? `Com essa ligação, o carregador fica limitado a ${decimal.format(figures.maxKw)} kW e a carga pode levar mais do que as ${decimal.format(parkedHours)} h em que o carro fica parado. Fale com a gente para avaliar o seu caso.`
      : null,
    outputs: {
      power,
      energy,
      time,
      cost: moneyRange(figures.monthlyCost),
    },
    whatsappLines: [
      `• Uso: ${decimal.format(kmPerDay)} km por dia`,
      `• Consumo do carro: ${efficiencyKmPerKwh === undefined ? 'não informado' : `${decimal.format(efficiencyKmPerKwh)} km/kWh`}`,
      `• Tempo parado: ${decimal.format(parkedHours)} h`,
      `• Ligação: ${connectionLabel(connectionValue)}`,
      `• Estimativa do site: carregador de ${power}, carga em ${time}, ${energy} por dia`,
    ],
    track: { connection: connectionValue, limitedByConnection: figures.limitedByConnection },
  };
}
