import type { BoilerConfig, UsageProfile } from '../../data/calculators/boiler';
import { formatRange, integer } from './format';
import type { CalculatorOutcome, FormValues, Range } from './types';

export interface BoilerInput {
  people: number;
  /** Hot-water points used at once. */
  points: number;
  profile: UsageProfile;
}

export interface BoilerFigures {
  /** Hot water needed, in litres. */
  demandLitres: Range;
  /** Standard reservoir sizes covering the demand range, in litres. */
  reservoirLitres: Range;
  /** True when even the biggest standard reservoir is not enough. */
  exceedsStandardSizes: boolean;
}

export function sizeBoiler(input: BoilerInput, config: BoilerConfig): BoilerFigures {
  const profile = config.profiles[input.profile];
  // Daily total vs. the peak of simultaneous draws: whichever asks more drives the size.
  const demand = Math.max(
    input.people * profile.litresPerPersonPerDay,
    input.points * profile.litresPerPoint,
  );
  const demandLitres: Range = {
    min: demand * (1 - config.spread),
    max: demand * (1 + config.spread),
  };

  const sizes = config.reservoirSizesLitres;
  const biggest = sizes[sizes.length - 1]!;
  const snapUp = (litres: number) => sizes.find((size) => size >= litres) ?? biggest;

  return {
    demandLitres,
    reservoirLitres: { min: snapUp(demandLitres.min), max: snapUp(demandLitres.max) },
    exceedsStandardSizes: demandLitres.max > biggest,
  };
}

const isProfile = (value: string, config: BoilerConfig): value is UsageProfile => value in config.profiles;

export function evaluateBoiler(
  values: FormValues,
  config: BoilerConfig,
  tooBigMessage: string | null,
): CalculatorOutcome | null {
  const people = Number(values.people);
  const bathrooms = Number(values.bathrooms);
  const points = typeof values.points === 'number' ? values.points : bathrooms;
  const profileValue = String(values.profile);
  const profile = isProfile(profileValue, config) ? profileValue : config.defaultProfile;
  if (!(people > 0) || !(bathrooms > 0)) return null;

  const figures = sizeBoiler({ people, points, profile }, config);
  const litres = (value: number) => integer.format(value);
  const volume = formatRange(figures.reservoirLitres, litres, ' litros');
  const demand = formatRange(
    { min: Math.round(figures.demandLitres.min / 10) * 10, max: Math.round(figures.demandLitres.max / 10) * 10 },
    litres,
    ' litros por dia',
  );

  const hasResult = !figures.exceedsStandardSizes;
  const whatsappLines = [
    `• Moradores: ${people}`,
    `• Banheiros com água quente: ${bathrooms}`,
    `• Pontos ao mesmo tempo: ${points}`,
    `• Uso: ${config.profiles[profile].label}`,
  ];
  if (hasResult) whatsappLines.push(`• Estimativa do site: reservatório de ${volume}`);

  return {
    hasResult,
    message: hasResult ? null : tooBigMessage,
    outputs: hasResult ? { volume, demand } : {},
    whatsappLines,
    track: { profile, hasResult },
  };
}
