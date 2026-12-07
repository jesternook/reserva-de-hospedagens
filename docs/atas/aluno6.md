# 📊 Portal de Acompanhamento e Avaliação: Aluno 6

- **Nome Completo**: Nico Rocha da Costa
- **Usuário do GitHub**: `jesternook`
- **Função Pretendida**: Designer / APIs Backend / Frontend Web e Mobile

---

## 📈 Histórico de Participação por Etapa

| Etapa | % Participação | Commits |
| :---: | :---: | :---: |
| Etapa 5 | `—` (não computa) | `2` |
| Etapa 4 | `98%` | `5` |
| Etapa 3 | `90%` | `3` |
| Etapa 2 | `95%` | `10` |
| Etapa 1 | `83%` | `5` |

**Participação Final**: 92%

---

## 🔍 Avaliação por Etapa

### 🏁 ETAPA 5 - Fechamento do Projeto
*   **Participação**: não computada nesta etapa — Commits: `2`
*   **Entregue** (`006aeb5`, integrado em `f1283f2`):
    - Resumo do processo, análise do produto, link do vídeo e slides em `presentation/`.
    - Palavras-chave no `README.md` e atualização das dependências do app.
*   **Pendente**: `CITATION.cff`, resumo do `README.md` no formato pedido, linhas-modelo no quadro final; confirmar os testes do app após a atualização.
*   **Parecer do Professor**: Conduziu o fechamento e manteve entregas nas cinco etapas, com a busca de ponta a ponta (RF-103). O projeto chega funcional em conta, gestão e busca, mas sem o fluxo de reserva nas interfaces.

### 🏗️ ETAPA 4 - Interface Móvel Integrada
*   **Participação**: `98%` — Commits: `5`
*   **Funcionalidades em que atuou** (do total de 8 do app móvel):
    - F3 — Busca, filtros e detalhes de hospedagem (RF-103): autor principal, com GPS, cache e tratamento de conexão — `0a06afe`
    - F5 — Calendário de disponibilidade (parte de RF-105): implementou (contribuição pontual) — `0a06afe`
*   **Atividades Entregues**:
    - Telas de busca e detalhes, filtros e calendário (H38b, T4.3) — `0a06afe`.
    - Localização por GPS e cache em AsyncStorage (H38b, T4.4) — `0a06afe`.
    - Serviço de busca e disponibilidade com timeout, novas tentativas e modo offline (H35b, T4.5) — `0a06afe`.
    - Testes de componentes, serviço e latência (H38c, T4.6) — `300b735`, `bd944b8`.
    - Documentação com prints, proposta de build/EAS e roteiro de execução (H35c/H38c, T4.7/T4.8) — `ef796fe`, `300b735`.
*   **Atividades Pendentes/Incompletas**:
    - Botão "Reservar" está desabilitado (RF-104 não implementado).
    - O diagrama da Seção 3.1 cita `POST /api/v1/sync` e SQLite, que não existem no projeto.
    - A atualização de versões em `006aeb5` deixou `react-test-renderer` diferente de `react`; confirmar que os testes ainda executam.
*   **Parecer do Professor**: Entregou o RF-103 completo no app, com recursos nativos, testes e documentação coerente. Presença distribuída entre 09/11 e 28/11.

### 🏗️ ETAPA 3 - Etapa 3: Interface Web Responsiva
*   **Participação**: `90%` — Commits: `3`
*   **Funcionalidades em que atuou** (do total de 6 do front-end web):
    - F3 — Busca e detalhes de hospedagem: filtros, paginação, cards, galeria e página de detalhes (RF-103 na versão web): implementou — `af4bfa2`
    - F4 — Calendário de disponibilidade (parte de RF-105): implementou — `af4bfa2` (contribuição parcial)
    - F6 — Serviço de busca/disponibilidade e hooks de dados: implementou — `af4bfa2`
*   **Atividades Entregues**:
    - Componentes de busca, `HospedagemDetalhes`, galeria e `CalendarioDisponibilidade` (H37b, T3.3) — `af4bfa2`: hooks `useBuscaHospedagens`, `useDisponibilidade`, `useHospedagem`, validação de filtros e Home.
    - Serviço de busca e disponibilidade no front-end (H35b, T3.4) — `af4bfa2`.
    - Testes de filtros, paginação e calendário (H37c, T3.6) — `af4bfa2`: `Home.test.jsx` (228 linhas) e teste do calendário.
    - Atualização do quadro e seções da etapa em `docs/frontend-web.md` (H37a) — `6a3b8cb`, `af4bfa2`.
*   **Atividades Pendentes/Incompletas**:
    - Entrega de código em um único commit grande (02/11), com presença anterior apenas no quadro (13/10).
    - Fluxo de reserva a partir da tela de detalhes (RF-104) não implementado.
*   **Parecer do Professor**: Implementou o RF-103 no web com código, hooks e testes consistentes, integrando-se bem ao backend que você mesmo criou na Etapa 2. Participação alta, com código concentrado na última semana.

### 🏗️ ETAPA 2 - Etapa 2: APIs, Web Services e Persistência de Dados Distribuída
*   **Participação**: `95%` — Commits: `10`
*   **Funcionalidades em que atuou** (do total de 10 do sistema):
    - F3 — Busca de hospedagens (filtros, paginação, filtro de período): implementou — `051993d`, `1da57b2`, `0036ca0`
    - F4 — Consulta de disponibilidade (bloqueios + reservas): implementou — `b2db629`
    - F7 — Modelo de dados (modelos, `AppDbContext`, entidade de avaliação): contribuiu — `1d13723`, `051993d`
*   **Atividades Entregues**:
    - Serviço de Busca e Disponibilidade de Hospedagens (H36b, T2.3) — `051993d`, `1da57b2`, `0036ca0`, `b2db629`: repository/service/controller, validação de datas e preços, rota de disponibilidade.
    - Testes do módulo (H36c, T2.6) — `75b5290`: `HospedagemBuscaServiceTests` (8) e `HospedagemDisponibilidadeServiceTests` (4) cobrindo bloqueio, reserva confirmada e períodos adjacentes; Seção 4 atualizada.
*   **Atividades Pendentes/Incompletas**:
    - Commits duplicados (`75b5290`/`97a68d2`) e correções soltas; agrupar melhor.
    - Linha T2.6 do quadro mantém uma linha genérica sem responsável ("[Nome do Aluno 6]") ao lado da sua.
*   **Parecer do Professor**: Entrega sólida e bem testada, com regras de busca e disponibilidade claras, distribuída entre 15/09 e 04/10. O commit `6a3b8cb` (13/10) já trata de tarefas da Etapa 3.

### 🏗️ ETAPA 1 - Contexto e Planejamento da Solução Distribuída
*   **Participação**: `83%` — Commits: `5`
*   **Atividades Entregues**:
    - Catálogo de Serviços Web e Acordos de SLA (H34a, T1.4): seção 3 de `docs/contexto.md` — commits `72ebd78` e `e83b443`, com 6 serviços web descritos, SLA de disponibilidade e latência e mecanismo de monitoração para cada um.
    - Wireframes do Frontend Web e Fluxograma de Navegação (H37a, T1.8): seção 6 de `docs/contexto.md` — commit `6ee9af0`, com relação de telas e 23 imagens de wireframe vinculadas aos endpoints da API consumidos por cada uma.
    - Integração via merges das próprias contribuições (`f262c0b`, `2d74a4e`).
*   **Atividades Pendentes/Incompletas**:
    - A coluna "Responsável" do Catálogo de Serviços Web (seção 3), sob sua responsabilidade (T1.4), teve apenas 1 de 5 linhas preenchida nesta rodada ("Serviço de Autenticação e Usuários", commit `bf7166b`) — e por outro colega (Gabriel), não por você. As demais 4 linhas seguem com o placeholder `[Nome do Aluno]`.
*   **Parecer do Professor**: Entregas completas e bem estruturadas, com boa integração entre wireframes web e os endpoints da API definidos por outro colega, o que mostra alinhamento com o restante do grupo. Participação recorrente em 3 dias distintos (24, 25 e 29/08), sem novos commits desde a última avaliação. A pendência do catálogo de serviços começou a ser resolvida, mas por outra pessoa — regularize você mesmo as 4 linhas restantes antes da Etapa 2.
