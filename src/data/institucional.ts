import { warranties } from './afterSales';

export interface Diferencial {
  title: string;
  description: string;
}

export interface Valor {
  title: string;
  description: string;
}

// The three differentiators the team asked for (2026-12-09). The text only restates facts already in the repo:
// vistoria that evaluates roof, shade and electrics (faq.ts), monitoring/maintenance/support (afterSales.ts).
export const diferenciais: Diferencial[] = [
  {
    title: 'Serviço customizado para cada obra',
    description:
      'Cada imóvel tem telhado, consumo e instalação elétrica diferentes. Avaliamos o local e fazemos o projeto sob medida para a sua obra, não um modelo pronto.',
  },
  {
    title: 'Atenção e carinho na instalação',
    description:
      'Cuidamos da instalação com atenção aos detalhes, do primeiro contato até o sistema entregue funcionando.',
  },
  {
    title: 'Suporte e manutenção pós-instalação',
    description:
      'Depois da instalação, seguimos com você: monitoramento do sistema, equipe de manutenção e um canal para tirar dúvidas.',
  },
];

// Extra differentiators, only facts confirmed on 2026-11-30 (faq.ts, afterSales.ts). Solar-specific, so scoped as such.
export const diferenciaisExtras: Diferencial[] = [
  {
    title: 'Vistoria técnica gratuita',
    description: 'Na energia solar, avaliamos telhado, sombra e parte elétrica no local, sem custo, antes de fechar a proposta.',
  },
  {
    title: 'Garantia no sistema solar',
    description: warranties.map((item) => `${item.label}: ${item.term}`).join('; ') + '.',
  },
];

// TODO(conteudo): aprovar missão, visão e valores com o engenheiro
// DRAFT proposal written from confirmed facts only (slogan, CREA-SP, vistoria, "proposta sem compromisso",
// after-sales support). It is NOT approved text: must be reviewed before the website launches.
export const missao =
  'Fazer engenharia em energia com projeto sob medida, instalação cuidadosa e suporte depois da obra, para que cada cliente tenha mais liberdade para produzir a própria energia.';

export const visao = 'Ser a empresa de engenharia em energia em que São Carlos e região mais confiam.';

export const valores: Valor[] = [
  {
    title: 'Rigor técnico',
    description: 'Projetos feitos por engenheiros, com responsabilidade técnica registrada no CREA-SP.',
  },
  {
    title: 'Cuidado',
    description: 'Atenção e carinho em cada instalação, do primeiro contato à entrega.',
  },
  {
    title: 'Sob medida',
    description: 'Cada obra é única, e o projeto é pensado para ela.',
  },
  {
    title: 'Transparência',
    description: 'Estimativas honestas, proposta sem compromisso e explicações em linguagem simples.',
  },
  {
    title: 'Presença depois da obra',
    description: 'O trabalho não termina na instalação: seguimos com suporte e manutenção.',
  },
];
