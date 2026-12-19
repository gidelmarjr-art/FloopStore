<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/imagens/logo-escuro.png">
    <img src="docs/imagens/logo-claro.png" alt="FloopStore" width="380">
  </picture>
</h1>

<p align="center">
  Uma loja fictícia de tênis para ver cada par em 3D antes de comprar.<br>
  <b>O par certo, visto de perto.</b>
</p>

<img src="docs/imagens/abertura.jpg" alt="Abertura da FloopStore, com a frase O par certo, visto de perto e uma fileira de fotos de tênis" width="100%">

## A ideia

Comprar tênis pela internet costuma ser olhar fotos paradas. Na FloopStore, o tênis é o centro da página: ele gira, se aproxima e mostra cada lado antes da escolha do número.

O projeto foi criado para portfólio, com 42 tênis da Nike e da Vans em 3D, animações próprias e o caminho completo de uma loja, da vitrine até a sacola.

## Favoritos da casa

Dez tênis em um arco 3D que gira com o arraste ou com as setas. A cor da página e o nome ao fundo mudam com o modelo do centro.

<img src="docs/imagens/favoritos.jpg" alt="Favoritos da casa: tênis em arco, com o Vans Old Skool preto e branco no centro e o nome dele em letras grandes ao fundo" width="100%">

## A página do tênis

O tênis viaja da vitrine até a página dele, sem recarregar a cena.

<img src="docs/imagens/tenis.jpg" alt="Página do Air Jordan 1 High, com o tênis em 3D na frente do nome Jordan" width="100%">

Conforme a página desce, a câmera passa pelos detalhes. No fim, ficam o preço, os números disponíveis e a sacola.

<table>
  <tr>
    <td width="50%"><img src="docs/imagens/tenis-detalhe.jpg" alt="Air Jordan 1 visto de cima, com o texto sobre o colarinho alto"></td>
    <td width="50%"><img src="docs/imagens/sacola.jpg" alt="Sacola aberta com um Air Jordan 1, o total e o aviso de frete grátis"></td>
  </tr>
</table>

## A loja

Todos os modelos em um só lugar, com filtros por marca, uso, número, cor e preço. O menu do topo leva direto à loja já filtrada.

<table>
  <tr>
    <td width="50%"><img src="docs/imagens/loja.jpg" alt="Loja com os filtros ao lado e os cartões dos tênis"></td>
    <td width="50%"><img src="docs/imagens/menu.jpg" alt="Menu do topo aberto, com opções por uso, preço e número"></td>
  </tr>
</table>

## Para ajudar na escolha

O mesmo Dunk em doze cores, um guia que transforma a medida do pé em número, tênis separados por tipo de chão e respostas para as dúvidas mais comuns.

<table>
  <tr>
    <td width="50%"><img src="docs/imagens/cores.jpg" alt="Seção Um Dunk, doze cores, com a versão preta e branca selecionada"></td>
    <td width="50%"><img src="docs/imagens/medidas.jpg" alt="Guia Descubra o seu número, com 26,5 cm indicando o número 40"></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/imagens/chao.jpg" alt="Seção Escolha pelo chão, com os tênis de rua"></td>
    <td width="50%"><img src="docs/imagens/duvidas.jpg" alt="Dúvidas respondidas, separadas por assunto"></td>
  </tr>
</table>

No fim da página, um campo com o capim balançando ao vento convida a entrar na loja.

<img src="docs/imagens/entrada-loja.jpg" alt="Convite Entre na loja e ache o seu par, com um Air Jordan 1 sobre um morro de capim" width="100%">

## No celular

<table>
  <tr>
    <td width="25%"><img src="docs/imagens/celular-abertura.jpg" alt="Abertura do site no celular"></td>
    <td width="25%"><img src="docs/imagens/celular-menu.jpg" alt="Menu aberto no celular"></td>
    <td width="25%"><img src="docs/imagens/celular-loja.jpg" alt="Loja no celular"></td>
    <td width="25%"><img src="docs/imagens/celular-tenis.jpg" alt="Página do Air Jordan 1 no celular"></td>
  </tr>
</table>

## Funcionalidades

- **Tênis em 3D:** uma única cena acompanha a navegação, então o modelo vai da vitrine à página dele sem corte.
- **Escolha de cores:** o Dunk Low, o Air Jordan 1, o Air Force 1, o Air Max 95 e o Old Skool trocam de cor na própria página, em 3D. Preço, textos, estoque e endereço acompanham, e cada cor tem o próprio link.
- **Busca e filtros:** por marca, modelo, uso, número, cor e preço. Os filtros ficam no endereço, e o link pode ser compartilhado.
- **Guia de medidas:** o comprimento do pé em centímetros vira um número, com atalho para os tênis disponíveis nele.
- **Sacola:** quantidade, total, parcelas e quanto falta para o frete grátis.
- **Condições à vista:** valor parcelado, desconto no Pix e números esgotados antes de abrir o tênis ou comprar.
- **Dúvidas por assunto:** tênis, tamanho, entrega, pagamento e troca.
- **Acessibilidade:** navegação por teclado e uma versão calma para quem prefere menos movimento na tela.

## Tecnologias

| Parte         | Com o que foi feita          |
| ------------- | ---------------------------- |
| Site          | Next.js, React e TypeScript  |
| Visual        | Tailwind CSS                 |
| 3D            | Three.js e React Three Fiber |
| Animações     | GSAP, CSS e NumberFlow       |
| Sacola e cena | Zustand                      |

## Como o código está organizado

Cada área do site tem a sua pasta em `features`, com as telas, o estado e as peças que são dela. O que não pertence a uma área só fica fora.

```
src/
├── app/                páginas e endereços: início, /loja e /tenis/[id]
├── features/
│   ├── landing/        página inicial, com uma seção por arquivo em sections/
│   ├── shop/           loja com filtros e o cartão de cada tênis
│   ├── product/        página do tênis, escolha de cor e número, giro com arraste
│   ├── bag/            sacola: botão, gaveta, estado e animação de entrada
│   └── scene/          cena 3D que acompanha a navegação entre as páginas
├── components/         peças compartilhadas: preço, guia de medidas, condições
│   └── layout/         cabeçalho, rodapé e logo
├── data/               tênis, estoque, condições, fotos e dúvidas
└── lib/                apoio: preferência por menos movimento

public/
├── models/             tênis em 3D
├── images/
│   ├── photos/         fotos da abertura
│   ├── renders/        tênis com fundo transparente
│   └── field/          campo do convite para a loja
└── videos/             o mesmo campo, com vento

docs/imagens/           imagens deste README
```

## Créditos dos modelos da Vans

Publicados no Sketchfab com a licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br) e adaptados para o site.

- **Old Skool:** [Unused Blue Vans Shoe](https://sketchfab.com/3d-models/unused-blue-vans-shoe-96baa4684df7415ba8ba87d39bd1c2ee), de Lassi Kaukonen
- **Slip-On:** [VANS](https://sketchfab.com/3d-models/vans-313d09bb6e114e2191ef31a7966c5a24), de PlatonDebik

## Quem fez

Criado e desenvolvido por **Gidelmar Júnior**.

**[Conheça meu portfólio](https://www.gidelmarjr.dev/)**

<sub>A FloopStore é fictícia e não tem vínculo com a Nike ou a Vans. Preços, estoque, prazos e condições são exemplos, e nenhuma compra é cobrada.</sub>
