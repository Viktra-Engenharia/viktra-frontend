import type { ImageMetadata } from 'astro';
import andreyImage from '../assets/images/founder-andrey.png';
import ricardoImage from '../assets/images/founder-ricardo.png';
import supportImage from '../assets/images/support.png';

export interface Founder {
  name: string;
  shortName: string;
  role: string;
  degree: string;
  /** What the founder is responsible for, in one short line. */
  focus: string;
  /** Photo only with the person's authorization (both founders confirmed 2026-11-30). */
  photo?: ImageMetadata;
}

export const founders: Founder[] = [
  {
    name: 'Ricardo Peixoto',
    shortName: 'Ricardo',
    role: 'CTO',
    degree: 'Engenheiro Mecatrônico',
    focus: 'Desenvolvimento e validação técnica',
    photo: ricardoImage,
  },
  {
    name: 'Andrey Martins',
    shortName: 'Andrey',
    role: 'CEO',
    degree: 'Engenheiro de Controle e Automação',
    focus: 'Responsável técnico e atuação em campo',
    photo: andreyImage,
  },
];

/** After-sales support contact shown on the back of the "Suporte" tile; phone in site.contact. */
export const support: { name: string; photo: ImageMetadata } = {
  name: 'João Correia',
  photo: supportImage,
};
