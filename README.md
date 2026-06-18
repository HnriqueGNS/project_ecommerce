# API Project - TypeScript + Express

Arquitetura base para API REST com Node.js, Express e TypeScript.

## Estrutura

```txt
src/
  app.ts
  server.ts
  config/
    env.ts
  controllers/
    health.controller.ts
  middlewares/
    error.middleware.ts
    not-found.middleware.ts
  routes/
    index.ts
    health.routes.ts
  services/
    health.service.ts
  types/
    api-response.ts
```

## Padrão de camadas

- `routes`: mapeamento de endpoints
- `controllers`: entrada/saída HTTP
- `services`: regras de negócio
- `middlewares`: preocupações transversais (erros, 404, etc.)
- `config`: configuração da aplicação

## Como usar

1. Instale dependências:

```bash
npm install
```

2. Rode em desenvolvimento:

```bash
npm run dev
```

3. Build + execução:

```bash
npm run build
npm start
```

## Endpoint inicial

- `GET /api/v1/health`
