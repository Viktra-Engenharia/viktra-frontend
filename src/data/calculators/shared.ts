// Parameters shared by more than one calculator kind. Editable by Viktra without touching components.
// Confirmed by Viktra's engineer (2026-12-02): tariff, public lighting fee, generation and savings per kWp.
// TODO(conteudo): the engineer is still confirming the distribuidora.

import type { ChoiceField, Range } from '../../lib/calculators/types';

export type { Range };
export type ConnectionType = 'mono' | 'bi' | 'tri';
export type StateCode = 'SP';

export interface CalculatorRegion {
  id: string;
  /** Shown in the region select (pt-BR). */
  label: string;
  state: StateCode;
  utility: string;
  /** Final tariff with taxes, in R$/kWh. */
  tariffPerKwh: number;
  /** Fixed public lighting fee (CIP) on the bill, in R$/month. Solar doesn't reduce it. */
  publicLightingFee: number;
  /** Energy one installed kWp generates per month, after losses (kWh/kWp/month). */
  monthlyGenerationPerKwp: number;
  /** Yearly savings one installed kWp brings the client, in R$/kWp/year. */
  yearlySavingsPerKwp: number;
}

const TARIFF_PER_KWH = 1.04;
const PUBLIC_LIGHTING_FEE = 20;
const GENERATION_PER_KWP = 121.68;
const YEARLY_SAVINGS_PER_KWP = 1251.1;

export const regions: CalculatorRegion[] = [
  {
    id: 'sao-carlos',
    label: 'São Carlos e região (SP)',
    state: 'SP',
    utility: 'TODO(conteudo): distribuidora',
    tariffPerKwh: TARIFF_PER_KWH,
    publicLightingFee: PUBLIC_LIGHTING_FEE,
    monthlyGenerationPerKwp: GENERATION_PER_KWP,
    yearlySavingsPerKwp: YEARLY_SAVINGS_PER_KWP,
  },
  {
    id: 'sp-other',
    label: 'Outras cidades de SP',
    state: 'SP',
    utility: 'TODO(conteudo): distribuidora',
    tariffPerKwh: TARIFF_PER_KWH,
    publicLightingFee: PUBLIC_LIGHTING_FEE,
    monthlyGenerationPerKwp: GENERATION_PER_KWP,
    yearlySavingsPerKwp: YEARLY_SAVINGS_PER_KWP,
  },
];

export const connectionTypes: Record<ConnectionType, { label: string; availabilityKwh: number }> = {
  mono: { label: 'Monofásica', availabilityKwh: 30 },
  bi: { label: 'Bifásica', availabilityKwh: 50 },
  tri: { label: 'Trifásica', availabilityKwh: 100 },
};

/** Connection type assumed when the visitor answers "Não sei". */
export const defaultConnection: ConnectionType = 'bi';

/** Radio options for the connection field: the known types plus "Não sei" (the default, which opens the bill help). */
export const connectionOptions = [
  ...Object.entries(connectionTypes).map(([value, { label }]) => ({ value, label })),
  { value: 'unknown', label: 'Não sei' },
];

/** Resolves the connection answer ("unknown" or anything else falls back to the default type). */
export function resolveConnection(value: string): ConnectionType {
  return value in connectionTypes ? (value as ConnectionType) : defaultConnection;
}

export function connectionLabel(value: string): string {
  return value === 'unknown' ? 'Não sei' : connectionTypes[resolveConnection(value)].label;
}

export const connectionField: ChoiceField = {
  type: 'choice',
  name: 'connection',
  label: 'Tipo de ligação',
  options: connectionOptions,
  defaultValue: 'unknown',
  help: 'connection-bill',
};
