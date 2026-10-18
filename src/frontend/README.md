# Front-end Web — Sistema de Reserva de Hospedagens

Cliente web do sistema de reserva de hospedagens, construído com **React 19 + Vite** e integrado à API backend da Etapa 2 via Axios.

## Stack

| Ferramenta | Uso |
| --- | --- |
| [React 19](https://react.dev/) | Biblioteca de UI |
| [Vite 8](https://vite.dev/) | Dev server e build |
| [React Router 7](https://reactrouter.com/) | Roteamento SPA |
| [Axios](https://axios-http.com/) | Cliente HTTP para a API backend |
| [ESLint](https://eslint.org/) | Lint |

## Pré-requisitos

- [Node.js](https://nodejs.org/) 20.19+ (ou 22.12+)
- npm 10+

## Instalação e execução

```bash
cd src/frontend
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5173`.

Para consumir a API, o backend precisa estar rodando (ver [src/backend/README.md](../backend/README.md)).

## Variáveis de ambiente

Copie `.env.example` para `.env` e ajuste se necessário:

```bash
cp .env.example .env
```

| Variável | Padrão | Descrição |
| --- | --- | --- |
| `VITE_API_URL` | `http://localhost:8080/api/v1` | URL base da API backend |

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Dev server com HMR |
| `npm run build` | Build de produção em `dist/` |
| `npm run preview` | Serve o build de produção localmente |
| `npm run lint` | Roda o ESLint |

## Docker

A imagem de produção é multi-stage: um estágio Node gera o build estático (`vite build`) e o estágio final serve o `dist/` com Nginx (gzip, cache imutável para assets com hash e fallback de SPA). Detalhes em [docs/frontend-web.md, seção 5.1](../../docs/frontend-web.md#51-conteinerizacao-da-aplicacao-web).

```bash
# Somente o frontend
docker build -t reserva-hospedagens-web --build-arg VITE_API_URL=http://localhost:8080/api/v1 .
docker run --rm -p 3000:80 reserva-hospedagens-web

# Stack completa (banco + API + web), a partir da raiz do repositório
docker compose up --build
```

A aplicação fica disponível em `http://localhost:3000`. Como `VITE_API_URL` é resolvida em tempo de build, ela deve apontar para a URL da API **vista pelo navegador** (no compose, a porta `8080` publicada no host).

## Estrutura do projeto

```
src/frontend/
├── public/              # Assets estáticos servidos na raiz
├── src/
│   ├── assets/          # Imagens e ícones importados pelos componentes
│   ├── components/      # Componentes reutilizáveis (Layout, etc.)
│   ├── pages/           # Uma pasta/arquivo por rota (Home, NotFound, ...)
│   ├── services/        # Serviços HTTP (Axios) de acesso à API
│   ├── App.jsx          # Definição das rotas
│   ├── index.css        # Estilos base
│   └── main.jsx         # Bootstrap do React + Router
├── .env.example         # Variáveis de ambiente de referência
├── Dockerfile           # Imagem multi-stage (build Node → Nginx)
├── nginx.conf           # Nginx: gzip, cache de assets e fallback de SPA
├── index.html           # Entry point do Vite
└── vite.config.js       # Configuração do Vite (inclui code splitting)
```

### Convenções

- **Páginas** ficam em `src/pages/` e são registradas como rotas em `App.jsx`.
- **Componentes reutilizáveis** ficam em `src/components/`.
- **Toda chamada HTTP** passa pelos serviços em `src/services/` — os componentes não importam o Axios diretamente. A instância em `services/api.js` já injeta o token JWT do `localStorage` em cada requisição.
