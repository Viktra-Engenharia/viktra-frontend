// EV charger SIZING calculator: how much energy, which charger power and how long a charge takes.
// No installation price on purpose: no confirmed prices exist.
// TODO(conteudo): every parameter below is a placeholder until the engineer confirms it
// (the tariff is the confirmed solar tariff, reused from ./shared).

import { evaluateCharger } from '../../lib/calculators/carregador';
import type { CalculatorDefinition, Range } from '../../lib/calculators/types';
import { connectionField, defaultConnection, type ConnectionType } from './shared';

export interface ChargerConfig {
  /** Region whose tariff (R$/kWh) prices the energy; see ./shared. */
  tariffRegionId: string;
  /** Car consumption assumed when the visitor leaves it blank, in km per kWh. */
  defaultEfficiencyKmPerKwh: number;
  /** Share of the energy drawn from the grid that reaches the battery (0–1). */
  chargingEfficiency: number;
  /** Days charged per month. */
  daysPerMonth: number;
  /** Figures are shown as estimate ± this share (0.1 → ±10%). */
  spread: number;
  /** Standard charger powers, in kW, ascending. */
  chargerSizesKw: number[];
  /** Highest charger power each connection type supports, in kW. */
  maxChargerKw: Record<ConnectionType, number>;
  limits: { kmPerDay: Range; efficiency: Range; parkedHours: Range };
  /** Connection type assumed when the visitor answers "Não sei". */
  defaultConnection: ConnectionType;
}

export const chargerConfig: ChargerConfig = {
  tariffRegionId: 'sao-carlos',
  // TODO(conteudo): confirm with the engineer (placeholder).
  defaultEfficiencyKmPerKwh: 6,
  // TODO(conteudo): confirm with the engineer (placeholder).
  chargingEfficiency: 0.9,
  daysPerMonth: 30,
  // TODO(conteudo): confirm with the engineer (placeholder).
  spread: 0.1,
  // TODO(conteudo): confirm with the engineer (placeholder).
  chargerSizesKw: [3.7, 7.4, 11, 22],
  // TODO(conteudo): confirm with the engineer (placeholder).
  maxChargerKw: { mono: 7.4, bi: 7.4, tri: 22 },
  limits: {
    kmPerDay: { min: 1, max: 500 },
    efficiency: { min: 2, max: 12 },
    parkedHours: { min: 1, max: 24 },
  },
  defaultConnection,
};

export const carregadorCalculator: CalculatorDefinition = {
  kind: 'carregador',
  // TODO(conteudo): flip to true once the engineer confirms the parameters above.
  confirmed: false,
  anchorId: 'simulador-carregador',
  idPrefix: 'calculator-carregador',
  ctaLocation: 'calculator-charger',
  copy: {
    eyebrow: '01 / Simulador',
    title: { before: 'Qual carregador serve para ', highlight: 'o seu carro', after: '?' },
    submit: 'Ver o carregador ideal',
    preview: {
      title: 'Sua estimativa vai mostrar',
      items: [
        'Potência de carregador sugerida',
        'Energia por dia e tempo de carga',
        'Custo de energia por mês',
      ],
      note: 'Depois, é só pedir a proposta detalhada no WhatsApp.',
    },
    resultTitle: 'Sua estimativa',
    disclaimer:
      'Estimativa aproximada, sem compromisso. O dimensionamento final depende de vistoria técnica e do projeto elétrico do seu imóvel.',
    ctaLabel: 'Receber proposta detalhada no WhatsApp',
  },
  fields: [
    {
      type: 'number',
      name: 'kmPerDay',
      label: 'Quantos km você roda por dia?',
      inputmode: 'decimal',
      placeholder: 'Ex.: 40',
      hint: 'Se varia, use a média dos dias de uso.',
      limits: chargerConfig.limits.kmPerDay,
      limitFormat: 'plain',
      errors: {
        invalid: 'Informe quantos quilômetros você roda por dia, por exemplo: 40.',
        range: 'Informe um valor entre {min} e {max} km por dia.',
      },
    },
    {
      type: 'number',
      name: 'efficiency',
      label: 'Consumo do carro (km por kWh)',
      inputmode: 'decimal',
      placeholder: 'Ex.: 6',
      hint: 'Não sabe? Deixe em branco que usamos um valor médio.',
      optional: true,
      limits: chargerConfig.limits.efficiency,
      limitFormat: 'plain',
      errors: {
        invalid: 'Informe o consumo em km por kWh, por exemplo: 6. Ou deixe em branco.',
        range: 'Informe um valor entre {min} e {max} km por kWh, ou deixe em branco.',
      },
    },
    {
      type: 'number',
      name: 'parkedHours',
      label: 'Quantas horas o carro fica parado para carregar?',
      inputmode: 'decimal',
      placeholder: 'Ex.: 8',
      hint: 'Por exemplo, a noite toda.',
      limits: chargerConfig.limits.parkedHours,
      limitFormat: 'plain',
      errors: {
        invalid: 'Informe as horas em que o carro fica parado, por exemplo: 8.',
        range: 'Informe um valor entre {min} e {max} horas.',
      },
    },
    connectionField,
  ],
  outputs: [
    { key: 'power', label: 'Carregador sugerido', main: true },
    { key: 'energy', label: 'Energia por dia' },
    { key: 'time', label: 'Tempo de carga' },
    { key: 'cost', label: 'Energia por mês na conta de luz' },
  ],
  evaluate: (values) => evaluateCharger(values, chargerConfig),
};
