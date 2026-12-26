# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://tabnews.com.br) construído para o [curso.dev](https://curso.dev), utilizando agentes de IA.

O TabNews é uma comunidade de conteúdo sobre programação e tecnologia, onde as pessoas publicam e comentam posts. O curso.dev usa a construção dele como projeto prático.

## Stack

- Next.js com App Router
- JavaScript (sem TypeScript)
- Node.js 26, fixado em `engines` no `package.json` (o CI lê de lá) e no `.nvmrc`

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: serve o build de produção
- `npm test`: faz o build, sobe o servidor e roda os testes (exige o banco no ar)
- `npm run services:up`: sobe o Postgres local no Docker
- `npm run services:stop`: para o Postgres local
- `npm run services:down`: remove o container (os dados ficam no volume)

## Banco de dados

Postgres 19.0 rodando no Docker (`compose.yaml`). As credenciais do banco local ficam em `.env.development`.

## Testes

- Toda rota precisa de um teste E2E, que acessa o servidor e o banco de verdade, sem mocks.
- Os testes ficam em `tests/`, espelhando o caminho da rota. Exemplo: `tests/api/v1/status/get.test.js`.

## Fluxo de trabalho (GitHub Flow)

- A `main` é a única branch de longa duração. Nunca faça commit direto nela: toda mudança entra por Pull Request.
- Toda branch parte da `main` atualizada: `git switch main && git pull --ff-only && git switch -c nome-da-branch`.
- Faça o merge somente depois que as verificações do PR passarem.
- Depois do merge, atualize a `main` e apague a branch remota e a local: `git switch main && git pull --ff-only && git push origin --delete nome-da-branch && git branch -d nome-da-branch`.
