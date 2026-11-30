export interface AfterSalesTile {
  title: string;
  /** Short items shown as a hairline list inside the tile. */
  items: string[];
}

// After-sales services, grouped into service tiles (DESIGN §7). Labels come from the approved mockup list.
export const afterSalesTiles: AfterSalesTile[] = [
  { title: 'Monitoramento', items: ['Monitoramento do sistema', 'Relatórios mensais'] },
  { title: 'Manutenção', items: ['Equipe de manutenção', 'Acionamento de seguros'] },
  { title: 'Suporte', items: ['Central de dúvidas'] },
];

// TODO(conteudo): garantias reais (equipamentos e instalação) com prazos; o bloco "Garantia" só aparece
// em produção quando esta lista tiver itens confirmados.
export const warranties: { label: string; term: string }[] = [];

/** Secondary services, shown in the small "também fazemos" row. */
export const otherServices: { label: string; detail: string }[] = [
  { label: 'Sistemas de bateria', detail: 'Off grid, híbrido e banco de baterias' },
  { label: 'Elétrica em geral', detail: 'Automação, instalações e projetos elétricos' },
];
