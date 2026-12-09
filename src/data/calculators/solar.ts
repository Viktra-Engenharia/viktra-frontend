// Solar savings calculator (bill → savings, system size, payback).
// Values confirmed by Viktra's engineer (2026-12-02): 610 Wp modules, minimum system and price per kWp.

import { evaluateSolar } from '../../lib/calculators/solar';
import type { CalculatorDefinition, Range } from '../../lib/calculators/types';
import {
  connectionField,
  connectionTypes,
  defaultConnection,
  regions,
  type CalculatorRegion,
  type ConnectionType,
} from './shared';

export interface SolarConfig {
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

export const solarConfig: SolarConfig = {
  regions,
  connectionTypes,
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
  defaultConnection,
};

export const solarCalculator: CalculatorDefinition = {
  kind: 'solar',
  confirmed: true,
  anchorId: 'simulador',
  idPrefix: 'calculator',
  ctaLocation: 'calculator',
  copy: {
    eyebrow: '01 / Simulador',
    title: { before: 'Quanto você pode ', highlight: 'economizar', after: '?' },
    submit: 'Ver minha economia',
    preview: {
      title: 'Sua estimativa vai mostrar',
      items: [
        'Economia por mês e por ano',
        'Tamanho do sistema e número de painéis',
        'Tempo de retorno do investimento',
      ],
      note: 'Depois, é só pedir a proposta detalhada no WhatsApp.',
    },
    resultTitle: 'Sua estimativa',
    emptyMessage:
      'Com esse valor de conta, a economia seria pequena. Fale com a gente para avaliar o seu caso.',
    disclaimer:
      'Estimativa aproximada, sem compromisso. O valor final depende de vistoria técnica e do projeto do seu imóvel.',
    ctaLabel: 'Receber proposta detalhada no WhatsApp',
  },
  fields: [
    {
      type: 'number',
      name: 'bill',
      label: 'Valor médio da sua conta de luz',
      prefix: 'R$',
      inputmode: 'decimal',
      placeholder: 'Ex.: 450',
      hint: 'Se o valor varia, use a média dos últimos meses.',
      limits: solarConfig.billLimits,
      limitFormat: 'money',
      errors: {
        invalid: 'Informe o valor da conta em reais, por exemplo: 450.',
        range: 'Informe um valor entre {min} e {max}. Para contas maiores, fale com a gente no WhatsApp.',
      },
    },
    {
      type: 'select',
      name: 'region',
      label: 'Onde fica o imóvel?',
      options: solarConfig.regions.map(({ id, label }) => ({ value: id, label })),
    },
    connectionField,
  ],
  outputs: [
    { key: 'monthly', label: 'Economia por mês', main: true },
    { key: 'yearly', label: 'Economia por ano' },
    { key: 'system', label: 'Sistema sugerido' },
    { key: 'payback', label: 'Retorno do investimento' },
  ],
  evaluate: (values) => evaluateSolar(values, solarConfig, solarCalculator.copy.emptyMessage ?? null),
};
