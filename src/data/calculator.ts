// Savings calculator parameters. Editable by Viktra without touching components.
// Values confirmed by Viktra's engineer (2026-12-02): 610 Wp modules, tariff, public lighting fee,
// generation and savings per kWp, minimum system and price per kWp.
// TODO(conteudo): the engineer is still confirming the distribuidora.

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

export interface Range {
  min: number;
  max: number;
}

export interface CalculatorConfig {
  regions: CalculatorRegion[];
  connectionTypes: Record<ConnectionType, { label: string; availabilityKwh: number }>;
  /** Module power, in Wp. */
  panelPowerWp: number;
  /** Smallest system Viktra offers, in kWp. Smaller needs are quoted at this size. */
  minKwp: number;
  /**
   * Installed price, linear in kWp (fractional panels allowed): the first `baseKwp` cost
   * `basePricePerKwp` each, every kWp above it costs `extraPricePerKwp`.
   */
  pricing: { baseKwp: number; basePricePerKwp: Range; extraPricePerKwp: Range };
  /**
   * Share of the compensated energy charged as Fio B (0–1). Optional: engineers consider it
   * low impact today, so it defaults to 0 and no page copy is built around it.
   */
  fioBShare: number;
  /** Savings are shown as estimate ± this share (0.05 → ±5%). */
  savingsSpread: number;
  /** Bill limits accepted by the form, in R$. */
  billLimits: Range;
  /** Connection type assumed when the visitor answers "Não sei". */
  defaultConnection: ConnectionType;
}

const TARIFF_PER_KWH = 1.04;
const PUBLIC_LIGHTING_FEE = 20;
const GENERATION_PER_KWP = 121.68;
const YEARLY_SAVINGS_PER_KWP = 1251.1;

export const calculatorConfig: CalculatorConfig = {
  regions: [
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
  ],
  connectionTypes: {
    mono: { label: 'Monofásica', availabilityKwh: 30 },
    bi: { label: 'Bifásica', availabilityKwh: 50 },
    tri: { label: 'Trifásica', availabilityKwh: 100 },
  },
  panelPowerWp: 610,
  minKwp: 2.28,
  pricing: {
    baseKwp: 2.88,
    basePricePerKwp: { min: 3565.57, max: 3995.9 },
    extraPricePerKwp: { min: 1967.21, max: 2049.18 },
  },
  fioBShare: 0,
  savingsSpread: 0.05,
  billLimits: { min: 100, max: 10000 },
  defaultConnection: 'bi',
};
