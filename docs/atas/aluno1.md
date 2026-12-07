# 📊 Portal de Acompanhamento e Avaliação: Aluno 1

- **Nome Completo**: Gabriel Eger
- **Usuário do GitHub**: `GabrielEger2`
- **Função Pretendida**: APIs Backend / DevOps

---

## 📈 Histórico de Participação por Etapa

| Etapa | % Participação | Commits |
| :---: | :---: | :---: |
| Etapa 5 | `—` (não computa) | `0` |
| Etapa 4 | `93%` | `6` |
| Etapa 3 | `95%` | `6` |
| Etapa 2 | `96%` | `13` |
| Etapa 1 | `87%` | `5` |

**Participação Final**: 93%

---

## 🔍 Avaliação por Etapa

### 🏁 ETAPA 5 - Fechamento do Projeto
*   **Participação**: não computada nesta etapa — Commits: `0`
*   **Entregas**: sem commits próprios na etapa.
*   **Parecer do Professor**: No conjunto do projeto, sustentou a base da API, a autenticação e o RF-101 nas três camadas.

### 🏗️ ETAPA 4 - Interface Móvel Integrada
*   **Participação**: `93%` — Commits: `6`
*   **Funcionalidades em que atuou** (do total de 8 do app móvel):
    - F1 — Cadastro, login e conta (RF-101): autor principal das telas, sessão e integração com a API — `57ddd21`
    - F2 — Gestão de hospedagens (RF-102): converteu telas e componentes para React Native, com câmera e AsyncStorage reais (compartilhada) — `1ea1d3b`
    - F5 — Bloqueio de datas (parte de RF-105): converteu o modal para o app (contribuição pontual) — `1ea1d3b`
*   **Atividades Entregues**:
    - Autenticação, cadastro e Minha conta no app (H38b/H35b) — `57ddd21`: `AuthProvider`, `LoginScreen`, `CadastroScreen`, `Conta/*`, serviços e validações.
    - Configuração Expo e migração do módulo de gestão para componentes nativos (H38b, T4.1) — `a36ff30`, `1ea1d3b`.
    - Testes de login, cadastro e sessão e adequação dos testes de gestão ao Jest (H38c, T4.6) — `44ee86c`, `1ede441`.
    - Ajuste de URL da API e CORS para o Expo (H35b) — `5000968`.
*   **Atividades Pendentes/Incompletas**:
    - Telas de conta não descritas na Seção 2.1 e sem prints.
    - Suas tarefas não constam no Quadro de Contribuição (T4.1 aparece em nome de outra pessoa).
*   **Parecer do Professor**: Implementou o RF-101 e transformou o módulo de gestão em um app React Native de fato. Código concentrado em 21/11 e pouco documentado.

### 🏗️ ETAPA 3 - Etapa 3: Interface Web Responsiva
*   **Participação**: `95%` — Commits: `6`
*   **Funcionalidades em que atuou** (do total de 6 do front-end web):
    - F1 — Login, cadastro em duas etapas, Minha conta e menu da conta (RF-101): implementou as telas e a integração com a API — `ab2e89d`
    - F6 — Base do cliente web (estado de sessão/rotas privadas, interceptor Axios, tokens de sessão, Docker/Nginx e CORS): implementou — `48a0113`, `65037d7`, `a711709`, `f355b7b`, `ab2e89d`
*   **Atividades Entregues**:
    - Telas Login, Cadastro, Conta, AuthProvider, RouteGuards e Home (H37b, T3.3/T3.5) — `ab2e89d`: ~3.900 linhas, com validação, tratamento dos códigos de erro da API e estados de carregamento.
    - Consumo da API de conta e interceptor de sessão expirada (H35b, T3.4) — `ab2e89d`, `f355b7b`.
    - Boilerplate do client, Docker, Nginx e pipeline de CI do front-end `frontend-ci.yml` (H37b/H35c, T3.1/T3.7/T3.8) — `48a0113`, `65037d7`, `a711709`.
    - Testes automatizados de Login, Cadastro, Conta, sessão, guardas e cliente HTTP (H37c, T3.6) — `ab2e89d`: 57 testes.
*   **Atividades Pendentes/Incompletas**:
    - Boa parte do código chegou em um único commit grande (`ab2e89d`); prefira commits menores.
*   **Parecer do Professor**: Autor do núcleo do front-end (RF-101) e da infraestrutura de sessão/rotas, com código e testes consistentes. Presença em 18/10 e 28/10, com um commit concentrando a maior parte da entrega.

### 🏗️ ETAPA 2 - Etapa 2: APIs, Web Services e Persistência de Dados Distribuída
*   **Participação**: `96%` — Commits: `13`
*   **Funcionalidades em que atuou** (do total de 10 do sistema):
    - F1 — Cadastro, login e autenticação JWT: implementou (BCrypt, `TokenService`, `AuthService`) — `c7a7cb2`, `625ea86`
    - F2 — Gestão da própria conta (consulta, atualização, troca de senha, exclusão lógica): implementou e testou — `eb4f95f`, `697843c`
    - F8 — Contêineres (Dockerfile e docker-compose API + SQL Server): implementou — `45f5a65`, `bec25b8`
*   **Atividades Entregues**:
    - Boilerplate da API, roteamento e inicialização (H36b, T2.1) — `c7a7cb2`: estrutura modular ASP.NET Core 8, Swagger e `/health`.
    - Autenticação/Autorização JWT (H36b, T2.4) — `c7a7cb2`, `625ea86`: emissão e validação de token, BCrypt, `AuthServiceTests`.
    - CRUD de usuários (H36b) — `eb4f95f`, `697843c`: ~190 linhas de código e 20 cenários de teste em `UsuarioServiceTests`.
    - Dockerfile e docker-compose (H35c, T2.7) — `45f5a65`, `bec25b8`: API + SQL Server com healthcheck e volume; documentação nas seções 3.3 e 5.1.
*   **Atividades Pendentes/Incompletas**:
    - Seção 3.3 ainda cita a coluna `senha_hash`, enquanto o schema usa `SenhaHash`; alinhar.
    - Os endpoints de usuários/autenticação e seus testes não aparecem no Quadro de Cobertura da Seção 4.
*   **Parecer do Professor**: Participação muito consistente: base do backend, segurança, usuários e contêineres, com código real, testes e documentação, distribuídos entre 13/09 e 11/10. Os commits de 18/10 (cliente web e Dockerfile do frontend) já pertencem à Etapa 3. Corrija os dois pontos de coerência documental.

### 🏗️ ETAPA 1 - Contexto e Planejamento da Solução Distribuída
*   **Participação**: `87%` — Commits: `5`
*   **Atividades Entregues**:
    - Especificação de Contratos de API (H36a, T1.7): seção 5 de `docs/contexto.md` — commits `6dfa7b0` (adição da especificação) e `04415f8` (tabela resumo de endpoints), com payloads de requisição/resposta em JSON, códigos de erro padronizados e regras de acesso — conteúdo maduro e pronto para orientar a Etapa 2.
    - Wireframes do Frontend Móvel e Fluxo de Gestos (H38a, T1.9): seção 7 de `docs/contexto.md` — commit `69869a9`, com fluxograma de navegação (Mermaid), descrição de gestos nativos (swipe, pull-to-refresh, bottom sheets) e 8 imagens de wireframe vinculadas aos endpoints correspondentes.
    - Governança da equipe: preencheu sua própria linha em `STUDENTS.md` (commit `aec495e`) e sua própria linha no Catálogo de Serviços Web (seção 3), que estava com o placeholder `[Nome do Aluno]` na coluna "Responsável" do "Serviço de Autenticação e Usuários" (commit `bf7166b`).
*   **Atividades Pendentes/Incompletas**:
    - Nenhuma das tarefas sob sua responsabilidade ficou pendente nesta etapa.
*   **Parecer do Professor**: Entregas de alta qualidade técnica, com contratos de API detalhados o suficiente para orientar diretamente o desenvolvimento da Etapa 2 e wireframes móveis bem conectados ao fluxo de navegação. Nesta rodada você também regularizou seu próprio cadastro em `STUDENTS.md` e sua linha no catálogo de serviços, reagindo bem ao apontamento anterior de governança. Os commits desta etapa continuam concentrados em poucas datas (23/08, 30/08 e 06/09); vale manter o ritmo de revisão ao longo do cronograma, e não apenas em sessões isoladas.
