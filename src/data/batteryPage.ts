// Content for /energia-solar-com-bateria-sao-carlos/. Lorem = not delivered yet.
// TODO(conteudo): replace every lorem string (videos, steps, warranties, meta description).
import { steps as solarSteps, type Step } from './steps';
import { otherServices as allServices } from './afterSales';

const short = 'Lorem ipsum dolor sit amet';
const long =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';

export const meta = {
  title: 'Energia Solar com Bateria em São Carlos | Viktra',
  description: long,
};

export const hero = {
  eyebrow: 'Energia solar com bateria em São Carlos',
  lines: [{ text: 'Faltou luz? ' }, { text: 'O essencial ' }, { text: 'continua ' }, { text: '', highlight: 'ligado.' }],
  lead: 'Gere sua energia no telhado e, quando a rede cair, a bateria mantém o essencial funcionando.',
  secondary: { href: '#videos', label: 'Assistir aos vídeos' },
};

export const videos = Array.from({ length: 3 }, () => ({ title: short, description: long }));

// Same process as solar; only the descriptions are pending.
export const steps: Step[] = solarSteps.map((step) => ({ ...step, description: long }));

export const afterSales = {
  intro: long,
  warranties: Array.from({ length: 3 }, () => ({ label: 'Lorem ipsum', term: 'dolor sit amet' })),
  // The battery row would advertise this very page under "Também fazemos".
  otherServices: allServices.filter((service) => service.label !== 'Sistemas de bateria'),
};

// Text written by Andrey (2026-12-22). A blank line in an answer starts a new paragraph.
export const faqItems = [
  {
    question: 'O que é um sistema de energia solar híbrido?',
    answer:
      'É um sistema que integra geração solar, armazenamento em baterias e fornecimento da rede elétrica. Essa combinação permite gerenciar de forma inteligente quando gerar, armazenar e utilizar energia, proporcionando maior autonomia e segurança energética.',
  },
  {
    question: 'Energia solar com bateria vale a pena?',
    answer:
      'Sim, especialmente para quem busca maior independência energética, proteção contra interrupções no fornecimento e controle sobre os gastos com energia.\n\nO dimensionamento ideal depende do perfil de consumo, das necessidades de autonomia e das características do imóvel.',
  },
  {
    question: 'Já tenho energia solar. Posso adicionar baterias?',
    answer:
      'Sim, em muitos casos é possível modernizar um sistema existente sem substituir os painéis solares.\n\nA Viktra avalia os equipamentos instalados e identifica a melhor solução para integrar o armazenamento de energia.',
  },
  {
    question: 'Meu sistema continuará funcionando se faltar energia da concessionária?',
    answer:
      'Sim, desde que seja projetado com a função de backup.\n\nDiferentemente dos sistemas solares convencionais, um sistema híbrido com essa funcionalidade permite manter os equipamentos selecionados em funcionamento durante uma interrupção da rede elétrica.',
  },
  {
    question: 'Os painéis solares continuam gerando energia durante uma falta de energia?',
    answer:
      'Sim, quando o sistema é projetado para essa finalidade. Durante o dia, a geração solar pode alimentar os equipamentos e recarregar as baterias, ampliando a autonomia do imóvel.',
  },
  {
    question: 'Por quanto tempo as baterias conseguem fornecer energia?',
    answer:
      'A autonomia depende da capacidade de armazenamento e dos equipamentos em funcionamento.\n\nPor exemplo, uma capacidade útil de 5 kWh pode alimentar uma carga constante de 500 W por aproximadamente 10 horas, desconsiderando perdas do sistema.',
  },
  {
    question: 'Posso manter toda a minha casa funcionando, inclusive ar-condicionado e chuveiro?',
    answer:
      'Sim. É possível desenvolver projetos tanto para atender equipamentos essenciais quanto para alimentar todo o imóvel.\n\nEquipamentos de maior potência, como chuveiros elétricos e aparelhos de ar-condicionado, exigem um dimensionamento específico do inversor e das baterias.',
  },
  {
    question: 'Preciso modificar a instalação elétrica do meu imóvel?',
    answer:
      'Depende das características da instalação existente e da solução desejada. Em alguns casos, são necessárias adequações no quadro elétrico, nas proteções ou na distribuição dos circuitos.\n\nEssas necessidades são identificadas durante a avaliação técnica.',
  },
  {
    question: 'Posso começar com poucas baterias e ampliar o sistema futuramente?',
    answer:
      'Sim. Existem soluções modulares que permitem ampliar a capacidade de armazenamento conforme a necessidade, respeitando a compatibilidade e os limites técnicos dos equipamentos.',
  },
  {
    question: 'Posso utilizar as baterias nos horários em que a energia é mais cara?',
    answer:
      'Sim. Sistemas compatíveis permitem programar horários de carregamento e descarregamento das baterias.\n\nIsso possibilita desenvolver estratégias de consumo mais eficientes, especialmente em modalidades tarifárias que apresentam diferentes valores de energia ao longo do dia.',
  },
  {
    question: 'Qual é a diferença entre um sistema on-grid, off-grid e híbrido?',
    systems: [
      {
        name: 'On-grid',
        text: 'Conectado à rede elétrica e normalmente sem armazenamento. Não oferece backup durante interrupções.',
        grid: true,
      },
      {
        name: 'Off-grid',
        text: 'Independente da rede elétrica, utilizando geração própria e, normalmente, armazenamento em baterias.',
        battery: true,
      },
      {
        name: 'Híbrido',
        text: 'Integra geração solar, rede elétrica e armazenamento, permitindo maior flexibilidade na gestão da energia.',
        grid: true,
        battery: true,
      },
    ],
  },
  {
    question: 'Qual é a vida útil das baterias?',
    answer:
      'A vida útil depende da tecnologia utilizada, dos ciclos de carregamento e descarregamento, da temperatura e das condições de operação.\n\nA Viktra seleciona equipamentos considerando durabilidade, segurança e desempenho ao longo dos anos.',
  },
  {
    question: 'Qual é a garantia do sistema?',
    answer:
      'Os equipamentos possuem garantias específicas de seus respectivos fabricantes. Os prazos e condições de garantia dos painéis, inversores, baterias e serviços de instalação são apresentados na proposta comercial.',
  },
  {
    question: 'Quanto custa um sistema de energia solar híbrido?',
    answer:
      'Cada projeto possui características diferentes. O investimento depende da potência necessária, da capacidade de armazenamento, da autonomia desejada e da infraestrutura elétrica existente.\n\nA Viktra desenvolve soluções personalizadas para que você invista em um sistema adequado às suas necessidades.',
  },
];

export const faqIntro = 'Sistemas híbridos Viktra: geração solar, bateria e rede elétrica.';

export const finalCta = {
  title: 'Quanto de autonomia você precisa?',
  text: 'Cada imóvel possui uma realidade energética diferente. Desenvolvemos o sistema adequado ao seu consumo, às suas prioridades e aos seus objetivos.',
  whatsapp: {
    label: 'Solicitar avaliação personalizada',
    message: 'Olá! Quero uma avaliação personalizada de energia solar com bateria.',
  },
};

export const whatsappMessages = {
  hero: 'Olá! Vi o site da Viktra e quero um orçamento de energia solar com bateria.',
  videos: 'Olá! Vi os vídeos sobre energia solar com bateria e quero um orçamento.',
  'how-it-works': 'Olá! Quero entender como funciona a instalação de energia solar com bateria.',
  'social-proof': 'Olá! Vi as obras da Viktra e quero um orçamento de energia solar com bateria.',
};
