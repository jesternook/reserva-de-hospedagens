# Front-end Web — Sistema de Reserva de Hospedagens

Cliente web do sistema de reserva de hospedagens, construído com **React 19 + Vite** e integrado à API backend da Etapa 2 via Axios.

## Stack

| Ferramenta | Uso |
| --- | --- |
| [React 19](https://react.dev/) | Biblioteca de UI |
| [Vite 8](https://vite.dev/) | Dev server e build |
| [React Router 7](https://reactrouter.com/) | Roteamento SPA |
| [Axios](https://axios-http.com/) | Cliente HTTP para a API backend |
| [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) | Testes unitários e de componentes (jsdom) |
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

Para consumir a API, o backend precisa estar rodando (ver [src/backend/README.md](../backend/README.md)). Como o front-end roda em outra origem (`localhost:5173` ou `localhost:3000`) que a API (`localhost:8080`), a API libera essas origens no CORS pela configuração `Cors:AllowedOrigins` (já preenchida em `appsettings.Development.json` e no `docker-compose.yml`).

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
| `npm test` | Executa a suíte de testes uma vez (Vitest, jsdom) |
| `npm run test:watch` | Testes em modo interativo, reexecutando ao salvar |
| `npm run test:coverage` | Testes com relatório de cobertura (`coverage/`) |

## Testes

Os testes ficam ao lado do código que validam (`*.test.js` / `*.test.jsx`) e rodam com **Vitest** em ambiente **jsdom**, usando **React Testing Library** para interagir com as telas como um usuário (digitar, clicar, ler mensagens acessíveis). Os serviços HTTP são substituídos por `vi.mock`, então nenhum teste depende da API ou de rede. Cobertura atual: cliente Axios (interceptors e normalização de erros), sessão e `AuthProvider`, guardiões de rota, menu da conta e as telas de Login, Cadastro e Minha conta. Detalhes e quadro de cobertura em [docs/frontend-web.md, Seção 4](../../docs/frontend-web.md#4-estratégia-e-relatório-de-testes-web).

```bash
npm test
```

O workflow [.github/workflows/frontend-ci.yml](../../.github/workflows/frontend-ci.yml) executa `npm ci`, `npm run lint`, `npm test` e `npm run build` a cada `push`/`pull_request` que altere `src/frontend/**`.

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
│   ├── auth/            # Estado global de autenticação: AuthProvider, useAuth, sessão (localStorage) e guardiões de rota
│   ├── components/      # Componentes reutilizáveis (Layout, MenuConta, Button, FormField, Alert, ConfirmDialog, AuthCard)
│   ├── pages/           # Uma pasta/arquivo por rota (Home, Login, Cadastro, Conta/, NotFound)
│   ├── services/        # Serviços HTTP (Axios) de acesso à API
│   ├── styles/          # CSS dos componentes das telas de usuário (variáveis da paleta dos wireframes)
│   ├── test/            # Setup do Vitest e utilitários de teste (render com Router + AuthProvider)
│   ├── utils/           # Validações de formulário e rótulos de perfil
│   ├── App.jsx          # Definição das rotas (públicas, de visitante e privadas)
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
- **Toda chamada HTTP** passa pelos serviços em `src/services/` — os componentes não importam o Axios diretamente. A instância em `services/api.js` já injeta o token JWT do `localStorage` em cada requisição e, ao receber `401 NAO_AUTENTICADO`, avisa o `AuthProvider` para encerrar a sessão.
- **Erros da API** chegam às telas por `extrairErro(erro)` (em `services/api.js`), que devolve `{ status, codigo, mensagem, detalhes }` a partir do envelope de erro do backend (`erro`, `mensagem`, `detalhes`). As telas decidem pelo `codigo` (ex.: `EMAIL_JA_CADASTRADO` vai para o campo de e-mail).
- **Rotas privadas** ficam dentro de `<RequireAuth />` em `App.jsx`; rotas só de visitante (login, cadastro) dentro de `<SomenteVisitante />`. O estado da sessão vem de `useAuth()`.
