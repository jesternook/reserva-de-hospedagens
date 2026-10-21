# 📊 Portal de Acompanhamento e Avaliação: Aluno 2

- **Nome Completo**: Luanna Gyovana Rodrigues da Silva
- **Usuário do GitHub**: `luannagyo`
- **Função Pretendida**: Não informada (STUDENTS.md não preenchido pelo grupo)

---

## 📈 Histórico de Participação por Etapa

| Etapa | % Participação | Commits |
| :---: | :---: | :---: |
| Etapa 2 | `82%` | `15` |
| Etapa 1 | `87%` | `5` |

---

## 🔍 Avaliação por Etapa

### 🏗️ ETAPA 2 - Etapa 2: APIs, Web Services e Persistência de Dados Distribuída
*   **Participação**: `82%` — Commits: `15`
*   **Funcionalidades em que atuou** (do total de 10 do sistema):
    - F5 — Gestão de hospedagens (cadastro, edição, exclusão lógica, listagem do proprietário e bloqueio de datas): implementou módulo completo — `7e66ad6`; documentou rotas — `3ef1e1c`, `6b88fda`
    - F7 — Modelo de dados: documentou o schema e o DER (seção 2.1) — `f9e8c1c`, `16d49e5`, `7c22648` (código dos modelos e migrations é de outros autores)
*   **Atividades Entregues**:
    - Documentação do schema/DER (H36b, T2.2) — `f9e8c1c`, `7c22648`: tabelas, diagrama ER e detalhamento lógico.
    - Módulo de Gestão de Hospedagens (H36b, T2.3) — `7e66ad6`: controller, service, repository e schemas com contratos documentados na Seção 3.
*   **Atividades Pendentes/Incompletas**:
    - T2.2: modelos, `AppDbContext` e migrations foram escritos por outros membros (`051993d`, `f089b0d`); a coluna "Autoria Git" do quadro segue desmarcada.
    - Autorização falha na primeira versão (perfil e claim de role) foi corrigida por Matheus (`b8e8d10`); `GET /gestao-hospedagens/{id}` segue `AllowAnonymous` apesar de descrito como detalhe do proprietário.
    - A pasta `src/backend/.vs/` (commit `7e66ad6`) continua versionada, embora `.vs/` esteja no `.gitignore`; remover do índice.
    - Módulo sem testes próprios além dos 2 cenários de posse escritos por Matheus.
*   **Parecer do Professor**: Contribuição real em código e documentação, com bom detalhamento de contratos. O trabalho se concentrou em 14-15/09, 22/09 e 25/09 e precisou de correções de segurança de colega. Revise a autorização do seu módulo, escreva testes para ele e limpe o repositório.

### 🏗️ ETAPA 1 - Contexto e Planejamento da Solução Distribuída
*   **Participação**: `87%` — Commits: `5`
*   **Atividades Entregues**:
    - Descrição das Personas e Mapa de Stakeholders (H34a, T1.2): seção 1.2 de `docs/contexto.md` — commits `d38b6d0`, `baa09a3`, com duas personas detalhadas (perfil, frustrações e uso da solução) e mapa de stakeholders diretos/indiretos.
    - Definição de Requisitos Funcionais e Não Funcionais (H34a, T1.3): seção 2 de `docs/contexto.md` — commits `608d443`, `c34c26b`, `4bf595a`, com 9 requisitos funcionais e 5 não funcionais. Classificação tecnicamente correta: nenhum RF descreve na verdade uma qualidade não funcional, e os RNFs (concorrência/transações, resiliência, segurança HTTPS/JWT, responsividade e usabilidade mobile) são de fato atributos de qualidade, coerentes com o problema e o objetivo definidos na seção 1.
*   **Atividades Pendentes/Incompletas**:
    - Nenhuma das tarefas sob sua responsabilidade ficou pendente nesta etapa.
*   **Parecer do Professor**: Foi a aluna com participação mais consistente ao longo da etapa, com 5 commits distribuídos em 4 dias distintos (23, 24, 25 e 29/08), incluindo revisões e refinamentos do conteúdo já publicado. As entregas de personas e requisitos são completas, tecnicamente bem classificadas e coerentes com a proposta do projeto, servindo de base sólida para as próximas etapas. Manter esse ritmo de revisão contínua nas próximas entregas.
