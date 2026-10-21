# 📊 Portal de Acompanhamento e Avaliação: Aluno 1

- **Nome Completo**: Gabriel Eger
- **Usuário do GitHub**: `GabrielEger2`
- **Função Pretendida**: APIs Backend / DevOps

---

## 📈 Histórico de Participação por Etapa

| Etapa | % Participação | Commits |
| :---: | :---: | :---: |
| Etapa 2 | `96%` | `13` |
| Etapa 1 | `87%` | `5` |

---

## 🔍 Avaliação por Etapa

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
