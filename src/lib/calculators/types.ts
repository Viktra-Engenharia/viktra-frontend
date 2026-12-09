// Shared types for the generic calculator: field specs, outputs and the per-kind definition.
// Data (parameters, copy, fields) lives in src/data/calculators/*; pure maths in src/lib/calculators/*.

import type { CtaLocation } from '../../data/site';

export interface Range {
  min: number;
  max: number;
}

export type CalculatorKind = 'solar' | 'carregador' | 'boiler';

/** Parsed form values by field name: numbers for number fields (undefined when optional and empty), strings otherwise. */
export type FormValues = Record<string, string | number | undefined>;

export interface ChoiceOption {
  value: string;
  label: string;
}

interface BaseField {
  /** Form control name and key in `FormValues`. */
  name: string;
  /** Visible label (pt-BR). */
  label: string;
}

export interface NumberField extends BaseField {
  type: 'number';
  inputmode: 'decimal' | 'numeric';
  placeholder: string;
  /** Text shown inside the field, before the value (e.g. "R$"). */
  prefix?: string;
  hint?: string;
  /** Optional fields may stay empty; the maths then falls back to a configured default. */
  optional?: boolean;
  /** Whole numbers only. */
  integer?: boolean;
  limits: Range;
  /** How `{min}` and `{max}` are written in the range error. */
  limitFormat: 'money' | 'plain';
  errors: {
    invalid: string;
    /** May use `{min}` and `{max}`. */
    range: string;
  };
}

export interface SelectField extends BaseField {
  type: 'select';
  options: ChoiceOption[];
}

export interface ChoiceField extends BaseField {
  type: 'choice';
  options: ChoiceOption[];
  defaultValue: string;
  /** Adds the "where do I find this on my bill?" disclosure; it opens when "unknown" is picked. */
  help?: 'connection-bill';
}

export type CalculatorField = NumberField | SelectField | ChoiceField;

export interface CalculatorOutput {
  /** Matches a key of `CalculatorOutcome.outputs`. */
  key: string;
  label: string;
  /** Biggest figure of the result. */
  main?: boolean;
}

export interface CalculatorOutcome {
  /** False hides the figures and shows `message` instead. */
  hasResult: boolean;
  /** Ready-to-show strings by output key. */
  outputs: Record<string, string>;
  /** Shown above the figures (or instead of them when `hasResult` is false). */
  message: string | null;
  /** Lines appended to the WhatsApp message: the inputs, then the site's estimate. */
  whatsappLines: string[];
  /** Extra analytics data (no personal data). */
  track: Record<string, string | number | boolean>;
}

export interface CalculatorCopy {
  eyebrow: string;
  title: { before: string; highlight: string; after: string };
  submit: string;
  preview: { title: string; items: string[]; note: string };
  resultTitle: string;
  /** Text of the message paragraph when it is empty in the markup (solar: "savings too small"). */
  emptyMessage?: string;
  disclaimer: string;
  ctaLabel: string;
}

export interface CalculatorDefinition {
  kind: CalculatorKind;
  /** False until the engineers confirm the parameters: rendered in dev only. */
  confirmed: boolean;
  /** `id` of the `<section>` (anchor target). */
  anchorId: string;
  /** Prefix of every element id inside this calculator, so each kind has unique ids. */
  idPrefix: string;
  /** CTA location: picks the base WhatsApp message and the tracking label. */
  ctaLocation: CtaLocation;
  copy: CalculatorCopy;
  fields: CalculatorField[];
  outputs: CalculatorOutput[];
  /** Pure: validated values in, presentable outcome out (null when the inputs can't be handled). */
  evaluate(values: FormValues): CalculatorOutcome | null;
}
