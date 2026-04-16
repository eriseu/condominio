# Arquitetura MVP

## Decisoes

- Monorepo simples com `frontend` e `backend`
- Multi-tenant simples por `condoId`
- JWT para autenticacao inicial
- Redis para cache de `feed` e `classifieds`
- Sem websockets/microservicos nesta fase

## Regras de dominio

- Cada usuario pertence a um unico condominio
- Todas as consultas de dados de usuario sao filtradas por `condoId`
