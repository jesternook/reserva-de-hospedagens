# 📊 Portal de Acompanhamento e Avaliação: Aluno 2

- **Nome Completo**: Luanna Gyovana Rodrigues da Silva
- **Usuário do GitHub**: `luannagyo`
- **Função Pretendida**: APIs Backend / Frontend Web

---

## 📈 Histórico de Participação por Etapa

| Etapa | % Participação | Commits |
| :---: | :---: | :---: |
| Etapa 5 | `—` (não computa) | `0` |
| Etapa 4 | `87%` | `2` |
| Etapa 3 | `90%` | `2` |
| Etapa 2 | `95%` | `15` |
| Etapa 1 | `87%` | `5` |

**Participação Final**: 90%

---

## 🔍 Avaliação por Etapa

### 🏁 ETAPA 5 - Fechamento do Projeto
*   **Participação**: não computada nesta etapa — Commits: `0`
*   **Entregas**: sem commits próprios na etapa.
*   **Parecer do Professor**: No conjunto do projeto, respondeu pela gestão de hospedagens (RF-102) na API, no web e no app.

### 🏗️ ETAPA 4 - Interface Móvel Integrada
*   **Participação**: `87%` — Commits: `2`
*   **Funcionalidades em que atuou** (do total de 8 do app móvel):
    - F2 — Gestão de hospedagens (RF-102): telas, componentes, serviço com cache local e testes (compartilhada) — `d8e6ecf`
    - F5 — Bloqueio de datas (parte de RF-105): modal e chamada à API (contribuição pontual) — `d8e6ecf`
*   **Atividades Entregues**:
    - Telas Minhas Hospedagens, formulário e modais (H38b, T4.2/T4.3) — `d8e6ecf`.
    - `gestaoHospedagemService.js` com os endpoints de gestão e fallback offline (H35b, T4.5) — `d8e6ecf`: código integralmente seu.
    - 14 testes do módulo de gestão (H38c, T4.6) — `d8e6ecf`.
    - Documentação da gestão nas Seções 2 a 4 e README do app (H38a) — `d8e6ecf`, `c466a67`.
*   **Atividades Pendentes/Incompletas**:
    - A versão enviada usava React web (`div`, `localStorage`, câmera simulada); a adaptação nativa (T4.4) foi concluída em `1ea1d3b` por outro integrante.
    - Alterações offline são marcadas como pendentes, mas nunca sincronizadas; em falha da API a lista pode exibir imóveis fictícios.
    - Fotos da câmera são enviadas como caminho local do aparelho, sem upload.
*   **Parecer do Professor**: Estruturou o RF-102 com serviço, testes e documentação consistentes, mas a primeira versão ainda não era um app móvel. Código concentrado em 20/11.

### 🏗️ ETAPA 3 - Etapa 3: Interface Web Responsiva
*   **Participação**: `90%` — Commits: `2`
*   **Funcionalidades em que atuou** (do total de 6 do front-end web):
    - F2 — Gestão de hospedagens do proprietário: cadastro, edição, exclusão lógica e listagem (RF-102): implementou — `345983f`
    - F4 — Bloqueio de datas na agenda (parte de RF-105): implementou modal de bloqueio — `345983f` (contribuição parcial)
    - F6 — Serviço HTTP de gestão de hospedagens e design system CSS: implementou — `345983f`
*   **Atividades Entregues**:
    - Página `GestaoHospedagens.jsx` e modais de formulário, detalhes, bloqueio e exclusão (H37b, T3.2/T3.3) — `345983f`: ~860 linhas na página principal, estilização global e ícones.
    - Serviço `gestaoHospedagemService.js` com os endpoints de gestão e bloqueios (H35b, T3.4) — `345983f`.
    - Testes de serviço e de `ConfirmarExclusaoModal` (H37c, T3.6) — `11cd89b`: ~400 linhas de testes.
*   **Atividades Pendentes/Incompletas**:
    - Entrega concentrada em um único dia (01/11), sem presença anterior na etapa.
    - Cancelamento de reservas pelo proprietário (restante de RF-105) não implementado na interface.
*   **Parecer do Professor**: Implementou por completo o RF-102 com código, estilização e testes de qualidade. Participação alta, porém concentrada em um único dia.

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
