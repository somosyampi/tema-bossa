# Bossa

Tema de moda feminina da vitrine nova da Yampi, para a loja que lança coleção toda semana e vive de
promoção: cores vibrantes, selos de oferta, prova social e caminhos curtos até a sacola, sem perder a
elegância. São as seções, os modelos de página e os componentes que desenham as páginas da loja.

## Usar numa loja

Instale o Bossa pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de
código do painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título da campanha"
```

## O que o tema traz

- **Página inicial:** stories de categorias com anel em gradiente, carrossel de campanhas com dois
  botões e adesivo, faixa de mensagens em movimento, vitrine com abas (uma coleção por aba), ranking
  "Top 10" com números grandes, compre o look com pontos na foto, benefícios, números de prova social,
  depoimentos com foto, grade de fotos de rede social e perguntas frequentes.
- **Card:** adesivo de desconto, selos do produto, nota, preço no Pix (quando a loja dá desconto) ou
  parcelas, segunda foto ao passar o mouse e compra rápida.
- **Página de produto:** fotos em mosaico com a compra fixa ao lado, foto grande com miniaturas ou
  galeria em tela cheia; no celular, carrossel com o contador de fotos. Preço com âncora e economia,
  Pix, parcelas, cashback, desconto por quantidade e pelo valor, kits, últimas unidades, guia de medidas
  editável, garantias junto do botão, complete o look, compre junto, avaliações, dúvidas, galeria de
  clientes e barra de compra fixa ao rolar.
- **Landing pages:** o kit de conversão com o desenho do tema e as seções oferta relâmpago, números de
  prova social, galeria de clientes, tabela de medidas, faixa de mensagens e barra de compra fixa.
- **Estilos para escolher:** cabeçalho com busca larga, com logo no centro e menu em pílulas ou
  compacto; banner com foto em arco, foto inteira ou cartão; categorias em círculos, cartões ou
  pílulas; card com adesivo, moldura ou etiqueta; produto em mosaico, carrossel ou palco; filtros num
  painel, na lateral ou numa barra; sacola em gaveta, painel que sobe ou sob o ícone; rodapé em
  colunas, centralizado ou com a marca grande; seções da landing page em faixas, cartões ou contínuas.
- **Presets:** Coral (o padrão), Noite e Verão, cada um com as cores, as fontes e os estilos de um
  tema completo.

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o catálogo.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS, as fontes, os ícones e as
  miniaturas do editor.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

As três vêm do Google Fonts e são servidas pelo próprio tema, em `public/fonts/`, só nos subconjuntos
latin e latin-ext. Todas usam a [SIL Open Font License 1.1](https://openfontlicense.org).

- [Gabarito](https://fonts.google.com/specimen/Gabarito), da Naipe Foundry.
- [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), da Tokotype.
- [Abril Fatface](https://fonts.google.com/specimen/Abril+Fatface), da TypeTogether.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença do código é a MIT
([`LICENSE`](LICENSE)).
