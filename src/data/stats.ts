export interface Stat {
  /** Display value, already formatted (e.g. "+150", "2"). */
  value: string;
  /** Short uppercase label (pt-BR). */
  label: string;
}

// Numbers for the stats bar under the hero. Only real, confirmed numbers; the bar is hidden while empty.
// TODO(conteudo): confirmar com a Viktra (o conceito usa placeholders: "+150 projetos entregues",
// "2 estados", "+20 cidades", "100% equipe própria"). Não publicar nenhum sem confirmação.
export const stats: Stat[] = [];
