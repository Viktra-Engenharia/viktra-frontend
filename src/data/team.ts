import type { ImageMetadata } from 'astro';
import andreyImage from '../assets/images/founder-andrey.png';
import ricardoImage from '../assets/images/founder-ricardo.png';

export interface Founder {
  name: string;
  role: string;
  /** Photo only with the person's authorization (both founders confirmed 2026-11-30). */
  photo?: ImageMetadata;
}

export const founders: Founder[] = [
  {
    name: 'Andrey Martins',
    role: 'CEO',
    photo: andreyImage,
  },
  {
    name: 'Ricardo Peixoto',
    role: 'CTO',
    photo: ricardoImage,
  },
];
