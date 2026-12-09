// Registry of calculator kinds. `<Calculator kind="..." />` and the client script read from here.

import { whatsappMessages } from '../site';
import type { CalculatorDefinition, CalculatorKind, CalculatorOutcome } from '../../lib/calculators/types';
import { boilerCalculator } from './boiler';
import { carregadorCalculator } from './carregador';
import { solarCalculator } from './solar';

export type { CalculatorDefinition, CalculatorKind } from '../../lib/calculators/types';

export const calculators: Record<CalculatorKind, CalculatorDefinition> = {
  solar: solarCalculator,
  carregador: carregadorCalculator,
  boiler: boilerCalculator,
};

export function getCalculator(kind: CalculatorKind): CalculatorDefinition {
  return calculators[kind];
}

/** Base message of the kind's CTA location, then a blank line, then the inputs and the site's estimate. */
export function buildWhatsAppMessage(definition: CalculatorDefinition, outcome: CalculatorOutcome): string {
  return [whatsappMessages[definition.ctaLocation], '', ...outcome.whatsappLines].join('\n');
}
