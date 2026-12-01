---
# MODELO DE POST. Copie este arquivo para src/content/blog/<slug-do-post>.md (o nome do arquivo vira a URL:
# /blog/<slug-do-post>/; sem "_" no começo), preencha tudo e troque `draft` para false. Este modelo não
# aparece no site: arquivos que começam com "_" são ignorados pelo blog.

# title: título do artigo (vira o h1). Escrito como a pessoa pergunta; palavra-chave principal no começo.
title: "TODO(conteudo): título com a palavra-chave principal"

# seoTitle: opcional. Título da aba e do Google (até 60 caracteres; o build recusa mais). Sem ele, usa `title`.
# Use quando o `title` passar de 60 caracteres. Termine com " | Viktra" se couber.
seoTitle: "TODO(conteudo): título curto para o Google | Viktra"

# description: meta description e resumo nos cards. Até 160 caracteres (o build recusa mais que isso).
# Responda a busca em uma frase, com a palavra-chave, e convide para ler.
description: "TODO(conteudo): resumo de uma ou duas frases que responde a dúvida do leitor (até 160 caracteres)."

# keyword: a frase de busca principal do post (ex.: "quanto custa energia solar em São Carlos").
# Deve aparecer no title, na description, na primeira frase do texto e em pelo menos um "##".
keyword: "TODO(conteudo): palavra-chave principal"

# resumo: "Resposta rápida" no topo do artigo. 2 a 5 frases curtas que respondem a busca sozinhas
# (é o trecho que o Google costuma destacar). Sem números que a Viktra não comprove.
resumo:
  - "TODO(conteudo): resposta direta em uma frase."
  - "TODO(conteudo): segundo ponto essencial."

# pubDate: data de publicação (AAAA-MM-DD). Troque pela data real.
pubDate: 2026-01-01

# updatedDate: opcional. Preencha (AAAA-MM-DD) quando revisar o artigo; descomente a linha.
# updatedDate: 2026-01-01

# autor: opcional. Nome de quem assina. Sem autor, o artigo não mostra nome (o JSON-LD usa a Viktra).
# autor: "TODO(conteudo): nome de quem assina"

# tags: as categorias do blog. Cada tag vira uma página /blog/categoria/<tag>/ e um filtro no topo do blog.
# Use 1 ou 2 por post, sempre com o mesmo nome (ex.: sempre "Regras", nunca "regra" e "Regras" juntos).
# A primeira tag aparece como categoria nos cards.
tags:
  - "TODO(conteudo): categoria"

# cover + coverAlt + coverCredito: imagem de capa (todo post deve ter uma). REGRAS: coverAlt é obrigatório
# e descreve a foto de verdade (o que se vê), nunca texto genérico. Use foto real da Viktra (autorizada) ou
# foto livre de direitos (Pexels ou Unsplash, licença gratuita para uso comercial). Nada de texto dentro da
# imagem, marcas em destaque ou rostos reconhecíveis. Para foto de banco de imagens, preencha coverCredito
# com o autor e o link da página da foto. Arquivo em src/assets/blog/<slug>.jpg, paisagem, ~1600px de largura.
cover: ../../assets/blog/TODO-arquivo.jpg
coverAlt: "TODO(conteudo): descrição objetiva da foto"
coverCredito:
  autor: "TODO(conteudo): nome do fotógrafo"
  fonte: "Pexels"
  url: "https://www.pexels.com/photo/TODO"

# faq: opcional. Cada item vira uma pergunta em "Perguntas frequentes" no fim do artigo e entra no
# JSON-LD (FAQPage). Escreva só perguntas reais de clientes e respostas confirmadas pela engenharia.
faq:
  - pergunta: "TODO(conteudo): pergunta real de cliente?"
    resposta: "TODO(conteudo): resposta curta, direta e verdadeira."

# fontes: links públicos que comprovam cada regra, norma ou número geral citado no texto (ANEEL, leis,
# INMETRO, ABNT, distribuidora, CRESESB...). Aparecem em "Fontes" no fim do artigo e no JSON-LD.
fontes:
  - titulo: "TODO(conteudo): nome da fonte (órgão, documento)"
    url: "https://www.gov.br/aneel/"

# draft: true esconde o post do site publicado. Troque para false só quando o texto estiver completo,
# sem nenhum TODO(conteudo) restante.
draft: true
---

<!--
ESTRUTURA PARA SEO. O título (h1) vem do campo `title`: não escreva "# Título" aqui.
Comece direto no texto e use "##" para seções e "###" para subseções, sem pular níveis.
Apague estes comentários e substitua cada TODO(conteudo) por conteúdo real. Não invente números,
prazos, preços nem economias: só afirme o que a Viktra consegue comprovar.
-->

TODO(conteudo): Introdução de 2 a 3 linhas que respondem direto a dúvida que levou a pessoa a buscar este assunto, com a palavra-chave na primeira frase. Quem lê só estas linhas já deve sair com a resposta principal.

<!-- "Resposta rápida" (campo `resumo`) e o índice "Neste artigo" (a partir de 3 seções "##") aparecem
automaticamente acima do texto. Use títulos "##" escritos como perguntas: viram o índice e links diretos. -->

## TODO(conteudo): Primeira seção (use a pergunta que o leitor faria)

TODO(conteudo): Parágrafo curto (3 a 4 linhas) explicando o ponto. Uma ideia por parágrafo, em linguagem simples.

### TODO(conteudo): Subseção, se precisar detalhar

TODO(conteudo): Detalhe da subseção. Use "###" só dentro de um "##".

## TODO(conteudo): Segunda seção com lista

Use uma lista quando houver passos ou itens comparáveis:

- TODO(conteudo): primeiro item
- TODO(conteudo): segundo item
- TODO(conteudo): terceiro item

<!-- IMAGEM: para inserir uma imagem no meio do texto, coloque o arquivo em src/assets/blog/ e use
![descrição objetiva do que aparece na foto](../../assets/blog/TODO-arquivo.jpg)
Todo arquivo de imagem precisa de texto alternativo real. Só fotos reais e autorizadas. -->

## TODO(conteudo): Terceira seção com link interno

TODO(conteudo): Parágrafo que leva ao serviço. Exemplo de link interno, com texto descritivo: conheça nosso serviço de [instalação de energia solar](/servicos/energia-solar/).

<!-- PERGUNTAS FREQUENTES: não crie esta seção no corpo. As perguntas do campo `faq` do frontmatter
aparecem automaticamente abaixo do texto, sob o título "Perguntas frequentes". -->

## TODO(conteudo): Fechamento

TODO(conteudo): Parágrafo final que resume a resposta e convida a pessoa a tirar dúvidas ou pedir um orçamento sem compromisso pelo WhatsApp. O botão de WhatsApp aparece automaticamente logo abaixo do artigo.
