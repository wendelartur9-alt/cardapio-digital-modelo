# Cardápio Digital — Modelo demonstrativo

Cardápio visual responsivo inspirado em menus impressos de restaurantes. Feito com HTML, CSS e JavaScript puro.

## Como funciona
- Apresenta as categorias, pratos, descrições e preços em uma única página.
- Fotografias ilustrativas para cada categoria.
- Layout escuro com detalhes dourados e títulos coloridos.
- Adaptado para celular e computador.
- Não possui carrinho, filtros de produtos, seleção de refeições ou checkout: é um cardápio para consultar.

## Arquivos
- `index.html`: estrutura da página.
- `style.css`: identidade visual e responsividade.
- `script.js`: nome do restaurante e conteúdo do cardápio.

## Personalização
No início de `script.js`, altere `RESTAURANT.name`. Em `MENU_SECTIONS`, personalize:
- `title`: nome da categoria;
- `color`: cor da faixa do título;
- `image` e `imageAlt`: foto e descrição da imagem;
- `items`: pratos, descrições e preços.

Os nomes, preços e itens atuais são fictícios. As imagens são carregadas de URLs públicas do Unsplash; substitua por fotos autorizadas do estabelecimento antes de usar comercialmente.

## Publicar no GitHub Pages
1. Abra **Settings** do repositório.
2. Entre em **Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Selecione a branch **main** e a pasta **/(root)**.
5. Salve e aguarde a publicação.
