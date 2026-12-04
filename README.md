# Fagulha Burger · Site modelo

Site-modelo da **Fagulha Burger**, hamburgueria artesanal na brasa (marca fictícia, Limeira, SP).
**Aviso:** é um modelo de portfólio. Marca, telefone, endereço, redes e itens do cardápio são fictícios.

Projeto desenvolvido por [souzacodes.com.br](https://souzacodes.com.br).

## O que o site faz

- Hero com chamada forte e indicador "aberto agora" calculado pelo horário
- Cardápio por categoria (hambúrgueres, acompanhamentos, bebidas, sobremesas) com preço
- Botão "Pedir" em cada item: abre o WhatsApp com o nome do item e o valor na mensagem
- Combos e promoção da semana
- Como funciona o pedido, horários (destaca o dia de hoje) e endereço
- Menu hambúrguer no celular e botão flutuante de WhatsApp
- Animações sutis de entrada, respeitando `prefers-reduced-motion`

## Stack

- HTML + CSS + JavaScript sem build, zero dependências
- Fontes do Google: Alfa Slab One (títulos) e DM Sans (texto)
- Cores em `:root`: carvão, brasa, creme e mostarda
- Abre com duplo clique no `index.html`
- Número de WhatsApp fictício: 5519999990000 (trocar na constante `NUM` do script)

## Estrutura

```
fagulha-burger/
├── index.html
└── assets/
    ├── css/styles.css
    ├── js/main.js
    └── img/        fotos do Pexels
```

## Fotos (Pexels, licença gratuita, uso comercial)

hero 1639557 · fogo 2233729 · Fagulha Bacon 2282532 · Duplo Brasa 1633578 · Clássico 3738730 · Frango 6896379 · Verde Vivo 3607284 · Cheese Simples 3616956 · batata clássica 1583884 · batata-doce 1893555 · batata rústica 1586942 · milkshake 3727250 · sorvete 1362534 · bolinho 5410419 · combos 2725744, 70497, 2983101

Fotos baixadas em 800 a 1600 px de largura (`?auto=compress&cs=tinysrgb`).
