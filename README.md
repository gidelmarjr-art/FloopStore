# FloopStore (loja fictícia)

Loja de tênis em 3D feita para portfólio, sem vínculo com a Nike.
Next.js, TypeScript, Tailwind, React Three Fiber, GSAP e Zustand.

```bash
npm install
npm run dev
```

## Como funciona

- `/` é a landing page (`src/components/Landing.tsx` define a ordem das seções), `/loja` lista todos os modelos e `/tenis/[id]` é a página de cada um.
- A cena 3D (`src/components/ShoeStage.tsx`) fica no layout e não é recriada ao navegar, então o tênis viaja do arco ou do cartão da loja até a página dele.
- Na página do tênis, o scroll move a câmera entre as poses de `POSES`, uma por capítulo.

## Adicionar um tênis

1. Coloque o `.glb` em `public/models`, com o bico apontando para +X (a escala é ajustada sozinha).
2. Adicione uma imagem com fundo transparente em `public/renders`.
3. Inclua o item em `src/data/products.ts`, com os textos dos capítulos (`details`) e o crédito do autor.
4. Use `favorite: true` para ele também aparecer no arco. Sem isso, fica só na loja.

## Antes de vender de verdade

As condições em `src/data/terms.ts` (frete, parcelas, Pix, troca) e `src/data/support.ts` (contato, prazos, respostas), o estoque em `src/data/inventory.ts`, os preços e a originalidade são exemplos. Não há pagamento.

## Créditos

Os modelos 3D são de autores do Sketchfab, com licença CC BY 4.0, obtidos pelo acervo Objaverse.
A lista completa está em `src/data/products.ts` e no rodapé do site.
# Nike-Store

