# VPS aaPanel

## Checklist

1. Instalar Node.js 18+
2. Ativar PostgreSQL e criar database
3. Ativar Redis
4. Clonar repositorio em `/www/wwwroot/condominio`
5. Configurar `.env` do backend/frontend
6. Rodar build e migracoes
7. Configurar PM2
8. Configurar Nginx reverse proxy
9. Ativar SSL Let's Encrypt

## Nginx rotas

- `/api` -> backend `:4000`
- `/` -> frontend `:3000`
