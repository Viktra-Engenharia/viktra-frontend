export interface Step {
  title: string;
  /** Short words for the decorative steps marquee (one step can show as two words). Absent = the title is used. */
  marqueeLabels?: string[];
  description: string;
  /** Typical lead time shown to the visitor, e.g. "até 3 dias úteis". null/absent = not shown. */
  leadTime?: string | null;
}

/** Steps as written in a service page (`servicos` collection, field `etapas`). */
export interface ServiceStep {
  titulo: string;
  descricao: string;
}

/** Adapter for service pages: `<HowItWorks steps={fromServiceSteps(servico.data.etapas)} />`. */
export function fromServiceSteps(etapas: ServiceStep[]): Step[] {
  return etapas.map((etapa) => ({ title: etapa.titulo, description: etapa.descricao }));
}

// TODO(conteudo): revisar as descrições e preencher os prazos reais de cada etapa.
export const steps: Step[] = [
  {
    title: 'Orçamento e proposta',
    marqueeLabels: ['Orçamento'],
    description:
      'Atendimento rápido e sem compromisso: Mande o valor da sua conta pelo WhatsApp e receba a proposta certa para o seu consumo.',
    leadTime: null,
  },
  {
    title: 'Vistoria técnica',
    marqueeLabels: ['Vistoria'],
    description:
      'Um técnico da Viktra visita o seu imóvel, avalia telhado e padrão de entrada com cuidado e tira todas as suas dúvidas.',
    leadTime: null,
  },
  {
    title: 'Projeto e aprovação',
    marqueeLabels: ['Projeto', 'Aprovação'],
    description:
      'Cuidamos de tudo: projeto, documentação e aprovação na distribuidora. Você não precisa se preocupar com nada.',
    leadTime: null,
  },
  {
    title: 'Instalação do sistema',
    marqueeLabels: ['Instalação'],
    description: 'Equipe 100% própria e local, sem terceirizados, instalamos o sistema e entregamos tudo funcionando.',
    leadTime: null,
  },
  {
    title: 'Economia',
    marqueeLabels: ['Economia'],
    description:
      'Com o sistema homologado, você passa a produzir sua própria energia elétrica, reduzindo seus gastos.',
    leadTime: null,
  },
];
