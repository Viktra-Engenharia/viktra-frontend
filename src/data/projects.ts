import type { ImageMetadata } from 'astro';
import type { StateCode } from './calculator';

export interface Project {
  /** Short tile title, e.g. "Residência" or "Supermercado regional". Never the client's name without authorization. */
  title: string;
  city: string;
  state: StateCode;
  /** Optional segment shown in the eyebrow, e.g. "Comércio", "Rural". */
  segment?: string;
  /** Installed power, in kWp. */
  powerKwp: number;
  /** Declared monthly savings, in R$ — only if confirmed by the client's bills. */
  monthlySavings?: number;
  /** Authorized photo of the finished installation. Projects without one are not shown. */
  photo?: ImageMetadata;
  photoAlt?: string;
}

/** A project that can be shown as a tile: it has an authorized photo with a description. */
export type PublishableProject = Project & { photo: ImageMetadata; photoAlt: string };

// TODO(conteudo): adicionar obras reais (título, cidade, kWp, economia declarada, foto autorizada).
export const projects: Project[] = [];

export function getPublishableProjects(): PublishableProject[] {
  return projects.filter(
    (item): item is PublishableProject => item.photo !== undefined && Boolean(item.photoAlt),
  );
}
