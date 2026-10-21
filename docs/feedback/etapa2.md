# 📊 Feedback da Etapa 2: Etapa 2: APIs, Web Services e Persistência de Dados Distribuída

- **Última Avaliação**: `2026-10-21`

---

## 🌟 Pontos Fortes da Equipe
- Backend funcional e bem estruturado: API ASP.NET Core 8 modular (Usuários, Hospedagens, Gestão, Reservas), JWT/BCrypt, migrations EF Core e Docker Compose com SQL Server.
- Documentação técnica madura: decisões de arquitetura com alternativas descartadas, contratos com payloads e códigos de erro, regra de intervalo semiaberto e controle de concorrência de reservas (`UPDLOCK`) explicados e verificados.
- Testes automatizados reais (xUnit + SQLite em memória) e CI no GitHub Actions executando build e testes; proposta de implantação em Azure coerente com a arquitetura (DevOps documental, como esperado).
- Quatro integrantes com código efetivo no backend, em datas espaçadas entre 13/09 e 11/10, com apoio mútuo (correções de autorização e integração entre módulos).

## ⚠️ Oportunidades de Melhoria
- Aluno 5 segue sem cadastro em `STUDENTS.md` e sem contribuição; T2.5 (Gateway/integração) continua com placeholder e "Não Iniciado".
- Maria Eduarda não teve tarefa de backend atribuída; seu trabalho de consumo da API (frontend) é válido, mas a divisão da Etapa 2 ficou desigual. Também removeu seu nome da linha T2.8 (`c51780a`) sem registrar o responsável correto, o que foi depois sanado só em parte.
- Quadro de Contribuição defasado: Reservas, migrations e testes de Usuários/Auth não aparecem; "Autoria Git" de Luanna desmarcada; tabela 3.1 com rotas de reservas sem responsável.
- Inconsistências de conteúdo: `senha_hash` (Seção 3.3) vs `SenhaHash` (schema); "54 testes" vs 27 no quadro da Seção 4; `GET /gestao-hospedagens/{id}` anônimo apesar de descrito como detalhe do proprietário; Seção 6 ainda com instruções do template.
- Higiene do repositório: `src/backend/.vs/` continua versionado (commit `7e66ad6`).

---

## 👥 Quadro de Participação da Equipe

| Aluno | Nome | GitHub | Commits | Funcionalidades | % Participação |
| :---: | :--- | :--- | :---: | :--- | :---: |
| Aluno 1 | Gabriel Eger | `GabrielEger2` | 13 | F1 Autenticação JWT, F2 Conta de usuário, F8 Contêineres | 96% |
| Aluno 2 | Luanna Gyovana Rodrigues da Silva | `luannagyo` | 15 | F5 Gestão de hospedagens, F7 Modelo de dados (documentação) | 82% |
| Aluno 3 | Matheus Fernandes da Silva Otoni | `mfotoni` | 13 | F6 Reservas, F7 Migrations/modelo, F9 CI e proposta de deploy, F5 e F3/F4 (pontual) | 97% |
| Aluno 4 | Maria Eduarda Borges | `mariaesborges` | 7 | F10 Integração/clientes HTTP (parcial) | 51% |
| Aluno 5 | Não informado (placeholder) | `username_github_5` | 0 | Nenhuma | 0% |
| Aluno 6 | Nico Rocha da Costa | `jesternook` | 10 | F3 Busca, F4 Disponibilidade, F7 Modelo de dados (parcial) | 95% |

*Mapa do sistema (10 funcionalidades): F1 Cadastro/login/JWT; F2 Gestão da própria conta; F3 Busca de hospedagens; F4 Consulta de disponibilidade; F5 Gestão de hospedagens e bloqueios; F6 Reservas; F7 Modelo de dados e migrations; F8 Contêineres; F9 CI e proposta de implantação; F10 Gateway/integração e clientes HTTP. Commits contados desde 07/09, apenas como contexto; a participação é medida pelo conteúdo entregue.*

---

## 🔍 Avaliação Individual por Atividades Entregues

### 👤 Aluno 1: Gabriel Eger
- **🧩 Funcionalidades**: F1 Autenticação JWT, F2 Conta de usuário, F8 Contêineres (3 de 10 do sistema)
- **✔️ Entregue**: Boilerplate, JWT, CRUD de usuários, Docker e testes de auth/usuários — `c7a7cb2`, `625ea86`, `eb4f95f`, `697843c`, `45f5a65`
- **❌ Pendente/Incompleto**: Alinhar `senha_hash`/`SenhaHash` e incluir Usuários/Auth no quadro de testes.
- **Parecer**: Participação consistente e de alto valor técnico, sustentando a base do backend.

---

### 👤 Aluno 2: Luanna Gyovana Rodrigues da Silva
- **🧩 Funcionalidades**: F5 Gestão de hospedagens, F7 Modelo de dados (apenas documentação) (2 de 10 do sistema)
- **✔️ Entregue**: Documentação do schema/DER (`f9e8c1c`) e módulo de Gestão de Hospedagens (`7e66ad6`)
- **❌ Pendente/Incompleto**: Código de modelos/migrations de T2.2 é de outros autores; remover `.vs/` do índice; revisar autorização e testar o módulo.
- **Parecer**: Entrega relevante em documentação e gestão de hospedagens, com pontos de segurança e higiene a corrigir.

---

### 👤 Aluno 3: Matheus Fernandes da Silva Otoni
- **🧩 Funcionalidades**: F6 Reservas, F7 Migrations, F9 CI/deploy, F5 e F3/F4 (pontual) (5 de 10 do sistema)
- **✔️ Entregue**: CI (`152d999`), Reservas com controle de concorrência (`c2da91c`, `dd4625b`), migrations (`f089b0d`), testes (`724a1a8`), correção de autorização (`b8e8d10`)
- **❌ Pendente/Incompleto**: Registrar no quadro as tarefas executadas; corrigir contagem de testes na Seção 4.
- **Parecer**: Maior contribuição técnica da etapa, com código, testes, CI e documentação rigorosa.

---

### 👤 Aluno 4: Maria Eduarda Borges
- **🧩 Funcionalidades**: F10 Integração/clientes HTTP, parcial (1 de 10 do sistema)
- **✔️ Entregue**: Camada de serviços Axios de consumo da API (`33c7826`, `1ac1187`), setup React/Vite (`29d7fa0`) e ajuste pontual de documentação (`c51780a`)
- **❌ Pendente/Incompleto**: Nenhuma tarefa de backend atribuída ou entregue; T2.5 por assumir.
- **Parecer**: Trabalho real e adiantado de frontend, porém sem codificação de API nesta etapa; assumir formalmente uma tarefa de backend.

---

### 👤 Aluno 5: Não informado (placeholder)
- **🧩 Funcionalidades**: Nenhuma (0 de 10 do sistema)
- **✔️ Entregue**: Nada identificado
- **❌ Pendente/Incompleto**: Cadastro em `STUDENTS.md` e T2.5 (Gateway/integração) sem responsável nem entrega.
- **Parecer**: Sem evidência de participação; regularizar cadastro e assumir tarefas.

---

### 👤 Aluno 6: Nico Rocha da Costa
- **🧩 Funcionalidades**: F3 Busca, F4 Disponibilidade, F7 Modelo de dados (parcial) (3 de 10 do sistema)
- **✔️ Entregue**: Busca e disponibilidade (`051993d`, `1da57b2`, `0036ca0`, `b2db629`) e testes do módulo (`75b5290`)
- **❌ Pendente/Incompleto**: Commits duplicados/soltos; agrupar melhor.
- **Parecer**: Entrega sólida e bem testada nas funcionalidades de busca e disponibilidade.
