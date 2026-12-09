// Residential boiler (hot-water reservoir) SIZING calculator: suggested volume in litres.
// No price on purpose: no confirmed prices exist.
// TODO(conteudo): every parameter below is a placeholder until the engineer confirms it.

import { evaluateBoiler } from '../../lib/calculators/boiler';
import type { CalculatorDefinition, Range } from '../../lib/calculators/types';

export type UsageProfile = 'economico' | 'medio' | 'intenso';

export interface BoilerConfig {
  /** Standard commercial reservoir volumes, in litres, ascending. */
  reservoirSizesLitres: number[];
  profiles: Record<
    UsageProfile,
    {
      label: string;
      /** Hot water used per person per day, in litres. */
      litresPerPersonPerDay: number;
      /** Hot water drawn per simultaneous point (shower, tap) in one use, in litres. */
      litresPerPoint: number;
    }
  >;
  defaultProfile: UsageProfile;
  /** Figures are shown as estimate ± this share (0.15 → ±15%). */
  spread: number;
  limits: { people: Range; bathrooms: Range; points: Range };
}

export const boilerConfig: BoilerConfig = {
  // TODO(conteudo): confirm with the engineer (placeholder).
  reservoirSizesLitres: [100, 150, 200, 300, 400, 500, 600, 800, 1000],
  // TODO(conteudo): confirm with the engineer (placeholders).
  profiles: {
    economico: { label: 'Econômico', litresPerPersonPerDay: 40, litresPerPoint: 30 },
    medio: { label: 'Médio', litresPerPersonPerDay: 60, litresPerPoint: 50 },
    intenso: { label: 'Intenso', litresPerPersonPerDay: 80, litresPerPoint: 70 },
  },
  defaultProfile: 'medio',
  // TODO(conteudo): confirm with the engineer (placeholder).
  spread: 0.15,
  limits: {
    people: { min: 1, max: 30 },
    bathrooms: { min: 1, max: 10 },
    points: { min: 1, max: 10 },
  },
};

export const boilerCalculator: CalculatorDefinition = {
  kind: 'boiler',
  // TODO(conteudo): flip to true once the engineer confirms the parameters above.
  confirmed: false,
  anchorId: 'simulador-boiler',
  idPrefix: 'calculator-boiler',
  ctaLocation: 'calculator-boiler',
  copy: {
    eyebrow: '01 / Simulador',
    title: { before: 'Qual boiler serve para ', highlight: 'a sua casa', after: '?' },
    submit: 'Ver o tamanho ideal',
    preview: {
      title: 'Sua estimativa vai mostrar',
      items: ['Volume do reservatório sugerido', 'Consumo estimado de água quente por dia'],
      note: 'Depois, é só pedir a proposta detalhada no WhatsApp.',
    },
    resultTitle: 'Sua estimativa',
    emptyMessage:
      'Com esse uso, o consumo passa do maior reservatório padrão. Fale com a gente para avaliar o seu caso.',
    disclaimer:
      'Estimativa aproximada, sem compromisso. O dimensionamento final depende de vistoria técnica e do projeto do seu imóvel.',
    ctaLabel: 'Receber proposta detalhada no WhatsApp',
  },
  fields: [
    {
      type: 'number',
      name: 'people',
      label: 'Quantas pessoas moram na casa?',
      inputmode: 'numeric',
      placeholder: 'Ex.: 4',
      integer: true,
      limits: boilerConfig.limits.people,
      limitFormat: 'plain',
      errors: {
        invalid: 'Informe o número de pessoas, por exemplo: 4.',
        range: 'Informe um número entre {min} e {max} pessoas.',
      },
    },
    {
      type: 'number',
      name: 'bathrooms',
      label: 'Quantos banheiros têm água quente?',
      inputmode: 'numeric',
      placeholder: 'Ex.: 2',
      integer: true,
      limits: boilerConfig.limits.bathrooms,
      limitFormat: 'plain',
      errors: {
        invalid: 'Informe o número de banheiros, por exemplo: 2.',
        range: 'Informe um número entre {min} e {max} banheiros.',
      },
    },
    {
      type: 'number',
      name: 'points',
      label: 'Pontos de água quente usados ao mesmo tempo',
      inputmode: 'numeric',
      placeholder: 'Ex.: 2',
      hint: 'Chuveiros e torneiras. Em branco, usamos o número de banheiros.',
      optional: true,
      integer: true,
      limits: boilerConfig.limits.points,
      limitFormat: 'plain',
      errors: {
        invalid: 'Informe o número de pontos, por exemplo: 2. Ou deixe em branco.',
        range: 'Informe um número entre {min} e {max} pontos, ou deixe em branco.',
      },
    },
    {
      type: 'choice',
      name: 'profile',
      label: 'Como é o uso de água quente?',
      options: Object.entries(boilerConfig.profiles).map(([value, { label }]) => ({ value, label })),
      defaultValue: boilerConfig.defaultProfile,
    },
  ],
  outputs: [
    { key: 'volume', label: 'Reservatório sugerido', main: true },
    { key: 'demand', label: 'Consumo estimado' },
  ],
  evaluate: (values) => evaluateBoiler(values, boilerConfig, boilerCalculator.copy.emptyMessage ?? null),
};
