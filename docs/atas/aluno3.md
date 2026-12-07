# 📊 Portal de Acompanhamento e Avaliação: Aluno 3

- **Nome Completo**: Matheus Fernandes da Silva Otoni
- **Usuário do GitHub**: `mfotoni`
- **Função Pretendida**: Frontend Web / Testes (conforme `STUDENTS.md`; atuou em backend, reservas e CI nesta etapa)

---

## 📈 Histórico de Participação por Etapa

| Etapa | % Participação | Commits |
| :---: | :---: | :---: |
| Etapa 5 | `—` (não computa) | `0` |
| Etapa 4 | `0%` | `0` |
| Etapa 3 | `0%` | `0` |
| Etapa 2 | `97%` | `13` |
| Etapa 1 | `78%` | `8` |

**Participação Final**: 40%

---

## 🔍 Avaliação por Etapa

### 🏁 ETAPA 5 - Fechamento do Projeto
*   **Participação**: não computada nesta etapa — Commits: `0`
*   **Entregas**: sem commits próprios na etapa.
*   **Parecer do Professor**: A contribuição forte em reservas e CI na Etapa 2 não teve continuidade nas interfaces, e a reserva ficou sem tela.

### 🏗️ ETAPA 4 - Interface Móvel Integrada
*   **Participação**: `0%` — Commits: `0`
*   **Funcionalidades em que atuou** (do total de 8 do app móvel):
    - Nenhuma funcionalidade identificada.
*   **Atividades Entregues**:
    - Nenhuma.
*   **Atividades Pendentes/Incompletas**:
    - Nenhum commit em `src/mobile/` nem em `docs/frontend-mobile.md`.
    - Nenhuma tarefa assumida no Quadro de Contribuição; reserva (RF-104) continua sem implementação.
    - `STUDENTS.md` mantém o texto-modelo na coluna de função.
*   **Parecer do Professor**: Sem participação comprovada no aplicativo móvel, pela segunda etapa de front-end consecutiva. As entregas da Etapa 2 não contam aqui.

### 🏗️ ETAPA 3 - Etapa 3: Interface Web Responsiva
*   **Participação**: `0%` — Commits: `0`
*   **Funcionalidades em que atuou** (do total de 6 do front-end web):
    - Nenhuma funcionalidade identificada.
*   **Atividades Entregues**:
    - Nenhuma.
*   **Atividades Pendentes/Incompletas**:
    - Telas Chaves (Home, Cadastro, Dashboards) — linha do quadro com `[Nome do Aluno 3]`/`username3` segue como Não Iniciado e sem autoria; a Home entregue é de outros colegas.
    - Nenhum commit seu em `src/frontend/` nem em `docs/frontend-web.md`; sua função declarada é Frontend Web / Testes.
    - `STUDENTS.md` ainda mantém o texto-modelo na coluna de função.
*   **Parecer do Professor**: Sem nenhum código ou documentação de front-end comprovados nesta etapa, apesar da função declarada de Frontend Web. As contribuições de backend da Etapa 2 não contam aqui; assuma e entregue uma tarefa de front-end (por exemplo RF-104, reserva) na próxima rodada.

### 🏗️ ETAPA 2 - Etapa 2: APIs, Web Services e Persistência de Dados Distribuída
*   **Participação**: `97%` — Commits: `13`
*   **Funcionalidades em que atuou** (do total de 10 do sistema):
    - F6 — Reservas (criar, listar, detalhar, cancelar; transação com `UPDLOCK` contra concorrência): implementou — `dd4625b`, `c2da91c`, `724a1a8`
    - F7 — Modelo de dados e versionamento do schema (migrations EF Core, entidade `Reserva`): implementou — `f089b0d`
    - F9 — CI (GitHub Actions) e proposta de implantação em Azure: implementou e documentou — `152d999`, `5c71ea2`, `7a13e26`
    - F5 — Gestão de hospedagens: correção de autorização por perfil e posse — `b8e8d10` (peso pontual)
    - F3/F4 — Busca e disponibilidade: integração com reservas via `IReservaDisponibilidadeProvider` — `724a1a8` (peso pontual)
*   **Atividades Entregues**:
    - Proposta de implantação e pipeline de CI (H36c, T2.8) — `152d999`, `7a13e26`, `5c71ea2`: `backend-ci.yml` (restore, build, test) e proposta Azure App Service + Azure SQL na Seção 5.2.
    - Módulo de Reservas (H36b/H35b) — `dd4625b`, `c2da91c`, `724a1a8`: regras de conflito semiaberto, valor total e `UPDLOCK`.
    - Migrations EF Core (H35b) — `f089b0d`: `InitialCreate` e `Database.Migrate()`.
    - Testes de Reservas e Gestão (H36c) — `724a1a8`: 13 + 2 cenários xUnit com SQLite em memória.
    - Correção de autorização (H36b) — `b8e8d10`.
*   **Atividades Pendentes/Incompletas**:
    - O Quadro de Contribuição não registra Reservas, migrations e testes; a linha T2.8 tem username sem formatação e as rotas de reservas na tabela 3.1 estão sem "Responsável Técnico".
    - Seção 4 diz "54 testes" mas o quadro soma 27 (Usuários/Auth ficaram de fora).
*   **Parecer do Professor**: Maior contribuição técnica da etapa: módulo mais complexo, migrations, testes e CI funcional, com decisões e alternativas descartadas bem documentadas, em várias datas entre 14/09 e 04/10. Falta manter o quadro de contribuição fiel ao que foi feito.

### 🏗️ ETAPA 1 - Contexto e Planejamento da Solução Distribuída
*   **Participação**: `78%` — Commits: `8`
*   **Atividades Entregues**:
    - Definição das Tecnologias Distribuídas e Hospedagem (H35a, T1.6): seção 4.2 de `docs/contexto.md`, com justificativa de stack (ASP.NET Core, React, React Native, SQL Server) e definição de hospedagem em nuvem (Azure, Vercel) — commits `514df5b` (revisão da stack) e `5bd4a9c` (hospedagem em nuvem). Conteúdo coerente com o catálogo de serviços e com os contratos de API.
    - Diagrama de Componentes Físico e Lógico (H35a, T1.5): seção 4.1 de `docs/contexto.md` — commits `c1baaac` e `466d771` (atualização e limpeza do diagrama de arquitetura).
    - Configuração inicial do repositório (commits `713e892`, `da9d130`, `3c63131` — inicialização e automação do GitHub Classroom).
    - Correção do próprio cadastro no quadro de contribuição: commit `c721dfc` substitui os placeholders `username4`/`username5` pelo seu username real (`mfotoni`) nas linhas `T1.5` e `T1.6` — pendência apontada na avaliação anterior, resolvida por você mesmo nesta rodada.
*   **Atividades Pendentes/Incompletas**:
    - Você continua sem linha própria em `STUDENTS.md` (a tabela ainda só tem as linhas de Gabriel e Maria preenchidas com dados reais).
*   **Parecer do Professor**: As entregas técnicas de arquitetura e stack tecnológica são reais e de boa qualidade, com iteração ao longo de 4 dias distintos (18, 23, 25 e 28/08). Nesta rodada você corrigiu pessoalmente o username no quadro de contribuição, exatamente como recomendado na avaliação anterior — ótimo sinal de resposta ao feedback. Falta apenas preencher sua própria linha em `STUDENTS.md` antes da Etapa 2.
