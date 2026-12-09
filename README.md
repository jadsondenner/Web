# Interface Lab

Um laboratório pessoal para estudar desenvolvimento web construindo interfaces
com propósitos diferentes. Cada estudo explora como conteúdo, contexto e
necessidades das pessoas influenciam as decisões de interface.

## Começar

Requisitos: Node.js e npm.

```bash
npm install
npm start
```

Abra `http://localhost:4200/` para explorar o catálogo.

## Estudos

| Estudo | Objetivo | Rota |
| --- | --- | --- |
| Landing page — Calma | Apresentar uma marca e conduzir à descoberta de uma coleção | `/estudos/landing-page` |
| Site editorial | Explorar hierarquia e leitura de conteúdo | Em breve |
| Dashboard | Tornar dados mais fáceis de consultar | Em breve |

Cada estudo tem seu próprio componente e estilos em `src/app/studies/`. A página
inicial do catálogo fica em `src/app/studies/home/`, e as rotas são definidas em
`src/app/app.routes.ts`.

## Adicionar um estudo

1. Crie um diretório em `src/app/studies/` com o componente e os estilos próprios.
2. Defina o objetivo, o público e os principais fluxos antes de implementar.
3. Registre a nova rota em `src/app/app.routes.ts`.
4. Adicione um cartão ao catálogo, indicando se o estudo está disponível.
5. Revise teclado, foco, contraste, estados da interface e comportamento em telas
   pequenas.

## Verificar

```bash
npm test
npm run build
```

Este projeto usa Angular com componentes standalone e roteamento. Não há
dependências de imagens ou fontes remotas para a interface funcionar.
