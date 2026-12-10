# tema-bossa

O Bossa é o tema de moda feminina da vitrine nova da Yampi. A plataforma da Yampi monta o modelo de cada página
com o núcleo (`@yampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o uso; este
arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o card e as grades de produto (`card.tsx`), a
  vitrine que a categoria, a coleção e a busca dividem (`listing.tsx`), o que mais de uma seção usa (`shared.tsx`:
  a arte sem foto, a tabela de medidas, a economia e as condições de pagamento), os traçados dos ícones
  (`icons.ts`), o código do navegador e as ilhas (`client.tsx`) e os substitutos de `next/*` (`shims/`).
- `styles/`: as fontes (`fonts.css`) e um CSS só (`theme.css`), com os tokens em `:root`.
- `public/`: fontes, ícones, as miniaturas das opções do editor (`editor/`) e as imagens do catálogo, servidos em
  `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@yampi/store-components`, use só as peças de comportamento
   (preço, selos, nota, carrinho, compra rápida, variação, filtros, contagem, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@yampi/store-components` e `@yampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu, busca, filtros, ordenação, guia de medidas,
   zoom das fotos do mosaico e os pontos do look são popover; abas são rádios; carrosséis são scroll-snap, com
   setas e marcadores do próprio CSS (`::scroll-button`, `::scroll-marker`) onde o navegador tem; a barra de compra
   fixa aparece por animação ligada à rolagem. Uma ilha é um componente `'use client'`, exportado pelo nome, com
   duas pontas que usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento.
5. **Cor só pelos tokens.** As configurações globais escrevem `--c-*` em `:root`; as seções usam os tokens de
   contexto (`--bg`, `--fg`, `--fg-2`, `--line`, `--tint`, `--pop`, `--pop-ink`, `--btn`, `--buy`, `--photo`), que
   o esquema de cores (`data-scheme`: fundo, superfície, destaque, apoio, selo de oferta ou contraste) de cada seção
   troca. `--pop` é o detalhe de cor (pontos, ícones, números) e `--pop-ink`, o texto pequeno em destaque, com
   contraste AA. `--panel` é o fundo dos painéis dentro da seção (balão de depoimento, tabela de medidas): a
   superfície no esquema "fundo" e, nos outros, o próprio fundo, pelo `var(--panel, var(--bg))`. Cor fixa no CSS,
   só no que fica sobre foto.
6. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
7. **Os presets trazem todas as cores e todos os estilos.** Uma configuração que um preset muda e outro não
   deixaria a loja com a do preset anterior ao trocar. Por isso os estilos (cabeçalho, banner, categorias, card,
   produto, filtros, carrinho, rodapé e landing page) moram nas configurações globais, e não nas seções: preset só
   muda o que é global. Os textos globais (carrinho vazio, garantias da landing page) ficam de fora dos presets.
8. **Ícone novo** entra com o traçado em `src/icons.ts`, o SVG com o mesmo traçado em `public/icons/` (é o que o
   editor mostra) e a opção nos `schema.json` que escolhem ícone.
9. **Fonte nova** entra em `woff2`, só latin e latin-ext, em `public/fonts/`, com o `@font-face`, a fonte de
   reserva com as métricas ajustadas em `styles/fonts.css` e a opção em `font_heading` e `font_body`. O
   `src/index.tsx` pré-carrega a fonte do texto. Antes de escolher uma fonte de títulos, confira o circunflexo e
   o til ("você ê ã ç ÇÃO"). Os títulos têm entrelinha de 1,22: com menos, em maiúsculas, a cedilha de uma linha
   encosta no til da linha de baixo ("PROMOÇÃO / DE VERÃO").
10. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
    confere o formato.
11. **Um CSS só,** sem framework: a plataforma o embute em toda página, e cada regra pesa em todas elas. O que se
    repete tem uma regra só: a pílula com contorno, o adesivo em estrela, o círculo de destaque, a base dos
    painéis e a caixa das fotos; o tamanho do ícone vem de `--icon`.
12. **Número do lojista não se passa por dado da loja.** Seção com número, prazo ou ranking que o lojista escreve
    leva `manual` no schema (Código de Defesa do Consumidor, art. 37) e não mostra nada disso por padrão. Sempre
    que existir, use o dado real: estoque, nota, parcelas, desconto no Pix, cashback, faixas de desconto.

## Dados do card e da página de produto

- O card recebe o que a busca da Yampi devolve: fotos, preço (com o Pix e, na vitrine, as parcelas), selos, nota,
  `sku_id`, `has_variations` e `blocked_sale`. Não vêm variações, cores nem estoque: o card não mostra amostras de
  cor, tamanhos nem "últimas unidades". A compra rápida põe na sacola o produto sem variação; o com variação leva à
  página dele ("Comprar").
- O preço no Pix só aparece com desconto de verdade (`payment()` em `src/shared.tsx`); sem ele, as parcelas.
- A economia ("Você economiza", `Saving`) só aparece com todos os SKUs no mesmo preço: com preços diferentes, ela
  mudaria com a variação escolhida.
- A barra de oferta e os números de prova social leem as condições da loja (`storeTerms`): desconto no Pix e
  parcelas sem juros.

## Página de produto

- A configuração global "Layout da página de produto" (`product_layout`) escolhe entre o mosaico (fotos em duas
  colunas, empilhadas quando são até duas, e a compra fixa ao lado), a foto grande com miniaturas (a galeria da
  `ProductView`) e o palco (fotos lado a lado de ponta a ponta, informações embaixo). No celular, o mosaico e o
  palco viram um carrossel de tela cheia com o contador "1/5" em cada foto. "Lado da compra" e "Miniaturas"
  completam o layout.
- No mosaico e no palco, as fotos são do tema (`Photos`, em `sections/product-main/`) e a galeria da
  `ProductView` fica escondida, com o mesmo `sizes` da primeira foto, para o navegador baixá-la uma vez só. Cada
  foto abre ampliada num popover.
- Os filhos da `ProductView` chegam dentro do `<yampi-slot>` da ilha. A ordem do bloco de compra (preço, economia,
  variações, guia de medidas, estoque, botão, garantias, detalhes) é feita no CSS por classe, com `order`, e não
  com `>`.
- O guia de medidas aparece nos produtos com uma variação de tamanho ou numeração; a tabela é do lojista, nos
  campos da seção do produto. A seção "Tabela de medidas" mostra a mesma tabela aberta, na página.
- A descrição e os detalhes têm dois layouts, no campo "Descrição e detalhes" (`info_layout`) da seção do
  produto: acordeão ou abas, como na configuração global, ou sanfonas mínimas. Os detalhes passam pelo `Specs`
  do store-components.
- A "Barra de compra fixa" aparece quando o bloco de compra sai da tela (`view-timeline: --buy`); no celular, quem
  faz esse papel é o botão de compra fixo da `ProductView`. Sem animação ligada à rolagem, ela fica escondida.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa: oferta de lançamento (sem contagem
  até o lojista pôr a data), compra, faixa de mensagens, números da loja, garantias, imagem e texto, tabela de
  medidas, galeria de clientes, avaliações, perguntas e barra de compra fixa, com textos de moda já preenchidos.
- `sections/kit-*/`: as 8 seções do kit de conversão. Cada uma desenha só com `model.page === 'landing'` e leva só
  o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar alguma. A personalização extra delas
  vem do grupo "Landing page" das configurações globais: estilo das seções (`main[data-lp]`: faixas, cartões ou
  contínuo), da compra, da contagem, das garantias e das avaliações, a cor do botão de compra, as garantias junto
  do botão e o botão fixo no celular (`data-lp-sticky`).
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A contagem também serve à barra de oferta e à oferta relâmpago, que escondem
  a contagem quando o prazo acaba.
- Valem na landing page as seções do tema que só leem os próprios campos ou o produto da página: `banners`,
  `carousel`, `customer-gallery`, `faq`, `flash-bar`, `image-text`, `logos`, `multicolumn`, `perks`,
  `proof-numbers`, `rich-text`, `size-table`, `social-grid`, `sticky-buy`, `testimonials`, `ticker`, `trust-bar`
  e `video`.
- O CSS das classes `landing-*` e `lp-*` fica no fim do `styles/theme.css`, com os tokens do tema.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela. Quando um link ou um formulário
  `GET` de dentro dela aponta para o mesmo caminho com outra busca, o script da plataforma troca só essa área.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca. No
  estilo "Barra no topo", o computador usa o `FilterBar` (seletores que abrem) e o celular, o mesmo painel.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading`: os cards viram o esqueleto, só em CSS.

## Estilo do tema

- **Segmento:** moda feminina de giro rápido (vestidos, conjuntos, blusas, jeans, plus size): a loja que lança
  coleção toda semana e vive de promoção.
- **Tom:** vibrante, feminino e promocional, sem perder a elegância. Os textos falam com "você", em frases curtas
  e animadas ("Cor, leveza e atitude para a sua semana", "Quem comprou, amou"), com o vocabulário da moda:
  "peça", "look", "sacola", "tamanho", "lançamento".
- **Tipografia:** Gabarito nos títulos (geométrica, de fundição brasileira), no peso 800 e com as letras um pouco
  mais juntas; Plus Jakarta Sans no texto; Abril Fatface como alternativa de revista. Rótulos pequenos em
  maiúsculas, com um ponto de cor antes.
- **Cores:** off-white quente (`--c-bg`), blush na superfície, framboesa no destaque (`--c-accent`), vinho no
  apoio (`--c-wine`, blocos escuros e rodapé) e amarelo-sol só nos selos de oferta (`--c-sun`). `--c-photo` é o
  fundo atrás das fotos dos produtos.
- **Formas e ritmo:** cantos de 16px, botões em pílula, arcos (banner, cards no estilo etiqueta, 404), adesivos
  em estrela (`--burst`), a onda no topo do rodapé e o cartão-postal de sol e mar (`Postcard`) no lugar de foto
  quando não há banner. Página de até 1360px; o espaço entre seções vai de 52 a 104px vezes `--space`.
- **Movimento:** blocos que sobem na rolagem, o letreiro da faixa de mensagens, o adesivo que balança, o ponto
  pulsante do look e do estoque baixo; tudo desligado com `prefers-reduced-motion`.
- **Presets:** Coral (o padrão: claro, busca larga, banner em arco, card com adesivo, produto em mosaico, rodapé
  vinho em colunas, landing page em faixas), Noite (vinho escuro com coral, Abril Fatface, logo no centro e menu
  em pílulas, banner de foto inteira, card com etiqueta, produto em carrossel com a compra à esquerda, landing
  page em cartões) e Verão (areia com laranja-sol, títulos em maiúsculas, botões retos com sombra deslocada,
  cabeçalho compacto, banner em cartão, card em moldura, produto em palco, rodapé com a marca grande).
- **Fotos:** produto em fundo liso ou com modelo; banners com o look inteiro, sem texto na imagem (o texto vem da
  campanha), com espaço para o adesivo.
- **Evite:** o visual limpo e neutro de tema de departamento, preto e branco editorial e fonte condensada de
  streetwear; afirmar no padrão o que é da loja (prazo, número de clientes, "mais vendidos").

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste (o
  `yampi theme push` devolve o link), em 390, 768, 1440 e 1920 px de largura e nos três presets, com o menu, a
  sacola, os filtros e o guia de medidas abertos.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
