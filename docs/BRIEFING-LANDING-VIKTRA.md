# Briefing — Landing page Viktra (foco em conversão de leads)

> Documento para orientar o refactor e o desenvolvimento da landing page da Viktra.
> Ele resume uma conversa anterior (feita em outra conta) e **prevalece sobre os arquivos `AGENTS.md`,
> `CLAUDE.md` e `PROMPTS.md` antigos**, que foram escritos para uma versão mais institucional da página.
> Data de referência: novembro de 2026.

## Como usar este briefing

1. Leia tudo antes de agir. **Não escreva código ainda.**
2. Primeira entrega: um **plano curto** (ordem de trabalho, arquivos afetados, riscos) e a **lista de perguntas**
   que precisam de resposta antes de começar. A seção 13 já lista as pendências conhecidas.
3. Depois de aprovado o plano, trabalhe **uma seção por vez**, mobile-first, validando com `npm run build`.
4. Em dúvida sobre conteúdo, números, ofertas ou promessas: **pergunte**. Não invente.
5. Explique em poucas linhas o porquê de cada decisão técnica relevante.

---

## 1. Objetivo

**Vender instalação de sistemas de energia solar fotovoltaica.** A landing page existe para uma coisa:
**aumentar o número de conversões**, isto é, transformar visitantes em **leads qualificados**
(contato via WhatsApp ou formulário com o valor da conta de luz).

Tudo na página deve ser julgado por uma pergunta: *isso aproxima o visitante de pedir um orçamento?*
O que não ajuda, sai, encolhe ou vai para outro lugar.

## 2. Empresa

- **Viktra**, São Carlos–SP. Atua em **SP e GO** (mockup: "2 estados + de 20 cidades", a confirmar).
- Fundadores: Andrey Martins (CEO) e Ricardo Peixoto (CTO), engenheiros mecatrônicos pela USP.
- Serviços: energia solar (orçamento, vistoria técnica, projeto e aprovação, instalação), pós-venda
  (monitoramento, acionamento de seguros, central de dúvidas, equipe de manutenção, relatórios mensais),
  e secundariamente sistemas de bateria (off grid, híbrido, banco) e elétrica (automação, elétrica em geral,
  projetos elétricos).
- Slogan atual: "Liberdade é produzir a própria energia".
- Dados do mockup (**confirmar antes de publicar**): e-mail contato@viktra.com.br; WhatsApp (16) 98163-9383;
  Instagram @Viktra.sãocarlos; endereço João Ramalho 376, São Carlos–SP; CNPJ 28.401.566/0001-44;
  CREA-SP 5070790300; copyright do mockup diz "© 2021 Vector A tecnologia" (razão social a confirmar).

## 3. Público e canal principal: Instagram

**As pessoas vão chegar principalmente pelo Instagram** (link na bio, stickers de link em Stories e,
possivelmente, anúncios). Implicações:

- **Tráfego quase todo mobile**, dentro do **navegador interno do Instagram**. Testar sempre por lá
  (iOS e Android), não só no Chrome/Safari: o comportamento e a aparência podem mudar.
- **Intenção menor que a de busca**: a pessoa estava rolando o feed, não procurando "energia solar".
  A página precisa **capturar atenção em segundos** e dar um motivo imediato para continuar.
- **Coerência com o que levou o clique**: o título, as imagens e a oferta da landing devem casar com o
  post, o Story ou o anúncio que a pessoa viu.
- **Um link por origem**, com UTMs (`utm_source=instagram`, `utm_medium=bio|stories|ads`, `utm_campaign=...`),
  para medir o que funciona. Evitar mandar tráfego de campanha para a home genérica.
- **WhatsApp é o canal natural** no Brasil: o CTA principal e o secundário devem estar a um toque.
- Conteúdo **visual e escaneável**: frases curtas, fotos/vídeos reais de obras, rolagem curta até o primeiro CTA.
- Vale **testar uma variante com anúncio "Click-to-WhatsApp"** (anúncio que abre direto a conversa), comparando
  com o fluxo de landing. Há estudos favoráveis, mas o mais citado foi encomendado pela própria Meta; tratar
  como hipótese a testar, não como verdade.

## 4. Estado atual do projeto

- **Stack decidida: Astro + TypeScript strict**, CSS puro com variáveis e estilos escopados, hospedagem estática
  (Cloudflare Pages ou Netlify). O Vitor já usa Astro em outro projeto.
- **Mockup no Canva**, só desktop, em 9 imagens: hero com faixa de 5 etapas; "Além da instalação";
  "Outros produtos" (bateria e elétrica); "Onde estamos"; "Nossos clientes" (carrossel de depoimentos);
  "Conheça a Viktra" (fundadores e equipe); contato e dados da empresa; rodapé.
- O blog e as seções detalhadas serão **outro projeto** (provavelmente mesma stack); a landing só **linka** para ele
  (no rodapé, sem competir com o CTA).
- Já existe um conjunto de instruções para agentes (`AGENTS.md` com `CLAUDE.md` importando-o) e uma sequência de
  prompts por seção, **feitos para a versão institucional**. Precisam ser **revisados** conforme este briefing.
- Ambiente de dev do Vitor: Linux, VSCodium (Open VSX). O fluxo agêntico planejado usa o Claude Code.

## 5. Decisões de design já tomadas

- Cores base: **`#0e1e48`** (azul-marinho), **`#fc4f00`** (laranja), **`#f7f7f7`** (fundo claro). Definir como
  variáveis CSS; nunca usar hex solto nos componentes.
- Fontes (confirmar no Canva): **Oswald** (títulos, caixa alta) e **Montserrat** (texto), auto-hospedadas via
  `@fontsource`.
- Estilo: blocos retos, faixas laranja, sublinhado laranja sob títulos, cartões laranja com ícone branco, bloco
  "ECONOMIA" em azul-marinho, fundo claro com textura de papel (opcional; não pode pesar).
- **Contraste (valores aproximados):** azul-marinho sobre `#f7f7f7` ≈ 15:1; azul-marinho sobre laranja ≈ 4,8:1;
  laranja sobre azul-marinho ≈ 4,8:1; **branco sobre laranja ≈ 3,4:1 (só texto grande e ícones)**; laranja sobre
  `#f7f7f7` ≈ 3,1:1 (só elementos grandes/decorativos). Verificar com um medidor de contraste.
- Mobile-first, texto alinhado à esquerda no mobile, alvos de toque ≥ 44×44px.
- Metas de performance: Lighthouse mobile ≥ 95, LCP < 2,5s, CLS ≈ 0. Imagem do hero `eager` +
  `fetchpriority="high"`; demais `lazy`; imagens via `astro:assets`; ícones/logo em SVG; **nenhum texto dentro de imagem**.

## 6. Diagnóstico e nova direção

O mockup atual é **institucional e difuso**: "Conheça a Viktra", "Outros produtos" e "Onde estamos" respondem
a "quem somos", enquanto o visitante do Instagram quer saber **"quanto eu economizo e como peço orçamento?"**.
A nova direção: **uma meta, um CTA principal, sem distrações**.

### Estrutura proposta (ordem na página)

| # | Seção | Função | Relação com o mockup |
|---|---|---|---|
| 1 | **Hero** | Promessa de economia + CTA para a calculadora + botão de WhatsApp | Slogan vira apoio; título fala de benefício |
| 2 | **Calculadora de economia** | Capturar lead entregando valor primeiro | **Nova**, é o centro da página |
| 3 | **Como funciona** | Tirar o medo do processo (etapas com prazos) | Reaproveita a faixa de 5 etapas |
| 4 | **Prova social** | Obras reais, depoimentos, avaliações | Depoimentos sobem; ganham dados reais |
| 5 | **Garantia e pós-venda** | Justificar a escolha da Viktra | Reaproveita "Além da instalação" |
| 6 | **FAQ** | Quebrar objeções e ajudar no SEO | **Nova** |
| 7 | **CTA final + contato** | Última chance de converter | Formulário curto + WhatsApp + dados |

**Sai ou encolhe:** "Outros produtos" (vira uma faixa pequena "também fazemos" ou vai para outra página);
"Conheça a Viktra" e fundadores (viram bloco curto de credibilidade: engenheiros USP, CREA-SP, tempo de mercado);
"Onde estamos" (vira uma linha "atendemos SP e GO" + cidades com obras reais); link do blog (só no rodapé).

### Princípios de copy e conversão

- **Título com benefício**, em linguagem simples, ex.: "Reduza sua conta de luz com energia solar em [cidade]".
  Só prometer percentuais que a Viktra consiga **sustentar com obras reais**.
- **CTA principal:** "Simular minha economia". **CTA secundário:** WhatsApp. Repetidos ao longo da página;
  **barra fixa de CTA no mobile** com WhatsApp.
- **Formulário curto:** nome + WhatsApp (o valor da conta já vem da calculadora).
- **Prova local e concreta:** obras com cidade, potência (kWp) e economia declaradas; CREA-SP, CNPJ, anos de
  mercado; depoimentos com **autorização** de foto e nome; avaliações do Google; garantias claras.
- **Etapas com prazos** reais ("vistoria em X dias", "homologação em Y").
- **FAQ** com objeções reais: Fio B ("taxa do sol"), dia nublado, tipo de telhado, prazo de homologação,
  financiamento, manutenção, garantia.
- Se houver **financiamento**, mostrar parcela estimada vs economia (clareza sobre o custo é a principal barreira
  do solar residencial). Só incluir se a Viktra de fato oferecer.
- **Velocidade** é parte da conversão: páginas rápidas convertem melhor, e o público do Instagram está em 4G/5G
  variável.

## 7. Calculadora de economia (peça central)

**Fluxo:**
1. Entradas mínimas: **valor médio da conta de luz (R$)**, **estado/cidade** (SP ou GO) e **tipo de ligação**
   (mono, bi ou trifásico). Mais campos derrubam a conversão.
2. Mostrar a **estimativa antes de pedir contato**: economia mensal e anual, potência sugerida (kWp), número
   aproximado de painéis e prazo de retorno (payback), **em faixas** (ex.: "de R$ X a R$ Y"), não em número único.
3. Só então: "Quer a proposta detalhada? Receba pelo WhatsApp" → nome + WhatsApp. O lead chega com a conta
   informada, portanto mais qualificado.

**Lógica (resumo, a ser calibrada pela engenharia):**
- consumo (kWh/mês) = conta ÷ tarifa da distribuidora
- potência (kWp) ≈ consumo ÷ (horas de sol pleno × 30 × eficiência do sistema, na faixa de 0,75–0,8)
- economia = energia compensada × tarifa − **custo de disponibilidade** (30/50/100 kWh conforme mono/bi/tri)
  − **parcela do Fio B** sobre a energia compensada
- todos os parâmetros (tarifa por distribuidora de SP e GO, insolação por região, preço por kWp, eficiência,
  reajuste anual de tarifa) ficam em **um arquivo de configuração** (`src/data/`), editável pela Viktra, sem mexer
  em componentes.

**Fio B (Lei 14.300/2022): não pode ser ignorado.** Para sistemas sem direito adquirido, a cobrança sobre a energia
compensada é gradual: **60% em 2026, 75% em 2027, 90% em 2028**; para 2029, fontes divergem (100% em umas, nova
regra da ANEEL em outras). Quem teve o sistema homologado antes de 7/1/2023 tem direito adquirido. A energia
consumida no mesmo instante da geração (autoconsumo simultâneo) não paga Fio B. Uma calculadora que ignora isso
**promete demais** (em um exemplo, o payback passa de 4,9 para 5,6 anos). Posicionamento sugerido:
**"simulação honesta, com Fio B incluso"**, porque há muito ceticismo no mercado após casos de economia menor que
a prometida.

**Cuidados:**
- A estimativa é **aproximada**: avisar claramente que a proposta final depende de vistoria e projeto.
- A engenharia da Viktra deve **validar o modelo com 5–10 propostas reais** antes da publicação.
- Calcular tudo no navegador (sem backend). Guardar o lead só quando a pessoa envia o contato.
- Acessível por teclado, com rótulos, mensagens de erro claras e teclado numérico no mobile.

## 8. Ofertas e urgência (desconto por tempo limitado)

Urgência real aumenta a conversão, mas **no Brasil urgência falsa é risco jurídico**: o CDC proíbe publicidade
enganosa, inclusive por omissão (art. 37); a oferta divulgada com precisão **vincula** o fornecedor (arts. 30 e 35);
há entendimento recente de que desconto que omite o prazo limitado é propaganda enganosa. Regras para a página:

- Toda oferta tem **data final e condições escritas** na própria página (ou em link claro).
- **Prazo fixo**, nunca temporizador que reinicia ao recarregar.
- Preferir **bônus a % de desconto** (vistoria técnica gratuita, monitoramento por 12 meses etc.): protegem a margem.
- **Validade da proposta** (ex.: "preços garantidos por 7 dias") é legítima.
- **Vagas limitadas de vistoria** só se a capacidade for realmente limitada.
- **Não usar** "instale antes de janeiro por causa do Fio B" sem confirmação da engenharia: pelas fontes consultadas,
  o percentual sobe por ano-calendário para todos os sem direito adquirido, então instalar em dezembro não trava o
  percentual de 2026.
- A oferta vem de `src/data/` (título, descrição, data final, condições, link para o regulamento), para a Viktra
  poder ligar/desligar sem mexer em código; quando a data passa, a oferta some do build ou da tela.
- Uma campanha de fim de ano com data real é uma boa oportunidade para testar.

## 9. Mudanças técnicas em relação às instruções antigas

- A regra "zero JavaScript por padrão" continua, com **exceções justificadas**: calculadora, formulário e
  eventos de medição. Componentes leves, sem framework (JS vanilla/Astro), com `<noscript>` e fallback para
  WhatsApp.
- Novo `src/data/` com: configuração da calculadora, oferta vigente, dados da empresa (`site.ts`), FAQ,
  depoimentos e obras (arrays tipados), links de blog, WhatsApp e redes.
- Novas seções/componentes: `Hero` de conversão, `Calculadora`, `ComoFunciona`, `ProvaSocial`, `PosVenda`,
  `FAQ`, `LeadForm`, `CtaFinal`, `StickyCta` (mobile).
- **Tratamento do navegador interno do Instagram:** testar lá; evitar `window.open`, pop-ups e dependências de
  recursos que falham em webviews; garantir que links `wa.me` e `tel:` abram corretamente (testar iOS e Android);
  considerar um aviso discreto "abrir no navegador" só se algum recurso falhar de fato.
- SEO continua obrigatório (a página também deve ser encontrada por busca local): `lang="pt-BR"`, title e description
  únicos, canonical, Open Graph (**o preview ao compartilhar o link por DM/Stories importa**), JSON-LD
  `LocalBusiness`/`Organization`, FAQ com marcação adequada, sitemap, robots, um único `h1`, `alt` correto.
- **Back-end do lead:** decidir para onde vai o formulário (planilha, CRM, e-mail, Make/Zapier, serviço de formulários).
  Mesmo com o formulário, o **botão de WhatsApp** deve funcionar sem ele.

## 10. Medição (sem isso não há otimização)

Eventos mínimos: visualização do hero, **início da calculadora**, **resultado visto**, **lead enviado**,
**clique no WhatsApp**, clique no telefone/e-mail, clique no link do blog. Capturar UTMs e gravar junto do lead.

- Preferir analytics **sem cookies** (ex.: Plausible, Umami) para simplificar a LGPD; se usar Meta Pixel/Google Ads,
  incluir aviso de cookies/consentimento adequado.
- Com pouco tráfego, **A/B test não dá resultado estatístico**: comparar períodos e testar mudanças grandes, uma por vez.
- Benchmarks (de blogs de marketing dos EUA, usar como direção, não como meta): páginas de solar convertem
  ~1–2% em média; otimizadas chegam a 6–9%. A meta real da Viktra deve ser definida com os primeiros dados.

## 11. LGPD e conformidade

- Aviso de finalidade e link para a **política de privacidade** junto ao formulário; consentimento **não pré-marcado**.
- Coletar o mínimo necessário (nome, WhatsApp, valor da conta, cidade).
- Fotos e depoimentos de clientes e da equipe só com **autorização**.
- Prazos de resposta e uso do contato descritos de forma honesta ("vamos te chamar no WhatsApp em até X").
- **Operação:** responder os leads em minutos pesa tanto quanto a página; definir quem responde e como.

## 12. Problemas de conteúdo do mockup (corrigir ao implementar)

- Erros de texto: "A PROBRIA ENERGIA" (própria), "Direiros" (Direitos), "Eletrica" e "Projetos Eletricos" (acentos),
  "Vector A tecnologia" (confirmar razão social), "© 2021" (atualizar o ano automaticamente).
- Placeholders que **não podem ir ao ar**: textos iguais repetidos em bateria/elétrica, "Monitoramento em um frase"
  (4×), depoimento "aaaa…", 8 quadrados vermelhos esperando logos.
- O número de WhatsApp aparece duas vezes: confirmar se há um ou dois números.
- Texto justificado do mockup não funciona bem no mobile; alinhar à esquerda.
- Os PNGs do mockup têm texto embutido: precisamos de **imagens exportadas separadas** (fotos, logo em SVG, ícones em SVG).
- Marcar o que faltar como `TODO(conteudo): descrição` no código e listar no fim de cada tarefa.

## 13. Pendências e perguntas em aberto (responder antes de implementar)

1. **Oferta real:** qual bônus ou desconto a Viktra consegue sustentar? Data final e regras?
2. **Tráfego:** só link na bio e Stories orgânicos, ou também anúncios pagos? (Define medição e variações.)
3. **Parâmetros da calculadora:** tarifa por distribuidora (SP e GO), insolação, preço médio por kWp, financiamento.
4. **Prova social real:** número de obras, kWp instalados, cidades, anos de mercado, depoimentos autorizados,
   fotos de obras, avaliações do Google.
5. **Dados:** razão social, WhatsApp único ou dois, horário de atendimento, domínio, URL do blog.
6. **Destino do lead:** planilha, CRM ou outro? Quem responde e em quanto tempo?
7. **Segmentos:** residencial apenas, ou também comercial/rural (páginas e CTAs diferentes)?
8. **Fontes finais** do Canva e logo em SVG; existe versão mobile do mockup?

## 14. Ordem de trabalho sugerida

1. Revisar `AGENTS.md`/`CLAUDE.md` e a sequência de prompts conforme este briefing.
2. Fundação: tokens, fontes, `BaseLayout` com SEO, `src/data/`, config de eventos.
3. Hero de conversão + CTA fixo no mobile.
4. Calculadora (com a engenharia validando a lógica e os parâmetros).
5. Formulário de lead + integração de destino + eventos de medição.
6. Como funciona, prova social, pós-venda, FAQ, CTA final.
7. Oferta com data (com regras visíveis).
8. SEO final, Open Graph, JSON-LD, sitemap.
9. Auditoria: Lighthouse mobile, 320/390/768/1024px, **teste dentro do navegador do Instagram (iOS e Android)**,
   contraste, teclado e LGPD.
10. Deploy, Search Console, Google Meu Negócio e primeiras medições.

## 15. Níveis de confiança das informações deste briefing

- **Sólido:** objetivo, canal (Instagram), stack, cores, estrutura proposta, regras do CDC citadas, necessidade
  de incluir o Fio B no cálculo.
- **A validar:** cronograma do Fio B (especialmente 2029) e regra de direito adquirido, **antes de usar qualquer
  afirmação sobre ele no site**; fórmulas e parâmetros da calculadora (engenharia da Viktra); o comportamento exato
  de cada recurso no navegador interno do Instagram (testar).
- **Direção, não promessa:** números de conversão e estudos de mercado (vêm de blogs e fornecedores de ferramentas,
  muitos do mercado norte-americano).
