# 📊 Portal de Acompanhamento e Avaliação: Aluno 6

- **Nome Completo**: Nico Rocha da Costa
- **Usuário do GitHub**: `jesternook`
- **Função Pretendida**: Não informada (STUDENTS.md não preenchido pelo grupo)

---

## 📈 Histórico de Participação por Etapa

| Etapa | % Participação | Commits |
| :---: | :---: | :---: |
| Etapa 2 | `95%` | `10` |
| Etapa 1 | `83%` | `5` |

---

## 🔍 Avaliação por Etapa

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
