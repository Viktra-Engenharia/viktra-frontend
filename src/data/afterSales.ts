export interface AfterSalesTile {
  title: string;
  /** Short items shown as a hairline list inside the tile. */
  items: string[];
  /** Flip tile: support icon on the front, the support contact (photo + WhatsApp) on the back. */
  support?: boolean;
}

// After-sales services, grouped into service tiles (DESIGN §7). Labels come from the approved mockup list.
export const afterSalesTiles: AfterSalesTile[] = [
  { title: 'Monitoramento', items: ['Monitoramento do sistema', 'Relatórios mensais'] },
  { title: 'Manutenção', items: ['Equipe de manutenção', 'Acionamento de seguros'] },
  { title: 'Suporte', items: ['Canal de dúvidas', 'Acompanhamento personalizado'], support: true },
];

// Confirmed 2026-11-30 (same terms as the "Qual é a garantia?" FAQ answer); keep both in sync.
export const warranties: { label: string; term: string }[] = [
  { label: 'Painéis', term: '15 anos de produto e 30 anos de desempenho' },
  { label: 'Microinversor', term: '12 anos' },
  { label: 'Instalação Viktra', term: '1 ano' },
];

/** Secondary services, shown in the small "também fazemos" row. */
export const otherServices: { label: string; detail: string }[] = [
  { label: 'Sistemas de bateria', detail: 'Off grid, híbrido e banco de baterias' },
  { label: 'Elétrica em geral', detail: 'Automação, instalações e projetos elétricos' },
];
