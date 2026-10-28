# 💻 Etapa 3: Interface Web Responsiva (Front-end Web)

Este documento serve como diretriz mestre de interface e repositório de evidências para a **Etapa 3: Desenvolvimento do Front-end Web**. Ele foi estruturado para orientar o desenvolvimento prático do cliente web e permitir o acompanhamento e a auto-gestão das atividades pelos alunos.

---

## 🎯 Rubricas de Avaliação desta Etapa

Ao final desta Etapa, cada aluno será avaliado individualmente nestas 6 competências (incluindo oportunidades de desenvolvimento e reavaliação):

1. **H34a-SI-G: Gerenciar e documentar serviços de TI**: Gerenciar e documentar serviços de TI, de forma clara e objetiva (Reavaliação teórica e prática a partir do gerenciamento de serviços no frontend web em [src/frontend/](src/frontend/)).
2. **H35b-SI-G: Planejar, desenvolver e gerenciar uma arquitetura de aplicação distribuída**: Desenvolver uma arquitetura de aplicação distribuída (Integração dinâmica do cliente web com as APIs do backend distribuído desenvolvidas na Etapa 2, medido no código em [src/frontend/](src/frontend/) e na seção [Fluxo de Dados e Integração com Backend](#3-fluxo-de-dados-e-integracao-com-backend)).
3. **H35c-SI-G: Planejar, desenvolver e gerenciar uma arquitetura de aplicação distribuída**: Gerenciar uma arquitetura de aplicação distribuída, testando, implantando e avaliando a solução (Processo de empacotamento, otimização de build estático e elaboração da proposta de deploy automatizado do front-end Web, medido na seção [Instruções de Implantação e DevOps Web](#5-instrucoes-de-implantacao-e-devops-web)).
4. **H37a-SI-G: Planejar, desenvolver e gerenciar uma aplicação Web**: Planejar e documentar uma aplicação Web, de forma clara e objetiva (Reavaliação/ajustes de planejamento, diagramação e design, medido em [docs/frontend-web.md](docs/frontend-web.md)).
5. **H37b-SI-G: Planejar, desenvolver e gerenciar uma aplicação Web**: Desenvolver uma aplicação Web (Construção de telas e componentes funcionais baseados no layout responsivo planejado, consumo de dados assíncronos e controle de estados locais, medido em [src/frontend/](src/frontend/) e na seção [Desenvolvimento de Páginas e Componentes](#2-desenvolvimento-de-paginas-e-componentes)).
6. **H37c-SI-G: Planejar, desenvolver e gerenciar uma aplicação Web**: Gerenciar uma aplicação Web, testando, implantando e avaliando a solução (Escrita de suítes de testes automatizados unitários de componentes ou de interface de ponta a ponta, e auditoria de qualidade/performance no ecossistema web, medido na seção [Estratégia e Relatório de Testes Web](#4-estrategia-e-relatorio-de-testes-web)).

---

## 📅 QUADRO DE CONTRIBUIÇÃO REAL (ETAPA 3)

**Atenção alunos:** Preencham esta tabela para atualizar o andamento das tarefas e quem foi o responsável técnico pela construção do Front-end Web. Os nomes, usuários e links de evidências devem corresponder aos entregáveis em [src/frontend/](src/frontend/).

- **Status admitidos**: `⌛ Não Iniciado` | `📝 Em Progresso` | `✔️ Entregue`
- **Autoria Git**: Indica se há commits desse estudante nos arquivos da tarefa.

**Atividades Semanais desta Etapa** (ver [Cronograma do Semestre](contexto.md#-cronograma-do-semestre-semana--periodo)):
- `ATV3.1` — Desenvolvimento de Funcionalidades - Web (Semanas 10 a 12)
- `ATV3.2` — Testes - Front-End Web (Semana 13)

| Rubrica Curricular | ID Tarefa | Atividade Semanal | Descrição Detalhada da Tarefa | Estudante Responsável | GitHub Username | Status de Entrega | Evidência/Seção Temática | Autoria Git |
| :---: | :---: | :---: | :--- | :--- | :---: | :---: | :--- | :---: |
| **H37b** | `T3.1` | `ATV3.1` | Configuração do Projeto Web (Create React App, Vite, etc.) | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Instalação/README](../src/frontend/README.md) | [X] |
| **H37b** | `T3.2` | `ATV3.1` | Estilização Global, Layout Base Responsivo e Temas (CSS) | Luanna Gyovana Rodrigues da Silva  | `luannagyo` | `⌛ Não Iniciado` | [Seção 1.2](#12-estilizacao-e-design-sistema) | [ ] |
| **H37b** | `T3.3` | `ATV3.1` | Desenvolvimento das Telas Chaves (Home, Cadastro, Dashboards) | [Nome do Aluno 3] | `username3` | `⌛ Não Iniciado` | [Seção 2.1](#21-telas-implementadas) | [ ] |
| **H37b** | `T3.3` | `ATV3.1` | Desenvolvimento das Telas Chaves: telas de busca e detalhes do imóvel (e calendário de disponibilidade) | Nico Rocha da Costa | `jesternook` | `📝 Em Progresso` | [Seção 2.1](#21-telas-implementadas) | [ ] |
| **H37b** | `T3.3` | `ATV3.1` | Desenvolvimento das Telas Chaves: Login, Cadastro (duas etapas), Minha conta (dados, senha, exclusão) e menu da conta | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 2.1](#21-telas-implementadas) | [X] |
| **H35b** | `T3.4` | `ATV3.1` | Consumo Assíncrono da API backend (Services HTTP / Axios) | Maria Eduarda Borges | `mariaesborges` | `✅ Finalizado` | [Seção 3.2](#32-servicos-de-chamada-a-api) | [X] |
| **H35b** | `T3.4` | `ATV3.1` | Consumo Assíncrono da API backend (Services HTTP / Axios): implementação do serviço de busca e disponibilidade no front-end web | Nico Rocha da Costa | `jesternook` | `📝 Em Progresso` | [Seção 3.2](#32-servicos-de-chamada-a-api) | [ ] |
| **H35b** | `T3.4` | `ATV3.1` | Consumo Assíncrono da API backend: endpoints de conta (`GET/PUT/DELETE /usuarios/{id}`, `PUT /usuarios/{id}/senha`), interceptor de sessão expirada e normalização de erros; CORS na API | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 3.2](#32-servicos-de-chamada-a-api) | [X] |
| **H37b** | `T3.5` | `ATV3.1` | Gerenciamento de Estado Global do Cliente (Auth, Rotas Privadas) | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 2.2](#22-rotas-e-estado-de-autenticacao) | [X] |
| **H37c** | `T3.6` | `ATV3.2` | Desenvolvimento de Testes Modernos (Jest / Testing Library / Cypress) | [Nome do Aluno 6] | `username6` | `⌛ Não Iniciado` | [Seção 4.1](#41-arquivos-de-testes) | [ ] |
| **H37c** | `T3.6` | `ATV3.2` | Desenvolvimento de Testes Modernos (Jest / Testing Library / Cypress): testes de filtros e paginação da busca de hospedagens | Nico Rocha da Costa | `jesternook` | `⌛ Não Iniciado` | [Seção 4.1](#41-arquivos-de-testes) | [ ] |
| **H37c** | `T3.6` | `ATV3.2` | Desenvolvimento de Testes Modernos: configuração do Vitest + Testing Library e suíte das telas de Login, Cadastro, Minha conta, sessão, guardiões de rota e cliente HTTP (57 testes) | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 4.1](#41-arquivos-de-testes) | [X] |
| **H35c** | `T3.7` | `ATV3.1` | Configuração de Build, Otimização (Assets, Caching) e Docker | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 5.1](#51-conteinerizacao-da-aplicacao-web) | [X] |
| **H37c** | `T3.8` | `ATV3.2` | Proposta de Implantação e Pipeline de CI/CD Web | [Nome do Aluno 5] | `username5` | `⌛ Não Iniciado` | [Seção 5.2](#52-proposta-de-infraestrutura-de-deploy-e-automacao-de-builds) | [ ] |
| **H37c** | `T3.8` | `ATV3.2` | Pipeline de CI do front-end no GitHub Actions (lint, testes e build a cada push/PR) | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 5.2](#52-proposta-de-infraestrutura-de-deploy-e-automacao-de-builds) | [X] |

---

# 1. Escopo e Diretrizes da Interface Web

O front-end web é uma **SPA (Single Page Application) em React 19**, empacotada pelo **Vite 8**, com roteamento no cliente pelo **React Router 7** e acesso à API pelo **Axios**. Ela é o primeiro dos dois clientes previstos na arquitetura (o segundo é o aplicativo móvel da Etapa 4) e **não contém regra de negócio**: toda leitura e escrita passa pela Web API REST da Etapa 2 (`/api/v1`, JSON sobre HTTP), que valida os dados, aplica as regras e persiste no SQL Server. Na topologia distribuída, o navegador conversa diretamente com a API em outra origem (`localhost:5173` ou `:3000` → `localhost:8080`); por isso a API libera essas origens por **CORS** e a autenticação é **stateless**, com o JWT emitido no login enviado como `Authorization: Bearer` em cada requisição.

Nesta entrega foram implementadas as telas de **autenticação e gestão da própria conta** (RF-101): login, cadastro em duas etapas, "Minha conta" (dados pessoais, troca de senha e exclusão) e o menu da conta no cabeçalho, além do estado global de sessão, das rotas privadas e da suíte de testes. As telas de busca, hospedagem e reservas são as tarefas em andamento dos demais integrantes e reutilizam a mesma base (`services/`, `auth/`, componentes de formulário).

Premissas de UX/UI priorizadas, seguindo os wireframes de [contexto.md, Seção 6.2](contexto.md#62-wireframes-web): **retorno imediato** (validação no cliente antes da requisição e mensagens da API mapeadas para o campo correspondente), **acessibilidade** (rótulos vinculados por `label/for`, erros anunciados com `role="alert"`, menu com `aria-expanded`/`role="menu"`, diálogo de confirmação com foco gerenciado e fechamento por `Esc`), **prevenção de erro** nas ações destrutivas (confirmação antes de excluir a conta, motivo exibido quando a API recusa) e **responsividade** (RNF-103) com layout de coluna única em telas estreitas.

## 1.1. Identidade Visual da Interface Web

A identidade visual segue os wireframes da Etapa 1 ([docs/img/wireframe-web](img/wireframe-web/)): cabeçalho branco com logotipo em bloco escuro, formulários centralizados em cartão, um único botão de ação primária por tela e rodapé em cinza-claro. As cores foram extraídas das próprias imagens:

| Papel | Cor | Uso |
| :--- | :--- | :--- |
| Primária | `#2D3448` | Logotipo, botões primários, menu da conta, borda de foco dos campos |
| Primária escura | `#1F2535` | Estado *hover* dos botões primários |
| Primária clara | `#737B95` | Faixa de título dos cartões de autenticação |
| Fundo / superfície | `#EDF0F7` / `#FFFFFF` | Fundo de seções e rodapé / cartões e campos |
| Borda | `#C5CBD9` | Campos de formulário e cartões |
| Texto / texto suave | `#1F2937` / `#5B6478` | Conteúdo / dicas e subtítulos |
| Perigo / sucesso / informação | `#B42318` / `#067647` / `#1D4ED8` | Alertas, erros de campo e botão de exclusão |

- **Tipografia**: pilha de sistema `system-ui, "Segoe UI", Roboto, sans-serif` (definida em `index.css`), sem fontes externas, para carregamento mais rápido e aparência nativa em cada plataforma.
- **Biblioteca de componentes**: nenhuma. Os componentes (`Button`, `FormField`, `Alert`, `ConfirmDialog`, `AuthCard`, `MenuConta`) são próprios, estilizados com **CSS puro e variáveis CSS** em [src/frontend/src/styles/componentes.css](../src/frontend/src/styles/componentes.css). As variáveis (`--cor-primaria`, `--raio`, `--sombra`, …) concentram a paleta para a tarefa T3.2 (estilização global e temas) ajustá-la em um único lugar.

---

# 2. Desenvolvimento de Páginas e Componentes

*(Esta seção atende diretamente à rubrica **H37b**)*

Abaixo detalhe como as interfaces visuais foram implementadas nos diretórios de código em [src/frontend/](src/frontend/).

## 2.1. Telas Implementadas

Telas das funcionalidades de usuário, implementadas em [src/frontend/src/pages/](../src/frontend/src/pages/). Todas consomem a API pelos serviços de `src/services/` e tratam os códigos de erro documentados em [backend-apis.md, Seção 3](backend-apis.md#3-especificação-avançada-de-endpoints).

*   **Login** (`/login`, [Login.jsx](../src/frontend/src/pages/Login.jsx)): campos **e-mail** e **senha**. Ao submeter, valida no cliente (e-mail obrigatório e bem formado, senha obrigatória) e chama `POST /api/v1/auth/login`. Em sucesso, inicia a sessão (`entrar`) com o token, o resumo do usuário e o prazo de expiração, e navega para a página de origem (quando o usuário veio de uma rota privada) ou para a home. Em `401 CREDENCIAIS_INVALIDAS` exibe a mensagem da API em um alerta; o botão fica desabilitado ("Aguarde…") enquanto a requisição está em andamento. Um aviso recebido por navegação (ex.: "Sua conta foi excluída.") é mostrado acima do formulário.
*   **Cadastro** (`/cadastro`, [Cadastro.jsx](../src/frontend/src/pages/Cadastro.jsx)), em duas etapas como nos wireframes: **(1)** escolha do perfil **Hóspede** ou **Proprietário** em cartões de opção e botão *Continuar*; **(2)** nome, e-mail, senha (mínimo de 8 caracteres) e confirmação, com *Voltar* e *Finalizar*. Ao finalizar chama `POST /api/v1/usuarios` e, em seguida, faz o **login automático** com as credenciais recém-criadas, levando o usuário já autenticado à home. `409 EMAIL_JA_CADASTRADO` vira erro no campo de e-mail; `400 DADOS_INVALIDOS` distribui `detalhes` entre os campos; se o login automático falhar, a tela de login é aberta com um aviso.
*   **Minha conta** (`/conta`, rota privada, [pages/Conta/](../src/frontend/src/pages/Conta/)): carrega `GET /api/v1/usuarios/{id}` (com estados de carregamento, erro e "Tentar novamente") e mostra o perfil como etiqueta somente leitura (o perfil é imutável na API). Três seções: **Dados pessoais** (nome e e-mail → `PUT /usuarios/{id}`; o botão *Salvar alterações* só habilita quando algo mudou, e o nome novo é refletido no cabeçalho e na sessão), **Alterar senha** (senha atual, nova e confirmação → `PUT /usuarios/{id}/senha`; `400 SENHA_ATUAL_INCORRETA` vira erro no campo) e **Excluir conta** (diálogo de confirmação → `DELETE /usuarios/{id}`; em sucesso encerra a sessão e leva ao login com aviso; os `409` de reservas/hospedagens ativas são exibidos com o motivo retornado pela API).
*   **Home** (`/`, [Home.jsx](../src/frontend/src/pages/Home.jsx)): para visitantes, chamada para criar conta ou entrar; para usuários autenticados, saudação com o perfil e atalhos (Minha conta e o módulo do perfil, ainda em desenvolvimento pelos demais integrantes).
*   **Menu da conta** (cabeçalho, [MenuConta.jsx](../src/frontend/src/components/MenuConta.jsx)): visitante vê *Entrar* e *Criar conta*; usuário autenticado vê "Olá, {primeiro nome}" e o botão de menu do wireframe, que abre *Minha conta* e *Sair* (fecha com clique fora ou `Esc`).

*Screenshots do sistema em execução (front-end em `localhost:5173` consumindo a API do `docker compose`):*

| Login | Cadastro: etapa 1 (perfil) | Cadastro: etapa 2 (dados) |
| :---: | :---: | :---: |
| ![Login](img/frontend-web/login.png) | ![Cadastro, escolha do perfil](img/frontend-web/cadastro-perfil.png) | ![Cadastro, dados](img/frontend-web/cadastro-dados.png) |

| Home autenticada com menu aberto | Minha conta | Confirmação de exclusão |
| :---: | :---: | :---: |
| ![Home autenticada](img/frontend-web/home-menu.png) | ![Minha conta](img/frontend-web/conta.png) | ![Excluir conta](img/frontend-web/conta-excluir.png) |

| Erro de credenciais | E-mail já cadastrado | Login em viewport móvel (375 px) |
| :---: | :---: | :---: |
| ![Credenciais inválidas](img/frontend-web/login-erro.png) | ![E-mail já cadastrado](img/frontend-web/cadastro-email-duplicado.png) | ![Login mobile](img/frontend-web/login-mobile.png) |

## 2.2. Rotas e Estado de Autenticação

A autenticação é gerida por um **contexto global** em [src/frontend/src/auth/](../src/frontend/src/auth/):

- **`AuthProvider`** envolve as rotas em `App.jsx` e expõe, por `useAuth()`, `{ usuario, autenticado, entrar, sair, atualizarUsuario }`. `entrar(respostaDoLogin)` guarda o token, o resumo do usuário (`id`, `nome`, `perfil`) e o instante de expiração calculado a partir de `expiresIn`; `sair()` limpa tudo; `atualizarUsuario()` sincroniza o nome após a edição da conta.
- **Retenção no navegador** (`auth/sessao.js`): `localStorage`, nas chaves `token` (a mesma lida pelo interceptor de `services/api.js`) e `usuario` (JSON com o resumo e `expiraEm`). Ao iniciar, a sessão só é restaurada se os dados estiverem íntegros e dentro do prazo; registros corrompidos ou vencidos são descartados. Optou-se por `localStorage` (e não `sessionStorage`) para a sessão sobreviver a novas abas e ao fechamento do navegador até o token vencer (1 h, conforme `Jwt:ExpiresInSeconds`).
- **Expiração**: o `AuthProvider` agenda o encerramento da sessão para o instante de expiração e o interceptor de resposta do Axios encerra a sessão imediatamente quando qualquer requisição recebe `401 NAO_AUTENTICADO` (token inválido/expirado), sem confundir com `401 CREDENCIAIS_INVALIDAS`, que é um erro de formulário no login.
- **Guardiões de rota** (`auth/RouteGuards.jsx`, aplicados em `App.jsx`): `<RequireAuth />` envolve as rotas privadas (`/conta`) e redireciona visitantes para `/login` guardando a rota de origem em `location.state.de`, para onde o login retorna depois; `<SomenteVisitante />` envolve `/login` e `/cadastro` e manda usuários já autenticados para a home. As mudanças de sessão e de rota são aplicadas na mesma transição do React (`startTransition`) para que o guardião não redirecione antes de a navegação pretendida valer.
- **Limitação conhecida**: um token em `localStorage` fica exposto a scripts injetados (XSS); a mitigação atual é não renderizar HTML vindo de dados (o React escapa o conteúdo) e não carregar scripts de terceiros. Uma evolução prevista é a API emitir o token em *cookie* `HttpOnly` com *refresh token*, o que dispensaria o armazenamento no cliente.

---

# 3. Fluxo de Dados e Integração com Backend

*(Esta seção atende diretamente à rubrica **H35b**)*

## 3.1. Arquitetura de Comunicação Cliente-Servidor

O front-end (SPA servida pelo Vite em desenvolvimento ou pelo Nginx no contêiner `web`) e a API (`api`, ASP.NET Core) são processos distintos em origens distintas; o navegador fala com a API por HTTP/JSON com CORS liberado para a origem do front-end. O fluxo abaixo mostra o login e uma leitura autenticada da conta:

```mermaid
sequenceDiagram
    participant Browser as Front-end (React, navegador)
    participant Auth as AuthProvider (estado global)
    participant Api as services/api.js (Axios)
    participant Backend as Web API (ASP.NET Core)
    participant DB as SQL Server

    Browser->>Auth: Inicializa: lerSessao() do localStorage (token, usuario, expiraEm)
    Browser->>Api: login(email, senha)
    Api->>Backend: POST /api/v1/auth/login (JSON)
    Backend->>DB: Busca usuário por e-mail e confere hash BCrypt
    DB-->>Backend: Usuário
    Backend-->>Api: 200 { token, expiresIn, usuario }
    Api-->>Auth: entrar(resposta) → salva sessão e agenda expiração
    Browser->>Api: obterUsuario(id) (tela Minha conta)
    Api->>Backend: GET /api/v1/usuarios/{id} + Authorization: Bearer <token>
    Backend-->>Api: 200 { id, nome, email, perfil } (ou 401 NAO_AUTENTICADO)
    Api-->>Auth: em 401 NAO_AUTENTICADO: sair() e redirecionar ao login
```

## 3.2. Serviços de Chamada à API

O front-end utiliza o Axios para realizar requisições HTTP assíncronas ao back-end, a configuração centralizada está definida no arquivo src/frontend/src/services/api.js responsável por estabelecer a URL base da API (http://localhost:8080/api/v1) e o cabeçalho Content-Type: application/json. A configuração também possui um interceptor de requisições que verifica a existência de um token de autenticação armazenado no localStorage, quando disponível o token é enviado automaticamente no cabeçalho Authorization utilizando o formato Bearer.

Os serviços estão organizados no diretório src/frontend/src/services/ separados por responsabilidade: autenticação, usuários, hospedagens, reservas e gerenciamento de hospedagens. As funções utilizam async/await para executar as requisições, retornar os dados recebidos da API e tratar possíveis erros, a integração foi verificada em ambiente local por meio da compilação do front-end e de uma requisição ao endpoint de listagem de hospedagens (GET /hospedagens), que retornou HTTP 200 OK.

Complementos feitos para as telas de usuário (T3.4, Gabriel Eger), mantendo o formato dos serviços acima:

- **Serviço de usuários** ([usuarioService.js](../src/frontend/src/services/usuarioService.js)) ganhou `obterUsuario`, `atualizarUsuario`, `alterarSenha` e `excluirUsuario`, cobrindo as rotas de autoatendimento `GET/PUT/DELETE /api/v1/usuarios/{id}` e `PUT /api/v1/usuarios/{id}/senha`.
- **Erros no formato da API**: os serviços passaram a ler `mensagem` (campo do envelope de erro do backend; antes liam `message`, que não existe) e a função `extrairErro(erro)` em [api.js](../src/frontend/src/services/api.js) entrega às telas `{ status, codigo, mensagem, detalhes }` a partir do `Error` com `cause` lançado pelos serviços. As telas decidem pelo `codigo` (`EMAIL_JA_CADASTRADO`, `SENHA_ATUAL_INCORRETA`, `DADOS_INVALIDOS`, `USUARIO_POSSUI_RESERVAS_ATIVAS`, …) e usam a `mensagem` do servidor como texto.
- **Interceptor de resposta**: `401 NAO_AUTENTICADO` aciona o encerramento da sessão registrado pelo `AuthProvider` (`definirTratadorSessaoExpirada`).
- **CORS na API**: como o navegador chama a API em outra origem, `Program.cs` passou a registrar uma política de CORS com as origens de `Cors:AllowedOrigins` (`http://localhost:5173` e `http://localhost:3000` em desenvolvimento e no compose; vazio por padrão). Sem isso o *preflight* (`OPTIONS`) do navegador era rejeitado e nenhuma tela conseguia consumir a API.

Trecho central de `api.js`:

```js
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1" });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const { status, codigo } = extrairErro(error);
    if (status === 401 && codigo === "NAO_AUTENTICADO") tratadorSessaoExpirada?.();
    return Promise.reject(error);
  }
);
```

---

# 4. Estratégia e Relatório de Testes Web

*(Esta seção atende diretamente à rubrica **H37c**)*

A qualidade das telas de usuário é validada em três níveis:

1. **Análise estática**: `npm run lint` (ESLint com as regras recomendadas do React e dos *hooks*, incluindo a verificação de efeitos do React 19) roda localmente e no CI.
2. **Testes automatizados de unidade e de componentes** com **Vitest** (executor nativo do Vite) em ambiente **jsdom**, usando **React Testing Library** e **user-event** para operar as telas como um usuário: digitar, clicar, abrir menus e ler mensagens pelos papéis de acessibilidade (`role="alert"`, `status`, `dialog`, `menu`). Os serviços HTTP são substituídos por `vi.mock`, então a suíte não depende da API nem de rede e roda em poucos segundos; o cliente Axios é testado trocando o *adapter* por uma função que simula as respostas da API. Os testes de página renderizam o `App` completo (rotas, `AuthProvider`, `Layout`) a partir de uma rota inicial, o que valida também os guardiões e os redirecionamentos.
3. **Verificação manual de ponta a ponta** contra a API real (`docker compose up db api` + `npm run dev`): cadastro, login, edição de dados, troca de senha e exclusão de conta, com conferência no Swagger do backend (origem das capturas da Seção 2.1).

Os testes ficam ao lado do código (`*.test.js` / `*.test.jsx`); a configuração está no bloco `test` de [vite.config.js](../src/frontend/vite.config.js) e o setup comum (matchers do jest-dom, limpeza do DOM e do `localStorage` entre testes) em [src/test/setup.js](../src/frontend/src/test/setup.js). O utilitário [src/test/utils.jsx](../src/frontend/src/test/utils.jsx) renderiza com `MemoryRouter` + `AuthProvider`, opcionalmente já autenticado, e fabrica erros no formato lançado pelos serviços.

## 4.1. Arquivos de Testes

- **Ferramenta de Asserção de Interface**: `Vitest` + `@testing-library/react` + `@testing-library/user-event` + `@testing-library/jest-dom` (ambiente `jsdom`).
- **Comando de Execução**: `npm test` (uma execução), `npm run test:watch` (interativo) ou `npm run test:coverage` (com relatório em `coverage/`), a partir de `src/frontend`.
- **Resultado atual**: 9 arquivos, **57 testes, 57 aprovados** (também executados no CI, ver Seção 5.2).

### Tabela de Cobertura de Testes Web:

| Componente Web | Arquivo | Tipo de Teste | Cenários Validados | Status da Suíte |
| :--- | :--- | :--- | :--- | :---: |
| **Validações de formulário** | `utils/validacao.test.js` | Unitário | Nome obrigatório/limite de 150; e-mail obrigatório/formato; senha mínima de 8; confirmação de senha; filtro de erros; mapeamento de `detalhes` de `DADOS_INVALIDOS` (6) | ✔️ Passou |
| **Cliente HTTP (`api.js`)** | `services/api.test.js` | Unitário | `extrairErro` com AxiosError, `Error` com `cause`, falha de rede, erro sem resposta e resposta fora do envelope; interceptor injeta `Bearer` só com token; `401 NAO_AUTENTICADO` encerra a sessão e `401 CREDENCIAIS_INVALIDAS` não (9) | ✔️ Passou |
| **Sessão (`localStorage`)** | `auth/sessao.test.js` | Unitário | Salvar/restaurar; descarte de sessão expirada, corrompida, com perfil inválido ou sem token; limpeza (5) | ✔️ Passou |
| **AuthProvider** | `auth/AuthProvider.test.jsx` | Componente | Início anônimo; restauração de sessão válida e não de expirada; `entrar` persiste e `sair` limpa; `atualizarUsuario` sincroniza memória e armazenamento; expiração automática por temporizador (6) | ✔️ Passou |
| **Guardiões de rota** | `auth/RouteGuards.test.jsx` | Componente | `RequireAuth` redireciona visitante ao login e libera autenticado; `SomenteVisitante` libera visitante e manda autenticado à home (4) | ✔️ Passou |
| **Menu da conta** | `components/MenuConta.test.jsx` | Componente | Visitante vê Entrar/Criar conta; autenticado abre o menu (`aria-expanded`), acessa Minha conta e sai limpando o token; fecha com `Esc` (3) | ✔️ Passou |
| **Tela de Login** | `pages/Login.test.jsx` | Integração de página | Validação sem chamar a API; e-mail mal formado; login com sucesso inicia sessão e vai à home; retorno à rota privada de origem; mensagem de `CREDENCIAIS_INVALIDAS`; botão desabilitado durante o envio; ausência de aviso sem estado de navegação (7) | ✔️ Passou |
| **Tela de Cadastro** | `pages/Cadastro.test.jsx` | Integração de página | Perfil obrigatório; avanço e retorno entre etapas mantendo a escolha; validação dos dados; cadastro + login automático + home; `EMAIL_JA_CADASTRADO` no campo; `DADOS_INVALIDOS` distribuído nos campos; falha do login automático leva ao login com aviso (7) | ✔️ Passou |
| **Tela Minha conta** | `pages/Conta/Conta.test.jsx` | Integração de página | Carrega o usuário pela API; erro de carregamento com "Tentar novamente"; salvar só com alteração e reflexo do nome no cabeçalho/sessão; `EMAIL_JA_CADASTRADO`; validação da troca de senha; troca com sucesso limpa o formulário; `SENHA_ATUAL_INCORRETA`; confirmação de exclusão cancelável; exclusão encerra sessão e leva ao login com aviso; `409` de reservas ativas mantém a conta e mostra o motivo (10) | ✔️ Passou |

---

# 5. Instruções de Implantação e DevOps Web

*(Esta seção atende diretamente à rubrica **H35c**)*

## 5.1. Conteinerização da Aplicação Web

A interface Web é dockerizada com uma imagem **multi-stage** ([src/frontend/Dockerfile](../src/frontend/Dockerfile)):

1. **Estágio de build** (`node:22-alpine`): instala as dependências com `npm ci` (determinístico, baseado no `package-lock.json`) e gera o build estático de produção com `vite build`. A URL da API é injetada em tempo de build pelo argumento `VITE_API_URL`.
2. **Estágio de runtime** (`nginx:1.27-alpine`): copia apenas o diretório `dist/` gerado — a imagem final não contém Node, `node_modules` nem código-fonte, apenas o Nginx servindo os arquivos estáticos.

Otimizações aplicadas:

- **Cache de assets**: os arquivos em `dist/assets/` recebem hash de conteúdo no nome (padrão do Vite), então o Nginx os serve com `Cache-Control: public, max-age=31536000, immutable`; já o `index.html` é servido com `no-cache`, garantindo que novos deploys sejam refletidos imediatamente ([src/frontend/nginx.conf](../src/frontend/nginx.conf)).
- **Compressão gzip** habilitada para HTML, CSS, JS, JSON e SVG.
- **Code splitting de vendors**: o `vite.config.js` separa `react`/`react-dom`/`react-router-dom` e `axios` em chunks próprios, que mudam com menos frequência que o código da aplicação e permanecem no cache do navegador entre deploys.
- **Fallback de SPA**: qualquer rota do React Router é reescrita para `index.html` pelo Nginx.
- **Contexto de build enxuto**: o `.dockerignore` exclui `node_modules`, `dist` e arquivos `.env` locais.

Para subir a stack completa (banco + API + web):

```bash
docker compose up --build
# Web: http://localhost:3000 — API: http://localhost:8080
```

- **Caminho do Dockerfile do Frontend Web**: [src/frontend/Dockerfile](../src/frontend/Dockerfile)

---

## 5.2. Proposta de Infraestrutura de Deploy e Automação de Builds

Abaixo, apresente a proposta teórica de como o build de produção seria gerido e publicado. **Nota:** Não há cobrança de deploy prático na nuvem para esta disciplina; a avaliação consiste na demonstração teórica do plano de implantação/hospedagem e nos testes de interface executados localmente.

### Integração contínua (implementada)

O workflow [.github/workflows/frontend-ci.yml](../.github/workflows/frontend-ci.yml) roda no GitHub Actions a cada `push` e `pull_request` que altere `src/frontend/**`, nos mesmos moldes do CI do backend: instala o Node.js 22 com cache do npm, executa `npm ci` (instalação determinística pelo `package-lock.json`), `npm run lint`, `npm test` (suíte Vitest da Seção 4) e `npm run build` (build de produção do Vite). Qualquer falha de lint, teste ou build bloqueia o PR. O artefato `dist/` gerado é o mesmo que o `Dockerfile` da Seção 5.1 empacota, o que torna o passo de publicação (abaixo) uma extensão natural deste pipeline.

- **Serviço de Hospedagem Planejado**: (Ex: `Vercel`, `Netlify`, `GitHub Pages`).
- **Proposta de Fluxo Contínuo**: Explique como o build estático de produção seria planejado de forma automatizada no repositório (ex: GitHub Actions disparando build/teste a cada push).
- **Tratamento de Variáveis e Integração**: Descreva de forma textual como o frontend web se comunicaria com as URLs de variáveis de ambiente secretas em produção para apontar para as APIs distribuídas sem hardcode.

---

# 6. Referências Acadêmicas e de Engenharia

[Registre as fontes técnicas, documentação de frameworks (React, Angular) ou livros sobre usabilidade que inspiraram a solução.]

1. **NIELSEN, Jakob**. *Projetando Websites*: Usabilidade Desenvolvido por Jakob Nielsen. Rio de Janeiro: Campus, 2000.
2. **KRUG, Steve**. *Não me faça pensar*: Uma abordagem de bom senso à usabilidade na Web. Rio de Janeiro: Alta Books, 2014.
3. **META**. *React: Reference*. Disponível em: <https://react.dev/reference/react>. Acesso em: 28 out. 2026.
4. **VOIDZERO**. *Vite: Guide*. Disponível em: <https://vite.dev/guide/>. Acesso em: 28 out. 2026.
5. **REMIX**. *React Router: Declarative mode*. Disponível em: <https://reactrouter.com/start/declarative/routing>. Acesso em: 28 out. 2026.
6. **AXIOS**. *Interceptors*. Disponível em: <https://axios-http.com/docs/interceptors>. Acesso em: 28 out. 2026.
7. **VITEST**. *Getting Started*. Disponível em: <https://vitest.dev/guide/>. Acesso em: 28 out. 2026.
8. **TESTING LIBRARY**. *Guiding Principles* e *Queries*. Disponível em: <https://testing-library.com/docs/>. Acesso em: 28 out. 2026.
9. **W3C**. *ARIA Authoring Practices Guide (APG)*: padrões *Menu Button* e *Dialog (Modal)*. Disponível em: <https://www.w3.org/WAI/ARIA/apg/patterns/>. Acesso em: 28 out. 2026.
10. **MICROSOFT**. *Enable Cross-Origin Requests (CORS) in ASP.NET Core*. Disponível em: <https://learn.microsoft.com/aspnet/core/security/cors>. Acesso em: 28 out. 2026.

