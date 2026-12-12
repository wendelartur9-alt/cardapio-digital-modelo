# Cardápio Digital — Modelo demonstrativo

Protótipo de cardápio digital responsivo, criado com HTML, CSS e JavaScript puro.

## Recursos
- Visual preto, branco e dourado.
- Layout adaptável para celular e computador.
- Categorias e produtos com fotos, descrições e preços.
- Sacola com controle de quantidade, remoção e subtotal.
- Preparação de pedido para envio pelo WhatsApp.

## Arquivos
- `index.html`: estrutura da página.
- `style.css`: estilos e responsividade.
- `script.js`: configuração do restaurante, produtos, carrinho e WhatsApp.

## Personalização
No início de `script.js`, altere `RESTAURANT.name` e `RESTAURANT.whatsapp`. Use somente o número comercial autorizado pelo estabelecimento, com código do país e DDD, apenas números. O valor inicial é um placeholder; por isso, a finalização não abrirá conversa até a configuração.

Edite também a lista `PRODUCTS` para substituir os pratos, categorias, preços, descrições e imagens. Os produtos e preços atuais são fictícios.

## Publicar no GitHub Pages
1. Abra **Settings** do repositório.
2. Entre em **Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Selecione a branch **main** e a pasta **/(root)**.
5. Salve e aguarde a publicação.

As imagens são carregadas de URLs públicas do Unsplash. Antes de usar comercialmente, substitua-as por fotos autorizadas pelo restaurante.

Este protótipo não processa pagamentos nem gerencia pedidos em um painel; apenas monta uma mensagem para o WhatsApp.