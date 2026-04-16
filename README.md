# Condo Social MVP

Plataforma social para condominios com foco em comunicacao organizada, classificados e servicos locais.

## Stack

- Frontend: Next.js, TypeScript, TailwindCSS, Zustand
- Backend: NestJS, Prisma, PostgreSQL, Redis
- Infra: VPS (aaPanel), Nginx, PM2, Docker (opcional)

## Estrutura

- `frontend`: aplicacao web Next.js
- `backend`: API REST NestJS
- `infra`: docker, nginx, pm2, deploy
- `docs`: decisoes e guias operacionais

## Requisitos

- Node.js 18+
- npm 9+
- PostgreSQL
- Redis

## Setup local

1. Instale dependencias:
   ```bash
   npm install
   ```
2. Configure variaveis:
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```
3. Rode migracao e seed:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate -- --name init
   npm run prisma:seed
   ```
4. Suba backend e frontend em terminais separados:
   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```

## Endpoints MVP

- `POST /api/auth/login`
- `GET /api/condo`
- `POST /api/condo`
- `GET /api/feed`
- `GET /api/posts`
- `POST /api/posts`
- `POST /api/comments`
- `GET /api/classifieds`
- `POST /api/classifieds`
- `GET /api/services`
- `POST /api/services`

## Seed inicial

- 1 condominio
- 5 usuarios
- 3 posts
- 3 classificados
- 2 servicos

Login seed:

- email: `ana@condo.local`
- senha: `123456`

## CI/CD

Workflow em `.github/workflows/ci-cd.yml` com:

- install
- lint
- build
- test
- deploy por SSH para VPS

## Deploy VPS

1. Configure app em `/www/wwwroot/condominio`
2. Configure `.env` de backend e frontend
3. Build de producao + PM2 com `infra/pm2/ecosystem.config.cjs`
4. Configure Nginx com `infra/nginx/default.conf`
5. Ative SSL no aaPanel (Let's Encrypt)

## Licenca

MIT
