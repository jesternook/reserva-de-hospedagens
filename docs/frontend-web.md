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
| **H37b** | `T3.2` | `ATV3.1` | Estilização Global, Layout Base Responsivo e Temas (CSS) | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 1.1 e 1.2](#11-identidade-visual-da-interface-web) | [X] |
| **H37b** | `T3.3` | `ATV3.1` | Desenvolvimento das Telas Chaves: telas de gestão de hospedagens do proprietário (minhas hospedagens, cadastro, edição, exclusão e bloqueio de datas) | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 2.1](#21-telas-implementadas) | [X] |
| **H37b** | `T3.3` | `ATV3.1` | Desenvolvimento das Telas Chaves (Home, Cadastro, Dashboards) | [Nome do Aluno 3] | `username3` | `⌛ Não Iniciado` | [Seção 2.1](#21-telas-implementadas) | [ ] |
| **H37b** | `T3.3` | `ATV3.1` | Desenvolvimento das Telas Chaves: telas de busca e detalhes do imóvel (e calendário de disponibilidade) | Nico Rocha da Costa | `jesternook` | `✔️ Entregue` | [Seção 2.1](#21-telas-implementadas) | [x] |
| **H37b** | `T3.3` | `ATV3.1` | Desenvolvimento das Telas Chaves: Login, Cadastro (duas etapas), Minha conta (dados, senha, exclusão) e menu da conta | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 2.1](#21-telas-implementadas) | [X] |
| **H35b** | `T3.4` | `ATV3.1` | Consumo Assíncrono da API backend (Services HTTP / Axios) | Maria Eduarda Borges | `mariaesborges` | `✔️ Entregue` | [Seção 3.2](#32-servicos-de-chamada-a-api) | [X] |
| **H35b** | `T3.4` | `ATV3.1` | Consumo Assíncrono da API backend (Services HTTP / Axios): implementação do serviço de busca e disponibilidade no front-end web | Nico Rocha da Costa | `jesternook` | `✔️ Entregue` | [Seção 3.2](#32-servicos-de-chamada-a-api) | [x] |
| **H35b** | `T3.4` | `ATV3.1` | Consumo Assíncrono da API backend: endpoints de conta (`GET/PUT/DELETE /usuarios/{id}`, `PUT /usuarios/{id}/senha`), interceptor de sessão expirada e normalização de erros; CORS na API | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 3.2](#32-servicos-de-chamada-a-api) | [X] |
| **H35b** | `T3.4` | `ATV3.1` | Consumo Assíncrono da API backend (Services HTTP / Axios): integração das operações de gestão de hospedagens e bloqueios de calendário | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 3.2](#32-servicos-de-chamada-a-api) | [X] |
| **H37b** | `T3.5` | `ATV3.1` | Gerenciamento de Estado Global do Cliente (Auth, Rotas Privadas) | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 2.2](#22-rotas-e-estado-de-autenticacao) | [X] |
| **H37c** | `T3.6` | `ATV3.2` | Desenvolvimento de Testes Modernos (Jest / Testing Library / Cypress) | [Nome do Aluno 6] | `username6` | `⌛ Não Iniciado` | [Seção 4.1](#41-arquivos-de-testes) | [ ] |
| **H37c** | `T3.6` | `ATV3.2` | Desenvolvimento de Testes Modernos (Jest / Testing Library / Cypress): testes de filtros e paginação da busca de hospedagens | Nico Rocha da Costa | `jesternook` | `✔️ Entregue` | [Seção 4.1](#41-arquivos-de-testes) | [x] |
| **H37c** | `T3.6` | `ATV3.2` | Desenvolvimento de Testes Modernos: configuração do Vitest + Testing Library e suíte das telas de Login, Cadastro, Minha conta, sessão, guardiões de rota e cliente HTTP (57 testes) | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 4.1](#41-arquivos-de-testes) | [X] |
| **H37c** | `T3.6` | `ATV3.2` | Desenvolvimento de Testes Modernos: testes unitários de serviços com mocks/fallbacks resilientes (`gestaoHospedagemService`) e testes de interface de componentes (`ConfirmarExclusaoModal`) (23 testes) | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 4.1](#41-arquivos-de-testes) | [X] |
| **H35c** | `T3.7` | `ATV3.1` | Configuração de Build, Otimização (Assets, Caching) e Docker | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 5.1](#51-conteinerizacao-da-aplicacao-web) | [X] |
| **H37c** | `T3.8` | `ATV3.2` | Proposta de Implantação e Pipeline de CI/CD Web | [Nome do Aluno 5] | `username5` | `⌛ Não Iniciado` | [Seção 5.2](#52-proposta-de-infraestrutura-de-deploy-e-automacao-de-builds) | [ ] |
| **H37c** | `T3.8` | `ATV3.2` | Pipeline de CI do front-end no GitHub Actions (lint, testes e build a cada push/PR) | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 5.2](#52-proposta-de-infraestrutura-de-deploy-e-automacao-de-builds) | [X] |

---

# 1. Escopo e Diretrizes da Interface Web

A interface Web da plataforma de Reserva de Hospedagens foi concebida sob o paradigma de **Single Page Application (SPA) em React 19**, empacotada pelo **Vite**, com roteamento no cliente pelo **React Router 7** e comunicação HTTP assíncrona orientada a serviços REST via **Axios**. Ela atende tanto aos hóspedes em busca de acomodações quanto aos proprietários no gerenciamento de seus imóveis e aos usuários na administração de suas contas.

A aplicação **não contém regra de negócio**: toda leitura e escrita passa pela Web API REST da Etapa 2 (`/api/v1`, JSON sobre HTTP), que valida os dados, aplica as regras e persiste no SQL Server. Na topologia distribuída, o navegador conversa diretamente com a API em outra origem (`localhost:5173` ou `:3000` → `localhost:8080`); por isso a API libera essas origens por **CORS** e a autenticação é **stateless**, com o JWT emitido no login enviado como `Authorization: Bearer` em cada requisição através de tokens armazenados em `localStorage`.

Nesta etapa foram consolidadas as entregas de:
1. **Autenticação e Gestão da Própria Conta (RF-101 / Gabriel Eger)**: login, cadastro em duas etapas, "Minha conta" (dados pessoais, troca de senha e exclusão) e menu da conta no cabeçalho, com gestão de sessão e testes unitários/integração.
2. **Estilização Global e Gestão de Hospedagens do Proprietário (RF-102 / Luanna Gyovana)**: painel completo de gestão de propriedades, cadastro, edição, exclusão lógica, gerenciamento de bloqueios de calendário e tokens globais de design system.
3. **Busca e Detalhes de Hospedagem (RF-103 / Nico Rocha)**: filtros de busca, paginação, resultados em cards responsivos, tela de detalhes com galeria de imagens e calendário de disponibilidade.

Premissas de UX/UI priorizadas, alinhadas aos wireframes de [contexto.md, Seção 6.2](contexto.md#62-wireframes-web): **retorno imediato** (validação no cliente antes da requisição e mensagens da API mapeadas para o campo correspondente), **acessibilidade** (rótulos vinculados por `label/for`, erros anunciados com `role="alert"`, menu com `aria-expanded`/`role="menu"`, diálogo de confirmação com foco gerenciado e fechamento por `Esc`), **prevenção de erro** nas ações destrutivas (confirmação antes de excluir conta ou imóvel, motivo retornado exibido claramente) e **responsividade** (RNF-103) com layouts fluidos para mobile e desktop.

## 1.1. Identidade Visual da Interface Web

A identidade visual foi construída com um Design System em CSS nativo estruturado em variáveis semânticas ([src/frontend/src/index.css](../src/frontend/src/index.css) e [src/frontend/src/styles/componentes.css](../src/frontend/src/styles/componentes.css)), garantindo padronização, manutenibilidade e alta performance de renderização sem dependência de bibliotecas pesadas de terceiros:

- **Paleta de Cores e Tokens**:
  - **Primária**: Azul Profundo institucional (`#1E3A8A` / `#2D3448`), com variantes de hover (`#1D4ED8` / `#1F2535`).
  - **Secundária / Acento**: Turquesa Imobiliário (`#0D9488` e hover `#0F766E`), trazendo modernidade às ações de exploração.
  - **Superfícies e Fundos**: Fundo suave `#F8FAFC` / `#EDF0F7`, cartões e modais em branco `#FFFFFF` com bordas sutis `#E2E8F0` / `#C5CBD9` e sombras suaves.
  - **Estados e Feedback**:
    - Sucesso / Publicado: `#16A34A` / `#067647` com fundo suave `#DCFCE7`
    - Aviso / Pausado: `#D97706` com fundo `#FEF3C7`
    - Perigo / Erro / Excluído: `#DC2626` / `#B42318` com fundo `#FEE2E2`
- **Tipografia**: Pilha de fontes nativas do sistema (`system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`), sem fontes externas, proporcionando carregamento instantâneo e aparência nativa.
- **Componentes Base e Padrões de Layout**:
  - Botões modulares (`.btn`, `.btn-primary`, `.btn-outline`, `.btn-danger`) e componentes semânticos (`Button`, `FormField`, `Alert`, `ConfirmDialog`, `AuthCard`, `MenuConta`).
  - Badges de status em pílula (`.badge`), modais com backdrop com desfoque (`backdrop-filter`) e animações suaves (`fadeIn`, `slideUp`).
  - Grid fluido e responsivo para visualização em cartões (`.grid-cards`) e tabelas estruturadas.

---

# 2. Desenvolvimento de Páginas e Componentes


Abaixo se encontra as interfaces visuais que foram implementadas nos diretórios de código em [src/frontend/](src/frontend/).

## 2.1. Telas Implementadas

### 2.1.1. Módulo de Autenticação e Gestão de Conta (Gabriel Eger)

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

### 2.1.2. Módulo de Gestão de Hospedagens do Proprietário (Luanna Gyovana)

Abaixo detalham-se as interfaces e componentes desenvolvidos, comprovando a correspondência direta com os wireframes da Etapa 1 e o consumo rigoroso de todos os contratos de API de **Gestão de Hospedagens**.

#### Matriz de Rastreabilidade: Wireframes da Etapa 1 vs. Endpoints vs. Componentes Web

| Wireframe de Origem (Etapa 1) | Endpoint Consumido | Método HTTP | Componente / Página no Front-end | Responsabilidade Técnica |
| :--- | :--- | :---: | :--- | :--- |
| `Gestão de hospedagens (minhas hospedagens) - Proprietário.png` | `/api/v1/gestao-hospedagens/minhas-propriedades` | `GET` | `src/frontend/src/pages/GestaoHospedagens.jsx` | Painel do proprietário com abas superiores, listagem em cards responsivos e filtros por status (`PUBLICADO`, `PAUSADO`). |
| `Cadastro de hospedagem - Proprietário.png` | `/api/v1/gestao-hospedagens` | `POST` | `src/frontend/src/components/HospedagemFormModal.jsx` | Formulário completo com validação de dados básicos, endereço (CEP, logradouro, número, bairro, cidade, UF) e múltiplas fotos. |
| `Edição de hospedagem - Proprietário.png` | `/api/v1/gestao-hospedagens/{id}` | `PUT` | `src/frontend/src/components/HospedagemFormModal.jsx` | Atualização cadastral integral da acomodação (título, descrição, capacidade, preço e status). |
| Detalhes da Acomodação (Proprietário) | `/api/v1/gestao-hospedagens/{id}` | `GET` | `src/frontend/src/components/DetalhesHospedagemModal.jsx` | Modal de visualização dos dados cadastrais completos, galeria de imagens e auditoria diretamente do banco. |
| `Excluir hospedagem - Proprietário.png` | `/api/v1/gestao-hospedagens/{id}` | `DELETE` | `src/frontend/src/components/ConfirmarExclusaoModal.jsx` | Diálogo de confirmação para desativação lógica (*soft delete*), mantendo a integridade referencial com reservas anteriores. |
| `Gerenciar datas de hospedagem - Proprietário.png` | `/api/v1/gestao-hospedagens/{id}/bloqueios` | `POST` | `src/frontend/src/components/GerenciarBloqueioModal.jsx` | Bloqueio manual de intervalos de datas no calendário (CheckIn, CheckOut, Motivo) para manutenção ou reformas. |

#### Descrição Detalhada dos Componentes e Fluxos Operacionais

1. **Painel do Proprietário com Navegação por Abas (`GestaoHospedagens.jsx`)**:
   - Conforme especificado no wireframe `Gestão de hospedagens (minhas hospedagens) - Proprietário.png`, a interface disponibiliza abas superiores chave: **Minhas Hospedagens**, **Reservas Recebidas** e **Avaliações dos Hóspedes**.
   - Na aba principal, consome `GET /api/v1/gestao-hospedagens/minhas-propriedades`. Cada card exibe a foto principal, título, localização (cidade/UF), status com badges coloridos (`PUBLICADO` em verde, `PAUSADO` em amarelo), valor formatado em reais e capacidade de hóspedes.
   - Fornece filtros rápidos (Todas, Publicadas, Pausadas) e estado vazio (*empty state*) instrutivo.

2. **Formulário de Cadastro e Edição (`HospedagemFormModal.jsx`)**:
   - **No Cadastro**: consome `POST /api/v1/gestao-hospedagens`. O proprietário insere título, descrição, endereço completo com CEP (8 dígitos numéricos), logradouro, número, complemento, bairro, cidade, estado (UF de 2 letras), capacidade máxima, valor da diária e links diretos para fotos.
   - **Na Edição**: aciona antecipadamente `GET /api/v1/gestao-hospedagens/{id}` para carregar o registro completo e, na submissão, dispara `PUT /api/v1/gestao-hospedagens/{id}` para atualizar as informações comerciais e alternar o status do anúncio.

3. **Modal de Detalhes Completos (`DetalhesHospedagemModal.jsx`)**:
   - Consome explicitamente `GET /api/v1/gestao-hospedagens/{id}` com autenticação Bearer JWT de proprietário titular, trazendo dados do proprietário, galeria completa de imagens, endereço estruturado e carimbos de auditoria (`CriadoEm` e `AtualizadoEm`).

4. **Gerenciador de Bloqueio de Datas (`GerenciarBloqueioModal.jsx`)**:
   - Fiel ao wireframe `Gerenciar datas de hospedagem - Proprietário.png`, permite interditar períodos manuais na agenda. Consome `POST /api/v1/gestao-hospedagens/{id}/bloqueios`, validando se a data final é posterior à data inicial do bloqueio e exibindo os períodos interditados confirmados na sessão.

5. **Confirmação de Exclusão (`ConfirmarExclusaoModal.jsx`)**:
   - Atende ao wireframe `Excluir hospedagem - Proprietário.png`. Evita remoções acidentais e executa `DELETE /api/v1/gestao-hospedagens/{id}`, aplicando o soft delete (status `EXCLUIDO`) e notificando o proprietário.

### 2.1.3. Módulo de Busca e Detalhes de Hospedagem (Nico Rocha)

Este módulo contempla a implementação das telas de busca de hospedagens e visualização detalhada de cada hospedagem, incluindo o calendário de disponibilidade. As telas foram desenvolvidas com base nos wireframes desenvolvidos na Etapa 1, e a integração com a API backend foi realizada utilizando os serviços HTTP correspondentes.

1. **Tela de Busca de Hospedagens**:
   - A tela de busca permite que os usuários filtrem as hospedagens disponíveis com base em critérios como localização, datas, número de hóspedes e preço. A interface consome o endpoint `GET /api/v1/hospedagens` com parâmetros de consulta para aplicar os filtros.
   - Os resultados são exibidos em uma grade responsiva de cards, cada um mostrando a imagem principal da hospedagem, título, localização e preço por noite.
   - O campo de localização possui autocomplete, permitindo que os usuários selecionem cidades válidas, enquanto os campos de datas utilizam um calendário interativo para seleção de check-in e check-out.
   - A paginação é implementada para lidar com grandes volumes de resultados, e os usuários podem navegar entre as páginas de resultados sem recarregar a página inteira, mantendo a experiência de SPA.

   ![tela de busca](img/telas-frontweb/tela-busca.jpeg)

2. **Tela de Detalhes da Hospedagem**:
   - Ao clicar em uma hospedagem na tela de busca, os usuários são redirecionados para a tela de detalhes da hospedagem, que consome o endpoint `GET /api/v1/hospedagens/{id}` para obter informações detalhadas.
   - A tela exibe uma galeria de imagens, descrição completa, informações sobre capacidade, local e preço.
   - O calendário de disponibilidade é integrado à API para mostrar as datas disponíveis e bloqueadas, permitindo que os usuários selecionem datas válidas para reserva.
   - Um botão de ação permite que os usuários iniciem o processo de reserva (módulo de reserva pendente para o funcionamento completo).
   ![tela hospedagem](img/telas-frontweb/tela-hospedagem-detalhes.jpeg)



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

**Serviço de Busca de Hospedagens**, implementado em [hospedagemService.js](../src/frontend/src/services/hospedagemService.js):

- **`listarHospedagens(filtros)`**: `GET /api/v1/hospedagens` com query string de filtros (cidade, checkIn, checkOut, capacidadeHospedes, precoMinimo, precoMaximo, pagina, tamanhoPagina). Retorna `{ hospedagens: [] }`.
- **`buscarHospedagemPublica(id)`**: `GET /api/v1/hospedagens/{id}` para exibir detalhes de hospedagem sem autenticação (para links públicos).
- **`**verificarDisponibilidade(id, periodo)`**: `GET /api/v1/hospedagens/{id}/disponibilidade` para exibir os dias bloqueados no calendário, e trazer hospedagens disponíveis na busca.
- **`listarMunicipios()`**: `GET https://servicodados.ibge.gov.br/api/v1/localidades` para popular o autocomplete de cidades na tela de busca.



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
- **Resultado atual**: 11 arquivos, **80 testes, 80 aprovados** (também executados no CI, ver Seção 5.2).

### Tabela de Cobertura de Testes Web:

| Componente Web | Arquivo | Tipo de Teste | Cenários Validados | Status da Suíte |
| :--- | :--- | :--- | :--- | :---: |
| **Serviço de Gestão de Hospedagens** | `services/gestaoHospedagemService.test.js` | Unitário | Leitura com dados reais e fallback local em falha de rede; criação com status 401/403/400 e fallback; busca por id; atualização via PUT e local; exclusão lógica; criação de bloqueio e fallback (16) | ✔️ Passou |
| **Modal de Confirmação de Exclusão** | `components/ConfirmarExclusaoModal.test.jsx` | Componente | Renderização condicional (`isOpen`/`null`); exibição de título e alertas; cancelamento e fechamento sem chamar API; exclusão bem-sucedida acionando callbacks de sucesso; exibição de mensagens de erro em caso de falha da API (7) | ✔️ Passou |
| **Validações de formulário** | `utils/validacao.test.js` | Unitário | Nome obrigatório/limite de 150; e-mail obrigatório/formato; senha mínima de 8; confirmação de senha; filtro de erros; mapeamento de `detalhes` de `DADOS_INVALIDOS` (6) | ✔️ Passou |
| **Cliente HTTP (`api.js`)** | `services/api.test.js` | Unitário | `extrairErro` com AxiosError, `Error` com `cause`, falha de rede, erro sem resposta e resposta fora do envelope; interceptor injeta `Bearer` só com token; `401 NAO_AUTENTICADO` encerra a sessão e `401 CREDENCIAIS_INVALIDAS` não (9) | ✔️ Passou |
| **Sessão (`localStorage`)** | `auth/sessao.test.js` | Unitário | Salvar/restaurar; descarte de sessão expirada, corrompida, com perfil inválido ou sem token; limpeza (5) | ✔️ Passou |
| **AuthProvider** | `auth/AuthProvider.test.jsx` | Componente | Início anônimo; restauração de sessão válida e não de expirada; `entrar` persiste e `sair` limpa; `atualizarUsuario` sincroniza memória e armazenamento; expiração automática por temporizador (6) | ✔️ Passou |
| **Guardiões de rota** | `auth/RouteGuards.test.jsx` | Componente | `RequireAuth` redireciona visitante ao login e libera autenticado; `SomenteVisitante` libera visitante e manda autenticado à home (4) | ✔️ Passou |
| **Menu da conta** | `components/MenuConta.test.jsx` | Componente | Visitante vê Entrar/Criar conta; autenticado abre o menu (`aria-expanded`), acessa Minha conta e sai limpando o token; fecha com `Esc` (3) | ✔️ Passou |
| **Tela de Login** | `pages/Login.test.jsx` | Integração de página | Validação sem chamar a API; e-mail mal formado; login com sucesso inicia sessão e vai à home; retorno à rota privada de origem; mensagem de `CREDENCIAIS_INVALIDAS`; botão desabilitado durante o envio; ausência de aviso sem estado de navegação (7) | ✔️ Passou |
| **Tela de Cadastro** | `pages/Cadastro.test.jsx` | Integração de página | Perfil obrigatório; avanço e retorno entre etapas mantendo a escolha; validação dos dados; cadastro + login automático + home; `EMAIL_JA_CADASTRADO` no campo; `DADOS_INVALIDOS` distribuído nos campos; falha do login automático leva ao login com aviso (7) | ✔️ Passou |
| **Tela Minha conta** | `pages/Conta/Conta.test.jsx` | Integração de página | Carrega o usuário pela API; erro de carregamento com "Tentar novamente"; salvar só com alteração e reflexo do nome no cabeçalho/sessão; `EMAIL_JA_CADASTRADO`; validação da troca de senha; troca com sucesso limpa o formulário; `SENHA_ATUAL_INCORRETA`; confirmação de exclusão cancelável; exclusão encerra sessão e leva ao login com aviso; `409` de reservas ativas mantém a conta e mostra o motivo (10) | ✔️ Passou |
| **Tela Home** | `pages/Home.test.jsx` | Integração de página | Confirma o envio correto de busca (com os filtros) para o hook `useBuscaHospedagens`; avança para as páginas seguintes ao clicar em "Próxima" e reseta automaticamente a navegação para a página 1 sempre que novos filtros são aplicados; verifica os estados da interface, para carregando (exibe indicador visual), erro (exibe mensagem) e vazio (exibe mensagem de feedback); renderiza o link da tela de detalhes com o ID da hospedagem, propaga os parâmetros de busca(`checkIn`, `checkOut`, `capacidadeHospedes`) via URL params no link do card (8)  | ✔️ Passou |
| **Calendário de Disponibilidade** | `components/hospedagem/CalendarioDisponibilidade.test.jsx` | Componente | Verifica se datas fora dos períodos bloqueados permanecem ativas para seleção; confirma a exibição de mensagem de erro na interface quando a consulta de dilponibilidade falha (2) | ✔️ Passou |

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

