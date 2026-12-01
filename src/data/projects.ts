import type { ImageMetadata } from 'astro';
import obraResidencia from '../assets/images/obras/obra-residencia-telhado-ceramico.jpg';
import obraCobertura from '../assets/images/obras/obra-cobertura-metalica.jpg';
import obraAerea from '../assets/images/obras/obra-telhado-grande-aereo.jpg';

/**
 * A delivered installation, shown as a square photo (Viktra's Instagram post format).
 * The savings and generation figures are printed on the photo itself, so `photoAlt` must repeat them.
 */
export interface Project {
  photo: ImageMetadata;
  photoAlt: string;
}

export const projects: Project[] = [
  {
    photo: obraResidencia,
    photoAlt:
      'Painéis solares instalados pela Viktra em telhado cerâmico de residência. Economia anual de R$ 4.132,00 e geração de 410 kWh por mês.',
  },
  {
    photo: obraCobertura,
    photoAlt:
      'Painéis solares instalados pela Viktra em cobertura metálica de edifício. Economia anual de R$ 20.352,00 e geração de 2.298 kWh por mês.',
  },
  {
    photo: obraAerea,
    photoAlt:
      'Vista aérea de grande telhado cerâmico com painéis solares instalados pela Viktra. Economia anual de R$ 61.491,00 e geração de 6.650 kWh por mês.',
  },
];
