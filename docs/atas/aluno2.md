# 📊 Portal de Acompanhamento e Avaliação: Aluno 2

- **Nome Completo**: Luanna Gyovana Rodrigues da Silva
- **Usuário do GitHub**: `luannagyo`
- **Função Pretendida**: APIs Backend / Frontend Web

---

## 📈 Histórico de Participação por Etapa

| Etapa | % Participação | Commits |
| :---: | :---: | :---: |
| Etapa 3 | `95%` | `Em andamento` |
| Etapa 2 | `95%` | `15` |
| Etapa 1 | `87%` | `5` |

---

## 🔍 Avaliação por Etapa

### 🏗️ ETAPA 3 - Interface Web Responsiva (Front-end Web)
*   **Participação**: `95%` — Commits: `Em andamento`
*   **Funcionalidades em que atuou**:
    - F5 — Painel de Gestão de Hospedagens e Bloqueios pelo Proprietário: implementação completa da página principal e componentes modais em React 19.
    - Design System e Estilização: estruturação das variáveis semânticas CSS em `src/frontend/src/index.css` e layout responsivo.
    - Integração de Serviços HTTP: implementação da camada Axios em `src/frontend/src/services/gestaoHospedagemService.js`.
*   **Atividades Entregues**:
    - Estilização Global e Layout Base Responsivo (H37b, T3.2): variáveis CSS de cores, tipografia, elevação, badges e grid de cartões documentados na Seção 1 de `docs/frontend-web.md`.
    - Desenvolvimento das Telas Chaves da Gestão do Proprietário (H37b, T3.3):
      - Página principal: `src/frontend/src/pages/GestaoHospedagens.jsx` com abas, cards de acomodações e filtros de status.
      - Modal de cadastro e edição: `src/frontend/src/components/HospedagemFormModal.jsx`.
      - Modal de detalhes completos: `src/frontend/src/components/DetalhesHospedagemModal.jsx`.
      - Modal de bloqueio de datas na agenda: `src/frontend/src/components/GerenciarBloqueioModal.jsx`.
      - Modal de confirmação de exclusão lógica (*soft delete*): `src/frontend/src/components/ConfirmarExclusaoModal.jsx`.
    - Consumo Assíncrono da API Backend (H35b, T3.4): serviço `src/frontend/src/services/gestaoHospedagemService.js` integrado com os 6 endpoints de `/api/v1/gestao-hospedagens` com tratamento de falhas e fallback mock.
    - Documentação de evidências e matriz de rastreabilidade (H37a): Seções 1, 2.1 e 3.2 de `docs/frontend-web.md`.
    - Desenvolvimento de Testes Automatizados no Front-end (H37c, T3.6): 23 novos testes implementados no Vitest + Testing Library, cobrindo testes unitários de serviços remotos com mocks e fallbacks resilientes (src/frontend/src/services/gestaoHospedagemService.test.js — 16 testes) e testes de componentes com asserção de acessibilidade e eventos de usuário (src/frontend/src/components/ConfirmarExclusaoModal.test.jsx — 7 testes). A suíte global da aplicação avançou para 80 testes 100% aprovados.
*   **Atividades Pendentes/Incompletas**:
    - Nenhuma pendência técnica nas tarefas de código sob sua responsabilidade (build Vite e ESLint 100% aprovados).
*   **Parecer de Evolução**: Implementação completa e robusta do módulo de front-end web do proprietário, com fidelidade aos wireframes da Etapa 1, tratamento rigoroso de contratos da API e conformidade com as regras do ESLint/React 19.

### 🏗️ ETAPA 2 - Etapa 2: APIs, Web Services e Persistência de Dados Distribuída
*   **Participação**: `95%` — Commits: `15`
*   **Funcionalidades em que atuou** (do total de 10 do sistema):
    - F5 — Gestão de hospedagens (cadastro, edição, exclusão lógica, listagem do proprietário e bloqueio de datas): implementou módulo completo — `7e66ad6`; documentou rotas — `3ef1e1c`, `6b88fda`
    - F7 — Modelo de dados: documentou o schema e o DER (seção 2.1) — `f9e8c1c`, `16d49e5`, `7c22648`
*   **Atividades Entregues**:
    - Documentação do schema/DER (H36b, T2.2) — `f9e8c1c`, `7c22648`: tabelas, diagrama ER e detalhamento lógico.
    - Módulo de Gestão de Hospedagens (H36b, T2.3) — `7e66ad6`: controller, service, repository e schemas com contratos documentados na Seção 3.
    - Ajuste de Autorização: remoção de `[AllowAnonymous]` em `GET /gestao-hospedagens/{id}`, aplicando validação de titularidade do proprietário.
    - Suíte de Testes Automatizados (H36c, T2.6): 10 novos testes unitários e de integração em `GestaoHospedagensServiceTests.cs`, totalizando 12 testes aprovados para o módulo (64 de 64 no backend).
    - Higiene de Repositório: remoção da pasta `.vs/` do índice do Git (`git rm -r --cached`).
*   **Atividades Pendentes/Incompletas**:
    - Todas as pendências e apontamentos do parecer foram sanadas e verificadas com 100% de sucesso.
*   **Parecer do Professor**: Contribuição real em código e documentação, com bom detalhamento de contratos. Pendências de autorização, testes automatizados e higiene do repositório devidamente corrigidas.

### 🏗️ ETAPA 1 - Contexto e Planejamento da Solução Distribuída
*   **Participação**: `87%` — Commits: `5`
*   **Atividades Entregues**:
    - Descrição das Personas e Mapa de Stakeholders (H34a, T1.2): seção 1.2 de `docs/contexto.md` — commits `d38b6d0`, `baa09a3`, com duas personas detalhadas (perfil, frustrações e uso da solução) e mapa de stakeholders diretos/indiretos.
    - Definição de Requisitos Funcionais e Não Funcionais (H34a, T1.3): seção 2 de `docs/contexto.md` — commits `608d443`, `c34c26b`, `4bf595a`, com 9 requisitos funcionais e 5 não funcionais.
*   **Atividades Pendentes/Incompletas**:
    - Nenhuma das tarefas sob sua responsabilidade ficou pendente nesta etapa.
*   **Parecer do Professor**: Foi a aluna com participação mais consistente ao longo da etapa, com 5 commits distribuídos em 4 dias distintos (23, 24, 25 e 29/08), incluindo revisões e refinamentos do conteúdo já publicado.
