# ⚙️ Etapa 2: APIs, Web Services e Persistência de Dados Distribuída

Este documento serve como diretriz mestre de engenharia e repositório de evidências para a **Etapa 2: Desenvolvimento de APIs, Web Services e Persistência**. Ele foi estruturado para orientar o desenvolvimento prático do backend distribuído e permitir o acompanhamento e auto-gestão das atividades pelos alunos.

---

## 🎯 Rubricas de Avaliação desta Etapa

Ao final desta Etapa, cada aluno será avaliado individualmente nestas 6 competências (incluindo oportunidades de desenvolvimento e reavaliação):

1. **H34a-SI-G: Gerenciar e documentar serviços de TI**: Gerenciar e documentar serviços de TI, de forma clara e objetiva (Reavaliação teórica e prática a partir do gerenciamento de serviços no backend em [src/backend/](src/backend/)).
2. **H35b-SI-G: Planejar, desenvolver e gerenciar uma arquitetura de aplicação distribuída**: Desenvolver uma arquitetura de aplicação distribuída (Medido no código em [src/backend/](src/backend/) e na seção [Modelagem da Aplicação e Arquitetura de Dados](#2-modelagem-da-aplicacao-e-arquitetura-de-dados)).
3. **H35c-SI-G: Planejar, desenvolver e gerenciar uma arquitetura de aplicação distribuída**: Gerenciar uma arquitetura de aplicação distribuída, testando, implantando e avaliando a solução (Medido na seção [Instruções de Implantação e DevOps](#5-instrucoes-de-implantacao-e-devops)).
4. **H36a-SI-G: Planejar, desenvolver e gerenciar APIs e Web Services**: Planejar e documentar APIs e Web Services, de forma clara e objetiva (Medido na seção [Especificação Avançada de Endpoints](#3-especificacao-avancada-de-endpoints) e atualizações no design de contratos).
5. **H36b-SI-G: Planejar, desenvolver e gerenciar APIs e Web Services**: Desenvolver APIs e Web Services (Medido em [src/backend/](src/backend/) e na construção real dos endpoints).
6. **H36c-SI-G: Planejar, desenvolver e gerenciar APIs e Web Services**: Gerenciar APIs e Web Services, testando, implantando e avaliando a solução (Medido na seção [Estratégia e Relatório de Testes Automatizados](#4-estrategia-e-relatorio-de-testes-automatizados)).

---

## 📅 QUADRO DE CONTRIBUIÇÃO REAL (ETAPA 2)

**Atenção alunos:** Preencham esta tabela para atualizar o andamento das tarefas e quem foi o responsável técnico pela construção do backend. Os nomes, usuários e links de evidências devem corresponder aos entregáveis em [src/backend/](src/backend/).

- **Status admitidos**: `⌛ Não Iniciado` | `📝 Em Progresso` | `✔️ Entregue`
- **Autoria Git**: Indica se há commits desse estudante nos arquivos da tarefa.

**Atividades Semanais desta Etapa** (ver [Cronograma do Semestre](contexto.md#-cronograma-do-semestre-semana--periodo)):
- `ATV2.1` — Desenvolvimento de Funcionalidades - API (Semanas 5 a 8)
- `ATV2.2` — Testes - API (Semana 9)

| Rubrica Curricular | ID Tarefa | Atividade Semanal | Descrição Detalhada da Tarefa | Estudante Responsável | GitHub Username | Status de Entrega | Evidência/Seção Temática | Autoria Git |
| :---: | :---: | :---: | :--- | :--- | :---: | :---: | :--- | :---: |
| **H36b** | `T2.1` | `ATV2.1` | Configuração do Boilerplate da API, Roteamento e Inicialização | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Instalação/README](../src/backend/README.md) | [x] |
| **H36b** | `T2.2` | `ATV2.1` | Modelagem e Persistência de Dados (Conexão DB, ORM, Schemas) | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 2.1](#21-schema-e-diagrama-entidade-relacionamento) | [ ] |
| **H36b** | `T2.3` | `ATV2.1` | Implementação de Endpoints CRUD e Lógica de Negócios Principal | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `✔️ Entregue` | [Seção 3.0](#3-especificacao-avancada-de-endpoints) | [x] |
| **H36b** | `T2.3` | `ATV2.1` | Implementação de Endpoints CRUD e Lógica de Negócios Principal: Serviço de Busca e Disponibilidade de Hospedagens | Nico Rocha da Costa | `jesternook` | `✔️ Entregue` | [Seção 3.0](#3-especificacao-avancada-de-endpoints) | [x] |
| **H36b** | `T2.4` | `ATV2.1` | Mecanismo de Segurança da API (Autenticação/Autorização JWT) | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 3.3](#33-seguranca-e-autorizacao) | [x] |
| **H35b** | `T2.5` | `ATV2.1` | Gateway, Integração de Serviços Web e Clientes HTTP Externos | [Nome do Aluno 5] | `username5` | `⌛ Não Iniciado` | [Seção 2.2](#22-integracao-e-infraestrutura-distribuida) | [ ] |
| **H36c** | `T2.6` | `ATV2.2` | Desenvolvimento de Testes Automatizados (Unitários/Integração) | [Nome do Aluno 6] | `username6` | `⌛ Não Iniciado` | [Seção 4.0](#4-estrategia-e-relatorio-de-testes-automatizados) | [ ] |
| **H36c** | `T2.6` | `ATV2.2` | Desenvolvimento de Testes Automatizados (Unitários/Integração): Testes do módulo de Hospedagens (Busca e Disponibilidade) | Nico Rocha da Costa | `jesternook` | `✔️ Entregue` | [Seção 4.0](#4-estrategia-e-relatorio-de-testes-automatizados) | [x] |
| **H35c** | `T2.7` | `ATV2.1` | Construção de Dockerfile e Configuração de docker-compose | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 5.1](#51-conteinerizacao-de-servicos) | [x] |
| **H36c** | `T2.8` | `ATV2.2` | Proposta de Implantação e Pipeline de CI/CD Backend | Matheus Fernandes | mfotoni | `✔️ Entregue` | [Seção 5.2](#52-proposta-de-infraestrutura-de-deploy-e-ambiente-em-producao) | [x] |

---

# 1. Escopo e Objetivos do Backend

O backend é a camada de serviços da plataforma de reservas: concentra as regras de negócio, a persistência e a segurança, e expõe contratos REST (JSON sob `/api/v1`) consumidos pelas interfaces Web e Mobile. Nenhum cliente acessa o banco diretamente.

**Decisão de arquitetura — uma única Web API modular.** A equipe decidiu manter uma única Web API ASP.NET Core 8, organizada internamente em módulos de domínio (`src/backend/ReservaHospedagens.Api/Modules/<Domínio>`, cada um com controllers, services, repositories, models e schemas próprios), em vez de separar serviços implantáveis.

- **Por quê**: a separação lógica por módulos, com contratos REST versionados e fronteiras explícitas entre eles (por exemplo, a disponibilidade consulta reservas apenas por uma interface), cumpre a arquitetura baseada em serviços definida na Etapa 1; uma única implantação cabe em uma instância de hospedagem de baixo custo e evita consistência entre bancos distintos.
- **Alternativa descartada**: microsserviços com implantação e banco próprios — custo de deploy, observabilidade e consistência distribuída sem ganho proporcional no escopo acadêmico.
- **Autorização**: perfil verificado de forma declarativa no controller (`[Authorize(Roles = ...)]`) e posse do recurso verificada no service (ver [Seção 3.3](#33-segurança-e-autorização)).

**Módulos no estado atual do código:**

| Módulo | Responsabilidade | Endpoints |
| :--- | :--- | :--- |
| `Usuarios` | Cadastro, consulta, atualização, troca de senha e exclusão lógica da própria conta; login e emissão do JWT | `/api/v1/usuarios`, `/api/v1/usuarios/{id}`, `/api/v1/usuarios/{id}/senha`, `/api/v1/auth/login` |
| `Hospedagens` | Busca pública, detalhe público e consulta de disponibilidade | `/api/v1/hospedagens`, `/api/v1/hospedagens/{id}`, `/api/v1/hospedagens/{id}/disponibilidade` |
| `GestaoHospedagens` | Cadastro, edição, exclusão lógica e bloqueio de datas pelo proprietário | `/api/v1/gestao-hospedagens` |
| `Reservas` | Criação, listagem, detalhe e cancelamento de reservas; implementa o contrato de disponibilidade consumido pelos demais módulos | `/api/v1/reservas` |
| `Avaliacoes` | Apenas o modelo de dados; sem endpoints próprios (a busca e o detalhe públicos apenas leem o total e as últimas avaliações) |

**Stack**: ASP.NET Core 8 (C#), Entity Framework Core 8 com SQL Server, autenticação JWT assinada com HS256, hash de senha com BCrypt, documentação interativa com Swagger/OpenAPI e execução em contêiner (Docker Compose).

**Volumetria e capacidade**: o sistema é dimensionado para escala acadêmica (dezenas de usuários e hospedagens, uso concorrente baixo em demonstrações). Não há SLA nem medição de latência ou vazão nesta etapa; as metas de desempenho da Etapa 1 permanecem como referência de evolução, não como resultado medido.

---

# 2. Modelagem da Aplicação e Arquitetura de Dados

## 2.1. Schema e Diagrama Entidade-Relacionamento

### Origem do schema: migrations do EF Core

**Decisão — o schema é versionado por migrations do EF Core e aplicado na inicialização da API (`Database.Migrate()`).** O mapeamento fluente em `Data/AppDbContext.cs` é a fonte do modelo; a pasta [`Migrations/`](../src/backend/ReservaHospedagens.Api/Migrations/) guarda a migration `InitialCreate` e o snapshot do modelo, versionados junto do código. Ao subir, a API aplica as migrations pendentes e registra cada uma na tabela `__EFMigrationsHistory`.

- **Por quê**: o schema fica reprodutível em qualquer ambiente (contêiner local ou banco gerenciado em nuvem) e evolui sem apagar dados — cada mudança de modelo vira uma nova migration.
- **Rastro da decisão**: na primeira versão do backend o schema era criado por `Database.EnsureCreated()`, adotado como solução provisória. `EnsureCreated` só cria o banco do zero e não aplica alterações num banco existente, o que obrigava apagar o volume a cada coluna nova. Com a entidade `Reserva` completa e as próximas mudanças de modelo previstas, o projeto passou a migrations.
- **Alternativas descartadas**: script DDL manual (diverge do mapeamento e não é versionado junto do código) e manter `EnsureCreated` (exige recriar o banco a cada mudança).
- **Consequência para bancos antigos**: um banco criado pela versão com `EnsureCreated` não tem `__EFMigrationsHistory`, e a migration falha com "objeto já existe". Basta recriá-lo uma vez (ver [Seção 5.1](#51-conteinerização-de-serviços)).

**Convenções do mapeamento**: tabelas em snake_case minúsculo; colunas com o nome da propriedade C# (PascalCase); textos como `nvarchar`; datas e horas em `datetime2`, com as de auditoria (`CriadoEm`, `AtualizadoEm`) em UTC; enums de perfil e status persistidos como texto (`nvarchar(20)`). As regras de domínio (valores mínimos, datas coerentes, domínio dos enums) são validadas na API — nos DTOs de entrada e nos services — e não por `CHECK` no banco.

**Integridade referencial**: as FKs entre `usuarios`, `hospedagens`, `reservas` e `avaliacoes` usam `DeleteBehavior.Restrict` (`ON DELETE NO ACTION`). Assim o SQL Server não encontra múltiplos caminhos de cascata (uma avaliação alcança o usuário por `hospedagens` e por `reservas`) e nenhum histórico de reserva ou avaliação é apagado fisicamente por acidente — a remoção de hospedagem já é lógica (`Status = EXCLUIDO`). Apenas `hospedagem_fotos` e `disponibilidades_bloqueios`, que não têm sentido sem a hospedagem, mantêm exclusão em cascata.

### Detalhamento lógico de banco de dados

#### Tabela `usuarios`

Dados cadastrais e credenciais de todos os atores do sistema.

* **Identificação e contato:** `Id` (PK autoincremental), `Nome` (`nvarchar(150)`, não nulo) e `Email` (`nvarchar(150)`, não nulo, índice único `IX_usuarios_Email`).
* **Controle de acesso:** `SenhaHash` (`nvarchar(max)`, não nulo) guarda apenas o hash BCrypt da senha. `Perfil` (`nvarchar(20)`, não nulo) admite `HOSPEDE` e `PROPRIETARIO`.
* **Auditoria:** `CriadoEm` (`datetime2`, não nulo, UTC).

#### Tabela `hospedagens`

Acomodações ofertadas pelos proprietários.

* **Identificação e propriedade:** `Id` (PK autoincremental) e `ProprietarioId` (FK para `usuarios.Id`, não nula, `Restrict`).
* **Detalhes:** `Titulo` (`nvarchar(150)`, não nulo) e `Descricao` (`nvarchar(500)`, não nulo).
* **Endereço em campos:** `CEP` (`nvarchar(8)`), `Logradouro` (`nvarchar(150)`), `Numero` (`nvarchar(20)`), `Complemento` (`nvarchar(150)`, opcional), `Bairro` (`nvarchar(100)`), `Cidade` (`nvarchar(100)`) e `Estado` (`nvarchar(2)`, UF).
* **Regras comerciais:** `CapacidadeHospedes` (`int`, não nulo), `PrecoPorNoite` (`decimal(18,2)`, não nulo) e `Status` (`nvarchar(20)`, padrão `PUBLICADO` definido na entidade, admitindo `PAUSADO` e `EXCLUIDO`).
* **Auditoria:** `CriadoEm` e `AtualizadoEm` (`datetime2`, não nulos).

#### Tabela `hospedagem_fotos`

Galeria de imagens de cada hospedagem.

* **Estrutura:** `Id` (PK autoincremental) e `HospedagemId` (FK para `hospedagens.Id`, não nula, exclusão em cascata).
* **Conteúdo:** `Url` (`nvarchar(500)`, não nulo) e `IsCapa` (`bit`, não nulo), que marca a foto de capa; sem capa marcada, a primeira foto é usada.

#### Tabela `disponibilidades_bloqueios`

Interdição manual do calendário pelo proprietário.

* **Estrutura:** `Id` (PK autoincremental) e `HospedagemId` (FK para `hospedagens.Id`, não nula, exclusão em cascata).
* **Período:** `DataInicio` e `DataFim` (`datetime2`, não nulos) e `Motivo` (`nvarchar(200)`, opcional). O bloqueio é gravado em dias inteiros (hora zerada) e segue a mesma regra semiaberta da reserva, `[DataInicio, DataFim)`: `DataFim` é o dia em que a hospedagem volta a ficar livre, e precisa ser posterior a `DataInicio`. Antes, o bloqueio aceitava `DataFim` igual a `DataInicio` e as consultas o tratavam como intervalo fechado, incluindo o último dia; a equipe alinhou as duas regras para que reserva e bloqueio sejam comparados da mesma forma (ver [Seção 2.2](#22-integracao-e-infraestrutura-distribuida)). Alternativa descartada: manter `DataFim` inclusivo no bloqueio, o que exigiria converter um dos dois lados em toda comparação.

#### Tabela `reservas`

Locação de uma hospedagem por um hóspede, mantida pelos endpoints de `/api/v1/reservas` (ver [Seção 3.2](#32-detalhamento-dos-payloads-de-requisição-e-resposta)). Apenas reservas `CONFIRMADA` ocupam a agenda da hospedagem.

* **Relações:** `Id` (PK autoincremental), `HospedagemId` (FK para `hospedagens.Id`, não nula, `Restrict`) e `HospedeId` (FK para `usuarios.Id`, não nula, `Restrict`).
* **Estadia:** `CheckIn` e `CheckOut` (`date`, não nulos) e `QuantidadeHospedes` (`int`, não nulo). O período é semiaberto `[CheckIn, CheckOut)`: o dia do check-out fica livre para uma nova entrada.
* **Financeiro e status:** `ValorTotal` (`decimal(10,2)`, não nulo) e `Status` (`nvarchar(20)`, padrão `CONFIRMADA` definido na entidade, admitindo `CANCELADA` e `CONCLUIDA`).
* **Auditoria:** `CriadoEm` (`datetime2`, não nulo, UTC).
* **Índice:** `IX_reservas_HospedagemId_CheckIn_CheckOut_Status`, que atende à consulta de períodos ocupados de uma hospedagem.

**Decisão — `CheckIn`/`CheckOut` como `date`.** A reserva é contada em diárias inteiras, como definido na Etapa 1, então hora não tem significado e `date` elimina ambiguidade de fuso na comparação de períodos. Alternativa descartada: `datetime2`, igual aos bloqueios — os bloqueios permanecem em `datetime2` porque já estavam em uso e não foram alterados nesta versão.

#### Tabela `avaliacoes`

Avaliação do hóspede após a estadia. Nesta versão existe apenas o modelo de dados, sem endpoints.

* **Vínculos:** `Id` (PK autoincremental), `ReservaId` (FK para `reservas.Id`), `HospedagemId` (FK para `hospedagens.Id`) e `HospedeId` (FK para `usuarios.Id`), todas não nulas e `Restrict`.
* **Conteúdo:** `Nota` (`float`, não nulo, escala de 1 a 5 validada na entidade) e `Comentario` (`nvarchar(max)`, opcional).
* **Auditoria:** `CriadoEm` (`datetime2`, não nulo).

**Notificações**: a tabela `notificacoes`, prevista no modelo inicial, não foi implementada nesta etapa e foi retirada do schema documentado.

#### Script DDL Schema (T-SQL)

Gerado a partir da migration `InitialCreate` com `dotnet ef migrations script --project src/backend/ReservaHospedagens.Api`. Abaixo, as tabelas e índices do script (o script completo também cria `__EFMigrationsHistory`, registra a migration e separa os lotes com `GO`).

```sql
CREATE TABLE [usuarios] (
    [Id] int NOT NULL IDENTITY,
    [Nome] nvarchar(150) NOT NULL,
    [Email] nvarchar(150) NOT NULL,
    [SenhaHash] nvarchar(max) NOT NULL,
    [Perfil] nvarchar(20) NOT NULL,
    [CriadoEm] datetime2 NOT NULL,
    [ExcluidoEm] datetime2 NULL,
    CONSTRAINT [PK_usuarios] PRIMARY KEY ([Id])
);

CREATE TABLE [hospedagens] (
    [Id] int NOT NULL IDENTITY,
    [Titulo] nvarchar(150) NOT NULL,
    [Descricao] nvarchar(500) NOT NULL,
    [CEP] nvarchar(8) NOT NULL,
    [Logradouro] nvarchar(150) NOT NULL,
    [Numero] nvarchar(20) NOT NULL,
    [Complemento] nvarchar(150) NULL,
    [Bairro] nvarchar(100) NOT NULL,
    [Cidade] nvarchar(100) NOT NULL,
    [Estado] nvarchar(2) NOT NULL,
    [PrecoPorNoite] decimal(18,2) NOT NULL,
    [CapacidadeHospedes] int NOT NULL,
    [Status] nvarchar(20) NOT NULL,
    [ProprietarioId] int NOT NULL,
    [CriadoEm] datetime2 NOT NULL,
    [AtualizadoEm] datetime2 NOT NULL,
    CONSTRAINT [PK_hospedagens] PRIMARY KEY ([Id]),
    CONSTRAINT [FK_hospedagens_usuarios_ProprietarioId] FOREIGN KEY ([ProprietarioId]) REFERENCES [usuarios] ([Id]) ON DELETE NO ACTION
);

CREATE TABLE [disponibilidades_bloqueios] (
    [Id] int NOT NULL IDENTITY,
    [HospedagemId] int NOT NULL,
    [DataInicio] datetime2 NOT NULL,
    [DataFim] datetime2 NOT NULL,
    [Motivo] nvarchar(200) NULL,
    CONSTRAINT [PK_disponibilidades_bloqueios] PRIMARY KEY ([Id]),
    CONSTRAINT [FK_disponibilidades_bloqueios_hospedagens_HospedagemId] FOREIGN KEY ([HospedagemId]) REFERENCES [hospedagens] ([Id]) ON DELETE CASCADE
);

CREATE TABLE [hospedagem_fotos] (
    [Id] int NOT NULL IDENTITY,
    [HospedagemId] int NOT NULL,
    [Url] nvarchar(500) NOT NULL,
    [IsCapa] bit NOT NULL,
    CONSTRAINT [PK_hospedagem_fotos] PRIMARY KEY ([Id]),
    CONSTRAINT [FK_hospedagem_fotos_hospedagens_HospedagemId] FOREIGN KEY ([HospedagemId]) REFERENCES [hospedagens] ([Id]) ON DELETE CASCADE
);

CREATE TABLE [reservas] (
    [Id] int NOT NULL IDENTITY,
    [HospedagemId] int NOT NULL,
    [HospedeId] int NOT NULL,
    [CheckIn] date NOT NULL,
    [CheckOut] date NOT NULL,
    [QuantidadeHospedes] int NOT NULL,
    [ValorTotal] decimal(10,2) NOT NULL,
    [Status] nvarchar(20) NOT NULL,
    [CriadoEm] datetime2 NOT NULL,
    CONSTRAINT [PK_reservas] PRIMARY KEY ([Id]),
    CONSTRAINT [FK_reservas_hospedagens_HospedagemId] FOREIGN KEY ([HospedagemId]) REFERENCES [hospedagens] ([Id]) ON DELETE NO ACTION,
    CONSTRAINT [FK_reservas_usuarios_HospedeId] FOREIGN KEY ([HospedeId]) REFERENCES [usuarios] ([Id]) ON DELETE NO ACTION
);

CREATE TABLE [avaliacoes] (
    [Id] int NOT NULL IDENTITY,
    [ReservaId] int NOT NULL,
    [HospedagemId] int NOT NULL,
    [HospedeId] int NOT NULL,
    [Nota] float NOT NULL,
    [Comentario] nvarchar(max) NULL,
    [CriadoEm] datetime2 NOT NULL,
    CONSTRAINT [PK_avaliacoes] PRIMARY KEY ([Id]),
    CONSTRAINT [FK_avaliacoes_hospedagens_HospedagemId] FOREIGN KEY ([HospedagemId]) REFERENCES [hospedagens] ([Id]) ON DELETE NO ACTION,
    CONSTRAINT [FK_avaliacoes_reservas_ReservaId] FOREIGN KEY ([ReservaId]) REFERENCES [reservas] ([Id]) ON DELETE NO ACTION,
    CONSTRAINT [FK_avaliacoes_usuarios_HospedeId] FOREIGN KEY ([HospedeId]) REFERENCES [usuarios] ([Id]) ON DELETE NO ACTION
);

CREATE INDEX [IX_avaliacoes_HospedagemId] ON [avaliacoes] ([HospedagemId]);
CREATE INDEX [IX_avaliacoes_HospedeId] ON [avaliacoes] ([HospedeId]);
CREATE INDEX [IX_avaliacoes_ReservaId] ON [avaliacoes] ([ReservaId]);
CREATE INDEX [IX_disponibilidades_bloqueios_HospedagemId] ON [disponibilidades_bloqueios] ([HospedagemId]);
CREATE INDEX [IX_hospedagem_fotos_HospedagemId] ON [hospedagem_fotos] ([HospedagemId]);
CREATE INDEX [IX_hospedagens_ProprietarioId] ON [hospedagens] ([ProprietarioId]);
CREATE INDEX [IX_reservas_HospedagemId_CheckIn_CheckOut_Status] ON [reservas] ([HospedagemId], [CheckIn], [CheckOut], [Status]);
CREATE INDEX [IX_reservas_HospedeId] ON [reservas] ([HospedeId]);
CREATE UNIQUE INDEX [IX_usuarios_Email] ON [usuarios] ([Email]);
```

```mermaid
erDiagram
    USUARIOS ||--o{ HOSPEDAGENS : "anuncia (1:N)"
    USUARIOS ||--o{ RESERVAS : "solicita (1:N)"
    USUARIOS ||--o{ AVALIACOES : "escreve (1:N)"

    HOSPEDAGENS ||--o{ HOSPEDAGEM_FOTOS : "possui (1:N)"
    HOSPEDAGENS ||--o{ DISPONIBILIDADES_BLOQUEIOS : "bloqueia (1:N)"
    HOSPEDAGENS ||--o{ RESERVAS : "recebe (1:N)"
    HOSPEDAGENS ||--o{ AVALIACOES : "acumula (1:N)"

    RESERVAS ||--o{ AVALIACOES : "origina"

    USUARIOS {
        int Id PK
        string Nome
        string Email
        string SenhaHash
        string Perfil
        datetime CriadoEm
        datetime ExcluidoEm
    }

    HOSPEDAGENS {
        int Id PK
        int ProprietarioId FK
        string Titulo
        string Descricao
        string CEP
        string Logradouro
        string Numero
        string Complemento
        string Bairro
        string Cidade
        string Estado
        decimal PrecoPorNoite
        int CapacidadeHospedes
        string Status
        datetime CriadoEm
        datetime AtualizadoEm
    }

    HOSPEDAGEM_FOTOS {
        int Id PK
        int HospedagemId FK
        string Url
        bit IsCapa
    }

    DISPONIBILIDADES_BLOQUEIOS {
        int Id PK
        int HospedagemId FK
        datetime DataInicio
        datetime DataFim
        string Motivo
    }

    RESERVAS {
        int Id PK
        int HospedagemId FK
        int HospedeId FK
        date CheckIn
        date CheckOut
        int QuantidadeHospedes
        decimal ValorTotal
        string Status
        datetime CriadoEm
    }

    AVALIACOES {
        int Id PK
        int ReservaId FK
        int HospedagemId FK
        int HospedeId FK
        float Nota
        string Comentario
        datetime CriadoEm
    }
```

## 2.2. Integração e Infraestrutura Distribuída

**Arquitetura em execução.** O backend é uma única Web API ASP.NET Core 8 organizada em módulos (`Usuarios`, `Hospedagens` — busca e disponibilidade —, `GestaoHospedagens` e `Reservas`), cada um com controllers, services e repositories próprios. Os clientes Web e Mobile falam com a API por REST sobre HTTP, com JSON e autenticação JWT *stateless*: nenhuma sessão fica guardada no servidor, então qualquer instância da API atende qualquer requisição. Todos os módulos usam o mesmo banco SQL Server por meio do EF Core. A Etapa 1 descrevia serviços independentes (incluindo Avaliações e Notificações); a equipe manteve os domínios como módulos de uma API única (ver [Seção 1](#1-escopo-e-objetivos-do-backend)), e Avaliações e Notificações não fazem parte desta versão.

**Pool de conexões.** A API não abre uma conexão por consulta: o provedor ADO.NET do SQL Server (`Microsoft.Data.SqlClient`, usado pelo EF Core) mantém um pool por *connection string* e reaproveita conexões já abertas. Cada requisição usa um `AppDbContext` de escopo próprio, que devolve a conexão ao pool ao terminar. O tamanho padrão do pool (100 conexões por instância) é suficiente para o cenário do projeto; com várias instâncias, o total deve respeitar o limite de conexões do banco.

**Fronteira entre Reservas e Disponibilidade.** Busca, consulta de disponibilidade e gestão de hospedagens precisam saber quais períodos estão reservados, mas não dependem do módulo de Reservas: consomem apenas o contrato `IReservaDisponibilidadeProvider` (pasta `Common/Disponibilidade`), implementado por `ReservaDisponibilidadeProvider` no módulo de Reservas e registrado na injeção de dependência. O contrato expõe três operações: listar as reservas de uma hospedagem numa janela, verificar se existe reserva conflitante num período e fornecer a consulta dos ids de hospedagem com reserva num período — esta última é composta pela busca na mesma instrução SQL, junto com os filtros e a paginação, sem uma consulta por hospedagem. No sentido inverso, a criação de reserva consulta a disponibilidade pelo serviço do módulo `Hospedagens` (`ExisteConflitosAsync`), que verifica bloqueios do proprietário e reservas. **Rastro:** até a versão anterior, esse contrato era atendido por um provider temporário que sempre respondia "sem reservas"; por isso a disponibilidade e a busca ignoravam as reservas. O provider temporário foi removido.

**Regra de sobreposição.** Reservas e bloqueios são contados em diárias e comparados como intervalos semiabertos `[início, fim)`: dois períodos conflitam quando `novo.inicio < existente.fim` e `novo.fim > existente.inicio`. O dia de check-out fica livre, então uma reserva pode começar no dia em que outra termina. Só reservas `CONFIRMADA` ocupam a agenda; `CANCELADA` e `CONCLUIDA` não contam. **Rastro:** antes, os repositórios de busca e disponibilidade comparavam os bloqueios com `<=`/`>=` (intervalo fechado), o que tornava indisponível também o dia final; a regra passou a semiaberta em todos os pontos.

**Concorrência na criação de reserva.** O risco principal é duas pessoas reservarem o mesmo período ao mesmo tempo: as duas verificam a agenda livre e as duas gravam. A equipe resolveu no banco, com transação e bloqueio de linha na hospedagem:

1. a API abre uma transação e lê a hospedagem com `SELECT * FROM hospedagens WITH (UPDLOCK, ROWLOCK) WHERE Id = @id`;
2. com a linha bloqueada, verifica conflito com reservas `CONFIRMADA` e bloqueios do proprietário;
3. se houver conflito, responde `409 RESERVA_CONFLITO` e desfaz a transação; se não, grava a reserva e confirma a transação.

O `UPDLOCK` é mantido até o fim da transação e é incompatível com outro `UPDLOCK` na mesma linha: uma segunda criação para a mesma hospedagem espera no passo 1 e só consulta as reservas depois que a primeira confirmou, recebendo `409`. Reservas de hospedagens diferentes não disputam o mesmo bloqueio. A criação de bloqueio de datas e a exclusão lógica da hospedagem usam o mesmo bloqueio de linha antes de verificar as reservas, para que não se intercalem com uma reserva concorrente. Motivo: é o isolamento transacional previsto na Etapa 1 ("bloqueio no registro da hospedagem"), sem nenhuma infraestrutura além do banco que o projeto já usa. Alternativas descartadas: lock distribuído, Redis ou fila de reservas, que acrescentariam componentes sem ganho para uma API que grava num único banco; e nível de isolamento `SERIALIZABLE` em toda a transação, que bloqueia faixas de índice mais amplas e aumenta a chance de *deadlock*. O cancelamento apenas muda o status de uma reserva e libera o período, então não precisa do bloqueio de linha.

**Verificação e limitações.** Com duas e com cinco requisições simultâneas para o mesmo período, exatamente uma recebeu `201` e as demais `409`. O comportamento foi validado em cenário acadêmico, não sob carga. O `UPDLOCK` é um recurso do SQL Server; outro banco exigiria mecanismo equivalente. Notificação de mudança de status de reserva, prevista na Etapa 1, não está implementada e fica como evolução futura.

---

# 3. Especificação Avançada de Endpoints

Abaixo se encontra os contratos que foram implementados, detalhando os métodos HTTP, URLs, payloads aceitos e possíveis status codes retornados.

### 3.1. Relação Geral de Endpoints

| Método / Verbo | Caminho da Rota (URI) | Descrição do Recurso / Ação | Reclama Autenticação? | Responsável Técnico |
| :---: | :--- | :--- | :---: | :---: |
| `POST` | `/api/v1/usuarios` | Cadastro de usuário (hóspede ou proprietário) | Não | Gabriel Eger |
| `POST` | `/api/v1/auth/login` | Autenticação e emissão de token JWT | Não | Gabriel Eger |
| `GET` | `/api/v1/usuarios/{id}` | Dados cadastrais da própria conta | Sim (o próprio usuário) | Gabriel Eger |
| `PUT` | `/api/v1/usuarios/{id}` | Atualização de nome e e-mail da própria conta | Sim (o próprio usuário) | Gabriel Eger |
| `PUT` | `/api/v1/usuarios/{id}/senha` | Troca de senha mediante a senha atual | Sim (o próprio usuário) | Gabriel Eger |
| `DELETE` | `/api/v1/usuarios/{id}` | Exclusão lógica da própria conta (anonimiza nome e e-mail) | Sim (o próprio usuário) | Gabriel Eger |
| `GET` | `/api/v1/hospedagens` | Busca e listagem geral de acomodações com filtros | Não | Nico Costa |
| `GET` | `/api/v1/hospedagens/{id}` | Detalhes públicos de uma acomodação específica | Não | Nico Costa |
| `GET` | `/api/v1/hospedagens/{id}/disponibilidade` | Períodos indisponíveis (bloqueios do proprietário e reservas confirmadas) em uma janela de datas | Não | Nico Costa |
| `POST` | `/api/v1/gestao-hospedagens` | Cadastro de nova acomodação com fotos e endereço completo | Sim (`PROPRIETARIO`) | Luanna Gyovana |
| `GET` | `/api/v1/gestao-hospedagens/{id}` | Detalhes completos da acomodação para o proprietário | Sim (`PROPRIETARIO` - Dono) | Luanna Gyovana |
| `GET` | `/api/v1/gestao-hospedagens/minhas-propriedades` | Listagem das acomodações pertencentes ao proprietário autenticado | Sim (`PROPRIETARIO`) | Luanna Gyovana |
| `PUT` | `/api/v1/gestao-hospedagens/{id}` | Atualização integral dos dados cadastrais do anúncio | Sim (`PROPRIETARIO` - Dono) | Luanna Gyovana |
| `DELETE` | `/api/v1/gestao-hospedagens/{id}` | Desativação lógica (*soft delete*) alterando status para `EXCLUIDO` | Sim (`PROPRIETARIO` - Dono) | Luanna Gyovana |
| `POST` | `/api/v1/gestao-hospedagens/{id}/bloqueios` | Bloqueio manual de datas na agenda da acomodação | Sim (`PROPRIETARIO` - Dono) | Luanna Gyovana |
| `POST` | `/api/v1/reservas` | Criação de reserva pelo usuário autenticado (valor calculado pela API) | Sim (qualquer perfil) |
| `GET` | `/api/v1/reservas` | Reservas do usuário: as que fez como hóspede e as recebidas nas suas hospedagens (filtro `status`) | Sim (qualquer perfil) | 
| `GET` | `/api/v1/reservas/{id}` | Detalhe de uma reserva | Sim (hóspede da reserva ou dono da hospedagem) |
| `DELETE` | `/api/v1/reservas/{id}` | Cancelamento lógico: status passa a `CANCELADA` | Sim (hóspede da reserva ou dono da hospedagem) |

As rotas marcadas `PROPRIETARIO` são protegidas por `[Authorize(Roles = "PROPRIETARIO")]` na classe `GestaoHospedagensController`. As operações de detalhe, alteração, exclusão e bloqueio de datas validam adicionalmente a posse do proprietário sobre o recurso. Um token de `HOSPEDE` recebe `403 ACESSO_NEGADO` e uma requisição sem token recebe `401 NAO_AUTENTICADO`.

**Divergência em relação à Etapa 1 (decisão da equipe):** a Etapa 1 previa leitura e escrita de hospedagens no mesmo recurso (`POST/PUT/DELETE /api/v1/hospedagens`). A equipe separou a leitura pública (`/api/v1/hospedagens`, módulo `Hospedagens`) da gestão pelo proprietário (`/api/v1/gestao-hospedagens`, módulo `GestaoHospedagens`), para que cada controller tenha uma única política de acesso — público de um lado, `PROPRIETARIO` do outro — sem misturar `[AllowAnonymous]` e restrição de perfil rota a rota. Alternativa descartada: manter um único controller em `/hospedagens` com autorização por método. A listagem do proprietário ficou em `/gestao-hospedagens/minhas-propriedades` (a Etapa 1 citava `/hospedagens/meus-anuncios`).

---

### 3.2. Detalhamento dos Payloads de Requisição e Resposta

As respostas de erro de toda a API seguem o envelope único definido na Etapa 1:

```json
{
  "erro": "CODIGO_DO_ERRO",
  "mensagem": "Descrição legível do problema.",
  "detalhes": { }
}
```

Todos os controllers da API devolvem erros nesse envelope, lançando a exceção de negócio da aplicação (`ApiException`) que o middleware de erros converte. Antes, os endpoints de gestão e de leitura pública de hospedagens respondiam `400` e `404` apenas com `{ "mensagem": "..." }`; passaram ao envelope, com os códigos `HOSPEDAGEM_NAO_ENCONTRADA` (`404`), `REGRA_DE_NEGOCIO` (`400`) e `ACESSO_NEGADO` (`403`). Rotas e respostas de sucesso não mudaram.

**Enumerações como texto.** Valores de enumeração (por exemplo, `origem` na disponibilidade) são serializados pelo nome (`"BLOQUEIO"`), e não pelo número, por meio do `JsonStringEnumConverter` registrado globalmente na API. Antes o campo saía como `0`, o que obrigava os clientes a conhecer a ordem interna do enum. Alternativa descartada: converter enum para string em cada DTO, que espalharia a mesma regra por vários schemas.

#### Endpoint: `POST /api/v1/usuarios` (Cadastro de Usuário)
- **Autenticação**: não exige (endpoint público).
- **Payload de Entrada (JSON)**:
  ```json
  {
    "nome": "Ana Souza",
    "email": "ana.souza@email.com",
    "senha": "senha_forte_123",
    "perfil": "HOSPEDE"
  }
  ```
- **Validações**: `nome` obrigatório; `email` obrigatório, formato válido e único na base; `senha` obrigatória com mínimo de 8 caracteres; `perfil` restrito a `HOSPEDE` ou `PROPRIETARIO`.
- **Resposta de Sucesso (`201 Created`)** — a senha nunca retorna no payload:
  ```json
  { "id": 42, "nome": "Ana Souza", "email": "ana.souza@email.com", "perfil": "HOSPEDE" }
  ```
- **Erros**:
  - `400 Bad Request` (`DADOS_INVALIDOS`): campo obrigatório ausente, e-mail malformado, senha curta ou perfil desconhecido.
  - `409 Conflict` (`EMAIL_JA_CADASTRADO`): já existe usuário com o e-mail informado.

#### Endpoint: `POST /api/v1/auth/login` (Autenticação)
- **Autenticação**: não exige (endpoint público).
- **Payload de Entrada (JSON)**:
  ```json
  { "email": "ana.souza@email.com", "senha": "senha_forte_123" }
  ```
- **Resposta de Sucesso (`200 OK`)**:
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 3600,
    "usuario": { "id": 42, "nome": "Ana Souza", "perfil": "HOSPEDE" }
  }
  ```
- **Erros**:
  - `401 Unauthorized` (`CREDENCIAIS_INVALIDAS`): e-mail inexistente **ou** senha incorreta — a mensagem é propositalmente a mesma nos dois casos para não revelar quais e-mails possuem cadastro (prevenção de enumeração de usuários).

#### Endpoint: `GET /api/v1/hospedagens` (Busca de Hospedagens)
- **Autenticação**: não exige (endpoint público).
- **Parâmetros de consulta (todos opcionais)**: `cidade`, `estado`, `checkIn`, `checkOut`, `precoMinimo`, `precoMaximo`, `capacidadeHospedes`, `pagina` (padrão `1`), `tamanhoPagina` (padrão `10`, máximo `50`).
  Exemplo: `/api/v1/hospedagens?cidade=Ouro%20Preto&capacidadeHospedes=2&pagina=1&tamanhoPagina=10`
- **Resposta de Sucesso (`200 OK`)**:
  ```json
  {
    "hospedagens": [
      {
        "id": 12,
        "titulo": "Chalé Vista da Serra",
        "cidade": "Ouro Preto",
        "estado": "MG",
        "precoPorNoite": 250.00,
        "capacidadeHospedes": 4,
        "fotoCapa": null,
        "fotos": [],
        "mediaAvaliacao": 0,
        "totalAvaliacoes": 0
      }
    ],
    "totalRegistros": 1,
    "pagina": 1,
    "tamanhoPagina": 10
  }
  ```
- **Filtro de período**: com `checkIn` e `checkOut`, a busca exclui as hospedagens que tenham bloqueio do proprietário ou reserva `CONFIRMADA` sobrepondo o período `[checkIn, checkOut)`. O dia de `checkOut` não conta como ocupado. Informado só `checkIn`, `checkOut` passa a ser o dia seguinte; informado só `checkOut`, `checkIn` passa a ser hoje.
- **Erros**:
  - `400 Bad Request` (`DADOS_INVALIDOS`): parâmetro fora do intervalo aceito (preço negativo, capacidade menor que 1, página ou tamanho de página inválidos).
  - `400 Bad Request` (`REGRA_DE_NEGOCIO`): `checkIn` no passado, `checkOut` não posterior a `checkIn` ou `precoMinimo` maior que `precoMaximo`.

#### Endpoint: `GET /api/v1/hospedagens/{id}/disponibilidade` (Consulta de Disponibilidade)
- **Autenticação**: não exige (endpoint público).
- **Parâmetros de consulta (opcionais)**: `inicio` (padrão: hoje) e `fim` (padrão: hoje + 6 meses). A janela não pode começar no passado, ultrapassar 6 meses a partir de hoje, nem ter `fim` menor ou igual a `inicio`.
- **Resposta de Sucesso (`200 OK`)** — `origem` é serializado como texto:
  ```json
  {
    "hospedagemId": 12,
    "inicio": "2026-12-01T00:00:00",
    "fim": "2026-12-31T00:00:00",
    "periodosIndisponiveis": [
      { "dataInicio": "2026-12-05T00:00:00", "dataFim": "2026-12-08T00:00:00", "origem": "RESERVA" },
      { "dataInicio": "2026-12-20T00:00:00", "dataFim": "2026-12-27T00:00:00", "origem": "BLOQUEIO" }
    ]
  }
  ```
- **Regra**: a resposta reúne, em ordem de `dataInicio`, os bloqueios do proprietário (`origem: "BLOQUEIO"`) e as reservas `CONFIRMADA` (`origem: "RESERVA"`) que se sobrepõem à janela. `dataFim` é exclusivo: é o dia em que a hospedagem volta a ficar livre (no exemplo, uma reserva de 5 a 8 de dezembro libera a entrada no dia 8). Reservas canceladas não aparecem. Antes, esta consulta devolvia apenas bloqueios, pois as reservas ainda não eram lidas (ver [Seção 2.2](#22-integracao-e-infraestrutura-distribuida)).
- **Erros**:
  - `400 Bad Request` (`REGRA_DE_NEGOCIO`): janela de datas inválida.
  - `404 Not Found` (`HOSPEDAGEM_NAO_ENCONTRADA`): hospedagem inexistente ou não publicada.

#### Endpoint: `POST /api/v1/gestao-hospedagens` (Cadastro de Hospedagem)
- **Autenticação**: Requer token JWT com claim role = "PROPRIETARIO". O proprietarioId é extraído do claim sub do token.
- **Payload de Entrada (JSON)**:
 ```json
{
  "titulo": "Chalé Vista da Serra",
  "descricao": "Chalé acolhedor para 4 pessoas com lareira e vista panorâmica.",
  "cep": "35400-000",
  "logradouro": "Estrada da Serra",
  "numero": "km 3",
  "complemento": "Sítio Primavera",
  "bairro": "Zona Rural",
  "cidade": "Ouro Preto",
  "estado": "MG",
  "capacidadeHospedes": 4,
  "precoPorNoite": 250.00,
  "fotosUrls": [
    "https://storage.exemplo.com/hosp12-capa.jpg",
    "https://storage.exemplo.com/hosp12-quarto.jpg"
  ]
}
```
- **Validações**: titulo, descricao, cep, logradouro, numero, bairro, cidade e estado obrigatórios; capacidadeHospedes superior a zero; precoPorNoite estritamente positivo.
- **Resposta de Sucesso (`201 Created`)**, com cabeçalho `Location` apontando para `GET /api/v1/gestao-hospedagens/{id}`:
  ```json
  {
    "id": 12,
    "proprietarioId": 15,
    "titulo": "Chalé Vista da Serra",
    "descricao": "Chalé acolhedor para 4 pessoas com lareira e vista panorâmica.",
    "cep": "35400000",
    "logradouro": "Estrada da Serra",
    "numero": "km 3",
    "complemento": "Sítio Primavera",
    "bairro": "Zona Rural",
    "cidade": "Ouro Preto",
    "estado": "MG",
    "capacidadeHospedes": 4,
    "precoPorNoite": 250.00,
    "status": "PUBLICADO",
    "fotoCapa": "https://storage.exemplo.com/hosp12-capa.jpg",
    "fotos": [
      { "id": 1, "url": "https://storage.exemplo.com/hosp12-capa.jpg", "isCapa": true },
      { "id": 2, "url": "https://storage.exemplo.com/hosp12-quarto.jpg", "isCapa": false }
    ],
    "criadoEm": "2026-09-08T19:00:00Z",
    "atualizadoEm": "2026-09-08T19:00:00Z"
  }
  ```
- **Erros**:
  - `400 Bad Request` (`DADOS_INVALIDOS`): dados em desacordo com as regras de validação.
  - `401 Unauthorized`  (`NAO_AUTENTICADO`): token JWT ausente ou expirado.
  - `403 Forbidden` (`ACESSO_NEGADO`): utilizador sem perfil de proprietário.

#### Endpoint: `GET /api/v1/gestao-hospedagens/{id}` (Detalhes da Acomodação para o Proprietário)
- **Autenticação**: Requer token JWT de perfil `PROPRIETARIO`. O serviço valida se o solicitante é o titular (`proprietarioId`) do registro.
- **Parâmetros de Rota**: `id` (inteiro correspondente à acomodação).
- **Resposta de Sucesso (`200 OK`)**:
  ```json
  {
    "id": 12,
    "proprietarioId": 15,
    "titulo": "Chalé Vista da Serra",
    "descricao": "Chalé acolhedor para 4 pessoas com lareira e vista panorâmica.",
    "cep": "35400000",
    "logradouro": "Rua das Flores",
    "numero": "120",
    "complemento": "Chalé 2",
    "bairro": "Centro",
    "cidade": "Ouro Preto",
    "estado": "MG",
    "capacidadeHospedes": 4,
    "precoPorNoite": 320.00,
    "status": "PUBLICADO",
    "fotoCapa": "https://exemplo.com/fotos/chale1.jpg",
    "fotos": [
      {
        "id": 1,
        "url": "https://exemplo.com/fotos/chale1.jpg",
        "isCapa": true
      }
    ],
    "criadoEm": "2026-09-08T19:00:00Z",
    "atualizadoEm": "2026-09-08T19:00:00Z"
  }
  ```
- **Erros**:
  - `401 Unauthorized` (`NAO_AUTENTICADO`): token JWT ausente ou inválido.
  - `403 Forbidden` (`ACESSO_NEGADO`): perfil sem role de proprietário ou tentativa de visualizar acomodação de outro usuário.
  - `404 Not Found` (`HOSPEDAGEM_NAO_ENCONTRADA`): acomodação inexistente.

#### Endpoint:` GET /api/v1/gestao-hospedagens/minhas-propriedades`(Listagem do Proprietário)
- **Autenticação**: Requer token JWT com perfil PROPRIETARIO. O filtro é realizado automaticamente pelo identificador extraído do token.
- **Resposta de Sucesso (`200 OK`)**:
```json
[
  {
    "id": 12,
    "proprietarioId": 15,
    "titulo": "Chalé Vista da Serra",
    "descricao": "Chalé acolhedor para 4 pessoas com lareira e vista panorâmica.",
    "cidade": "Ouro Preto",
    "estado": "MG",
    "capacidadeHospedes": 4,
    "precoPorNoite": 250.00,
    "status": "PUBLICADO",
    "criadoEm": "2026-09-08T19:00:00Z",
    "fotos": [
      { "id": 1, "url": "https://storage.exemplo.com/hosp12-capa.jpg", "ordem": 1 }
    ]
  }
]
```
- **Erros**:
  - `401 Unauthorized` (`NAO_AUTENTICADO`): credenciais ausentes.
  - `403 Forbidden` (`ACESSO_NEGADO`): perfil inválido.

#### Endpoint:` PUT/api/v1/gestao-hospedagens/{id} `(Edição de Hospedagem)
- **Autenticação**:Requer token JWT de perfil PROPRIETARIO. O serviço valida se o solicitante é o titular do registo.
- **Parâmetros de Rota**: id (inteiro).
- **Payload de Entrada (JSON)**:
```json
{
  "titulo": "Chalé Vista da Serra - Luxo",
  "descricao": "Chalé reformado com banheira de hidromassagem e lareira.",
  "capacidadeHospedes": 4,
  "precoPorNoite": 320.00,
  "status": "PUBLICADO"
}
```
- **Resposta de Sucesso (`200 OK`)**: Retorna o objeto AcomodacaoResponse com os dados atualizados e atualizadoEm registado
- **Erros**:
  - `400 Bad Request` (`DADOS_INVALIDOS`): dados em desacordo com as regras de validação.
  - `401 Unauthorized` (`NAO_AUTENTICADO`): sem credenciais.
  - `403 Forbidden` (`ACESSO_NEGADO`): usuário logado não é o proprietário desta hospedagem.
  - `404 Not Found` (`HOSPEDAGEM_NAO_ENCONTRADA`): id informado não existe.

 #### Endpoint:` DELETE /api/v1/gestao-hospedagens/{id} `(Exclusão Lógica)
 - **Autenticação**: Requer token JWT de perfil PROPRIETARIO e posse comprovada sobre o recurso.
 - **Regra de Negócio**: Aplicação de exclusão lógica (soft delete). O registo não é eliminado fisicamente do banco de dados para preservar o histórico financeiro e integridade de reservas/avaliações passadas; o campo status é alterado para **EXCLUIDO**.
 - **Resposta de Sucesso** (`204 No Content`).
 - **Erros**:
   - `401 Unauthorized` (`NAO_AUTENTICADO`): sem token válido.
   - `403 Forbidden` (`ACESSO_NEGADO`): utilizador não é o proprietário do anúncio.
   - `404 Not Found` (`HOSPEDAGEM_NAO_ENCONTRADA`): ID inexistente.
   - `409 Conflict` (`HOSPEDAGEM_POSSUI_RESERVAS_ATIVAS`): a hospedagem tem reserva `CONFIRMADA` com check-out depois de hoje (futura ou em andamento). A equipe incluiu a estadia em andamento porque excluir o anúncio no meio dela deixaria o hóspede sem a hospedagem publicada; reservas canceladas ou concluídas não impedem a exclusão. A verificação e a mudança de status ocorrem na mesma transação, com o bloqueio de linha descrito na [Seção 2.2](#22-integracao-e-infraestrutura-distribuida).

 #### Endpoint:`POST /api/v1/gestao-hospedagens/{id}/bloqueios `(Bloqueio de Agenda)
 - **Autenticação**: Requer token JWT de perfil PROPRIETARIO e verificação de posse.
 - **Parâmetros de Rota**: id (inteiro correspondente à acomodação).
 - **Payload de Entrada (JSON)**:
   ```json
   {
   "checkIn": "2026-10-10T00:00:00Z",
   "checkOut": "2026-10-15T00:00:00Z",
   "motivo": "Reforma do telhado e pintura interna"
   }
**Validações**: checkIn e checkOut obrigatórios; checkOut precisa ser posterior ao checkIn. As datas são gravadas como dias inteiros (hora descartada) e o período é semiaberto `[checkIn, checkOut)`: o dia de `checkOut` fica livre. Antes, um bloqueio com `checkOut` igual a `checkIn` era aceito; com a regra semiaberta ele não bloquearia nenhum dia, por isso passou a ser recusado.
 - **Conflito com reservas**: o bloqueio é recusado quando existe reserva `CONFIRMADA` sobreposta ao período, pois bloquear datas já vendidas deixaria a reserva sem garantia. Bloqueios sobrepostos a outros bloqueios do mesmo proprietário continuam aceitos.
 - **Persistência**: `checkIn`/`checkOut` do contrato são gravados nos campos `DataInicio`/`DataFim` do modelo de bloqueio (tabela `disponibilidades_bloqueios`); os nomes do contrato publicado foram mantidos para não quebrar os clientes.
 - **Resposta de Sucesso** (`201 Created `):
```json
{
  "id": 5,
  "checkIn": "2026-10-10T00:00:00",
  "checkOut": "2026-10-15T00:00:00",
  "motivo": "Reforma do telhado e pintura interna"
}
```
- **Erros**:
  - `400 Bad Request` (`REGRA_DE_NEGOCIO`): data final igual ou anterior à inicial.
  - `401 Unauthorized` (`NAO_AUTENTICADO`): sem token válido.
  - `403 Forbidden` (`ACESSO_NEGADO`): usuário sem perfil `PROPRIETARIO` ou que não é o titular do imóvel.
  - `404 Not Found` (`HOSPEDAGEM_NAO_ENCONTRADA`): acomodação não localizada.
  - `409 Conflict` (`BLOQUEIO_CONFLITO`): existe reserva confirmada no período. Exemplo:
    ```json
    {
      "erro": "BLOQUEIO_CONFLITO",
      "mensagem": "Existe reserva confirmada no período informado.",
      "detalhes": { "hospedagemId": 12, "checkIn": "2026-10-11", "checkOut": "2026-10-12" }
    }
    ```

#### Endpoint: `POST /api/v1/reservas` (Criação de Reserva)
- **Autenticação**: requer token JWT de qualquer perfil. O hóspede da reserva é o usuário do token (claim `sub`); o corpo não aceita `hospedeId`.
- **Payload de Entrada (JSON)** — datas no formato `AAAA-MM-DD` (diárias inteiras):
  ```json
  {
    "hospedagemId": 12,
    "checkIn": "2026-10-10",
    "checkOut": "2026-10-13",
    "quantidadeHospedes": 2
  }
  ```
- **Validações**: `hospedagemId`, `checkIn` e `checkOut` obrigatórios; `quantidadeHospedes` mínimo 1 (`400 DADOS_INVALIDOS`). Regras de negócio (`400 REGRA_DE_NEGOCIO`): `checkOut` posterior a `checkIn`; `checkIn` não pode ser anterior à data atual (UTC); `quantidadeHospedes` até a `capacidadeHospedes` da hospedagem; o proprietário não pode reservar a própria hospedagem.
- **Cálculo do valor**: `valorTotal = noites × precoPorNoite`, com `noites = checkOut − checkIn` em dias. O valor é calculado pela API a partir da diária gravada no momento da reserva; o cliente não envia preço.
- **Resposta de Sucesso (`201 Created`)**, com cabeçalho `Location` apontando para `GET /api/v1/reservas/{id}` — 3 noites de uma hospedagem de 250,00:
  ```json
  {
    "id": 301,
    "hospedagemId": 12,
    "hospedeId": 42,
    "checkIn": "2026-10-10",
    "checkOut": "2026-10-13",
    "quantidadeHospedes": 2,
    "valorTotal": 750.00,
    "status": "CONFIRMADA",
    "criadoEm": "2026-09-26T21:00:00Z"
  }
  ```
- **Erros**:
  - `400 Bad Request` (`DADOS_INVALIDOS`): campo obrigatório ausente ou fora do formato.
  - `400 Bad Request` (`REGRA_DE_NEGOCIO`): datas inválidas, capacidade excedida ou reserva da própria hospedagem.
  - `401 Unauthorized` (`NAO_AUTENTICADO`): token ausente ou inválido.
  - `404 Not Found` (`HOSPEDAGEM_NAO_ENCONTRADA`): hospedagem inexistente ou com status diferente de `PUBLICADO` (`PAUSADO`/`EXCLUIDO`). A equipe tratou a hospedagem não publicada como inexistente para quem reserva, como já faz a consulta pública de disponibilidade; alternativa descartada: `400` específico, que revelaria anúncios fora do catálogo.
  - `409 Conflict` (`RESERVA_CONFLITO`): o período `[checkIn, checkOut)` se sobrepõe a uma reserva `CONFIRMADA` ou a um bloqueio do proprietário na mesma hospedagem. O dia de check-out de uma reserva existente fica livre: com uma reserva de 10 a 13, um pedido de 12 a 14 recebe `409` e um de 13 a 15 é aceito. Exemplo:
    ```json
    {
      "erro": "RESERVA_CONFLITO",
      "mensagem": "A hospedagem não está disponível no período solicitado.",
      "detalhes": { "hospedagemId": 12, "checkIn": "2026-10-12", "checkOut": "2026-10-14" }
    }
    ```
- **Conflito de período**: a verificação e a gravação ocorrem na mesma transação, com bloqueio de linha na hospedagem, de modo que duas requisições simultâneas para o mesmo período resultam em uma `201` e uma `409` (ver [Seção 2.2](#22-integracao-e-infraestrutura-distribuida)). **Rastro:** na versão anterior, a criação não verificava sobreposição e aceitava reservas sobrepostas; o `409 RESERVA_CONFLITO` previsto na Etapa 1 passou a ser emitido.

#### Endpoint: `GET /api/v1/reservas` (Listagem de Reservas do Usuário)
- **Autenticação**: requer token JWT de qualquer perfil.
- **Parâmetro de consulta (opcional)**: `status` — `CONFIRMADA`, `CANCELADA` ou `CONCLUIDA`. Exemplo: `/api/v1/reservas?status=CANCELADA`.
- **Regra**: retorna as reservas em que o usuário do token é o hóspede **ou** o proprietário da hospedagem reservada, ordenadas por `checkIn` decrescente. Na prática, o hóspede vê as próprias reservas e o proprietário vê as recebidas nas suas hospedagens (e também as que ele mesmo fez em hospedagens de terceiros). A equipe usou a mesma regra de posse do detalhe em vez de decidir pelo perfil do token; alternativa descartada: filtrar por `role`, que esconderia do proprietário as reservas que ele fez como hóspede.
- **Resposta de Sucesso (`200 OK`)**: lista de objetos no mesmo formato da resposta de criação (lista vazia quando não há reservas).
- **Erros**:
  - `400 Bad Request` (`DADOS_INVALIDOS`): valor de `status` desconhecido.
  - `401 Unauthorized` (`NAO_AUTENTICADO`): token ausente ou inválido.

#### Endpoint: `GET /api/v1/reservas/{id}` (Detalhe de Reserva)
- **Autenticação**: requer token JWT; apenas o hóspede da reserva ou o proprietário da hospedagem.
- **Resposta de Sucesso (`200 OK`)**: objeto da reserva (mesmo formato da criação).
- **Erros**:
  - `401 Unauthorized` (`NAO_AUTENTICADO`): token ausente ou inválido.
  - `403 Forbidden` (`ACESSO_NEGADO`): usuário não é o hóspede nem o dono da hospedagem.
  - `404 Not Found` (`RESERVA_NAO_ENCONTRADA`): id inexistente.

#### Endpoint: `DELETE /api/v1/reservas/{id}` (Cancelamento de Reserva)
- **Autenticação**: requer token JWT; apenas o hóspede da reserva ou o proprietário da hospedagem.
- **Regra de Negócio**: cancelamento lógico. O registro permanece na tabela `reservas` e o `status` passa de `CONFIRMADA` para `CANCELADA`. Decisão da equipe: preservar o histórico (a avaliação de uma estadia referencia a reserva por FK) e deixar o período livre, pois apenas reservas `CONFIRMADA` ocupam a agenda. Alternativa descartada: exclusão física, que perderia o histórico e esbarraria na FK de `avaliacoes`. Cancelar uma reserva já `CANCELADA` é idempotente: retorna `200` com o mesmo objeto, sem nova escrita.
- **Resposta de Sucesso (`200 OK`)**: objeto da reserva com `"status": "CANCELADA"`.
- **Erros**:
  - `401 Unauthorized` (`NAO_AUTENTICADO`): token ausente ou inválido.
  - `403 Forbidden` (`ACESSO_NEGADO`): usuário não é o hóspede nem o dono da hospedagem.
  - `404 Not Found` (`RESERVA_NAO_ENCONTRADA`): id inexistente.
  - `409 Conflict` (`RESERVA_CONCLUIDA`): a reserva já está `CONCLUIDA` e não pode ser cancelada. A Etapa 1 previa apenas o status `409`; o código `RESERVA_CONCLUIDA` foi definido pela equipe.
- **Limitação atual**: nenhum processo da API move reservas para `CONCLUIDA` (não há rotina agendada após o check-out); o `409` só ocorre para reservas cujo status tenha sido alterado diretamente no banco.

---

### 3.3. Segurança e Autorização

#### Visão Geral

A segurança da API é baseada em **autenticação stateless via JWT (JSON Web Token)** sobre HTTPS, implementada com o middleware nativo do ASP.NET Core (`Microsoft.AspNetCore.Authentication.JwtBearer`). Não há sessão no servidor: após o login, o cliente (web React ou móvel React Native) envia o token em cada requisição no cabeçalho `Authorization: Bearer <token>`, e a API valida assinatura, expiração e emissor localmente, sem consulta ao banco. Essa escolha favorece a arquitetura distribuída da solução — qualquer instância da API consegue validar o token de forma independente, o que permite escala horizontal sem armazenamento compartilhado de sessão.

#### Geração e Assinatura do Token

| Aspecto | Decisão | Justificativa |
| :--- | :--- | :--- |
| Algoritmo de assinatura | `HS256` (HMAC-SHA256, chave simétrica) | A API é um monólito modular: emissor e validador do token são o mesmo serviço, então não há necessidade do par de chaves assimétrico do `RS256` (indicado quando serviços *distintos* precisam validar tokens sem conhecer a chave privada). `HS256` é mais simples de operar e igualmente seguro neste cenário. |
| Chave de assinatura | Segredo de no mínimo 256 bits, fornecido por variável de ambiente (`Jwt__Secret`) / *user secrets* em desenvolvimento | A chave nunca é versionada no repositório (ver regra de não commitar segredos). Em produção seria injetada pelo Azure App Service (App Settings). |
| Tempo de expiração | 3600 segundos (1 hora), refletido no campo `expiresIn` da resposta de login | Equilíbrio entre usabilidade (evitar relogins constantes durante uma busca/reserva) e janela de exposição em caso de vazamento do token. |
| Claims incluídas | `sub` (id do usuário), `name` (nome), `email`, `role` (`HOSPEDE` \| `PROPRIETARIO`), `exp`, `iat`, `iss`, `aud` | O `sub` permite que os demais serviços identifiquem o dono da requisição (ex.: `proprietarioId` extraído do token no cadastro de hospedagem); o `role` alimenta o RBAC descrito abaixo. |

#### Armazenamento de Senhas

As senhas **nunca são armazenadas em texto claro nem trafegam em respostas**. No cadastro, a senha é processada com **BCrypt** (pacote `BCrypt.Net-Next`, *work factor* 12) e apenas o hash resultante é persistido na coluna `senha_hash` da tabela de usuários. O BCrypt foi escolhido por ser um algoritmo de hash adaptativo com *salt* embutido e custo computacional configurável, o que o torna resistente a ataques de força bruta e *rainbow tables* — ao contrário de hashes rápidos como SHA-256 puro, inadequados para senhas. No login, a comparação é feita com `BCrypt.Verify`, em tempo seguro.

#### Autorização por Perfil (RBAC)

O controle de acesso usa o mecanismo declarativo de *roles* do ASP.NET Core, alimentado pela claim `role` do token. Rotas reais da API neste momento:

| Nível de acesso | Implementação | Rotas |
| :--- | :--- | :--- |
| Público | Sem atributo / `[AllowAnonymous]` | `POST /usuarios`, `POST /auth/login`, `GET /hospedagens`, `GET /hospedagens/{id}`, `GET /hospedagens/{id}/disponibilidade` |
| Perfil específico | `[Authorize(Roles = "PROPRIETARIO")]` na classe `GestaoHospedagensController` | `POST /gestao-hospedagens`, `GET /gestao-hospedagens/{id}`, `GET /gestao-hospedagens/minhas-propriedades`, `PUT/DELETE /gestao-hospedagens/{id}`, `POST /gestao-hospedagens/{id}/bloqueios` |
| Autenticado (qualquer perfil) | `[Authorize]` sem perfil na classe `ReservasController` | `POST /reservas`, `GET /reservas` (a listagem é filtrada pelo `sub` do token) |
| Dono do recurso | Verificação na camada de serviço comparando o `sub` do token com o `proprietarioId` do registro | `GET /gestao-hospedagens/{id}`, `PUT/DELETE /gestao-hospedagens/{id}`, `POST /gestao-hospedagens/{id}/bloqueios` |
| Envolvido na reserva | Verificação na camada de serviço: o `sub` do token precisa ser o `hospedeId` da reserva **ou** o `proprietarioId` da hospedagem reservada; caso contrário `403 ACESSO_NEGADO` | `GET/DELETE /reservas/{id}` |

Reservas não exigem perfil específico porque a Etapa 1 define a criação como "Autenticado" e o cancelamento como permitido ao hóspede e ao proprietário envolvidos. Um proprietário pode reservar hospedagens de terceiros, mas não a própria (`400 REGRA_DE_NEGOCIO`), o que evita reservas fictícias para bloquear a agenda — para isso existe o bloqueio de datas. Alternativa descartada: `[Authorize(Roles = "HOSPEDE")]` na criação, que impediria um proprietário de também viajar pela plataforma com a mesma conta.

A distinção entre os dois últimos níveis é importante: o atributo de *role* barra um hóspede de criar ou gerenciar hospedagens (`403 ACESSO_NEGADO`), mas não impede um proprietário de consultar ou editar o anúncio *de outro* proprietário — essa checagem de posse é feita explicitamente no código do serviço, também retornando `403 Forbidden`. O controller de gestão restringe integralmente suas rotas ao perfil `PROPRIETARIO`, e as operações de consulta, alteração, exclusão e bloqueio de agenda validam a posse do recurso.

**Leitura das claims do token.** O token é emitido com as claims `sub` e `role`. O middleware `JwtBearer` do ASP.NET Core remapeia, por padrão, as claims recebidas para os tipos de `ClaimTypes` (`sub` → `ClaimTypes.NameIdentifier`, `role` → `ClaimTypes.Role`). A configuração anterior declarava `RoleClaimType = "role"`, que não corresponde ao nome da claim após o remapeamento: verificado em execução, com essa configuração **todo** token recebia `403`, inclusive o de proprietário. A equipe corrigiu para `RoleClaimType = ClaimTypes.Role` e manteve o remapeamento padrão, do qual depende a leitura do usuário logado por `ClaimTypes.NameIdentifier`. Alternativa descartada: desligar o remapeamento (`MapInboundClaims = false`), que exigiria alterar também a leitura do `sub` nos controllers. Verificação em execução após a correção: proprietário → `201` no cadastro e no bloqueio; hóspede → `403 ACESSO_NEGADO`; sem token → `401 NAO_AUTENTICADO`.

#### Convenções de Erro de Segurança

- `401 Unauthorized` (`NAO_AUTENTICADO` / `CREDENCIAIS_INVALIDAS`): token ausente, expirado, com assinatura inválida, ou credenciais de login incorretas.
- `403 Forbidden` (`ACESSO_NEGADO`): usuário autenticado, porém sem o perfil exigido ou sem posse do recurso.
- O login retorna a mesma mensagem genérica para e-mail inexistente e senha incorreta, evitando enumeração de usuários.

#### Limitações Conhecidas e Melhoria Contínua

- **Sem refresh token nesta etapa**: expirado o JWT, o usuário refaz o login. A emissão de *refresh tokens* com revogação em banco está registrada como evolução futura (aderente à melhoria contínua da rubrica H36c).
- **Sem verificação de e-mail e sem política de bloqueio por tentativas**: registradas como melhorias futuras; a superfície de risco é aceitável no escopo acadêmico do projeto.

---

# 4. Estratégia e Relatório de Testes Automatizados

**Estratégia.** A equipe testa as regras de negócio críticas no nível de *service*, que é onde elas vivem: conflito de período, posse de hospedagem e de reserva, cálculo do valor total e validações de capacidade, datas e status. Cada teste monta o service com os repositórios reais sobre um `AppDbContext` real, ligado a um banco **SQLite em memória** criado do zero para aquele teste (o schema vem do mesmo mapeamento da API, via `EnsureCreated`). Assim, as consultas LINQ de conflito e o mapeamento das entidades são executados de verdade num banco relacional, com chaves estrangeiras, e a suíte roda em poucos segundos sem depender de Docker ou de um SQL Server. Os dados de cada cenário (usuários, hospedagens e reservas com qualquer status, inclusive `CONCLUIDA`) são semeados direto no banco do teste.

Alternativas descartadas: o provedor `InMemory` do EF Core, que não é relacional e ignora *constraints* e chaves estrangeiras; e SQL Server em contêiner (Testcontainers), mais fiel, porém dependente de Docker na máquina de quem testa e mais lento. Testes HTTP de ponta a ponta (`WebApplicationFactory`) também ficaram de fora nesta versão: as regras avaliadas estão nos services, e o contrato HTTP segue verificado pelo Swagger.

**Limitação: bloqueio de linha.** O `UPDLOCK` que serializa reservas concorrentes (ver [Seção 2.2](#22-integracao-e-infraestrutura-distribuida)) é SQL específico do SQL Server e não existe no SQLite. Para os testes, a leitura da hospedagem com bloqueio ficou isolada num único método do repositório de Reservas (`ObterHospedagemComBloqueioDeLinhaAsync`), e o bloqueio da gestão de hospedagens em `BloquearLinhaAsync`; ambos passaram a ser `virtual`, e o projeto de testes os substitui por uma leitura simples e por nenhuma operação, respectivamente. Transação, consultas de conflito e gravação continuam sendo as do repositório real, então a regra de conflito testada é a mesma que roda em produção. A garantia sob concorrência real não é coberta pela suíte: ela foi demonstrada manualmente contra o SQL Server (Seção 2.2, "Verificação e limitações").

1. **Ferramenta de asserção**: `xUnit` (.NET 8), com `Microsoft.EntityFrameworkCore.Sqlite` para o banco em memória. Projeto `ReservaHospedagens.Tests` em [src/backend/ReservaHospedagens.Tests/](../src/backend/ReservaHospedagens.Tests/), incluído na solução.
2. **Comando de teste**, a partir de `src/backend` (requer o .NET 8; alternativa por contêiner em [src/backend/README.md](../src/backend/README.md#testes)):

   ```bash
   dotnet test
   ```

3. **Cobertura**: a equipe não adotou meta percentual nem ferramenta de cobertura nesta versão; a cobertura é medida pelos cenários de regra de negócio listados abaixo. Para conferir que o teste de conflito realmente avalia a regra semiaberta, a comparação do repositório foi trocada temporariamente de `<`/`>` para `<=`/`>=`: os dois testes de período adjacente falharam, e voltaram a passar com a regra correta.

### Quadro de Cobertura de Testes

| Módulo do Sistema | Tipo de Teste | Cenários Avaliados | Status da Suíte |
| :--- | :--- | :--- | :---: |
| **Reservas** (`ReservaServiceTests`) | Integração de service com banco SQLite em memória | Período sobreposto a reserva `CONFIRMADA` e período que a contém → `409 RESERVA_CONFLITO`; check-in no dia do check-out existente e check-out no dia do check-in existente → aceitos; período de reserva `CANCELADA` → aceito; terceiro lê ou cancela reserva alheia → `403 ACESSO_NEGADO` (status preservado); valor total = noites × diária (3 × 250,00 = 750,00, também no banco); hóspedes acima da capacidade, check-out não posterior ao check-in e check-in no passado → `400 REGRA_DE_NEGOCIO`; cancelar reserva `CONCLUIDA` → `409 RESERVA_CONCLUIDA` | ✔️ Passou (13 de 13) |
| **GestaoHospedagens** (`GestaoHospedagensServiceTests`) | Integração de service com banco SQLite em memória | Cadastro com fotos e status `PUBLICADO`; busca por id pelo dono e bloqueio a terceiro (`403`); listagem isolada por proprietário; atualização de anúncio e bloqueio a terceiro (`403`); exclusão lógica (*soft delete*) e bloqueio a terceiro (`403`); criação de bloqueio manual de agenda, validação de término <= início (`400`) e bloqueio a terceiro (`403`) | ✔️ Passou (12 de 12) |
| **Hospedagens - Busca** (`HospedagemBuscaServiceTests`) | Integração de service com banco SQLite em memória | Retorno apenas de hospedagens publicadas; validação dos filtros (cidade, faixa de preço, capacidade mínima); exclusão de hospedagem com bloqueio no período pesquisado; exclusão de hospedagem com reserva `CONFIRMADA`; aceitação de períodos adjacentes ao check-out; validação de datas inválidas (rejeição de check-out anterior ao check-in com `400 REGRA_DE_NEGOCIO`| ✔️ Passou (8 de 8) |
| **Hospedagens - Disponibilidade** (`HospedagemDisponibilidadeServiceTests`) | Integração de service com banco SQLite em memória | Retorno de bloqueio como período indisponível como `BLOQUEIO`; retorno de reserva `CONFIRMADA` como período indisponível; ignorar reserva `CANCELADA`; retorno `null` para hospedagem inexistente ou não publicada | ✔️ Passou (4 de 4) |

Última execução: 64 testes, 64 aprovados, 0 falhas.

---

# 5. Instruções de Implantação e DevOps


Esta seção descreve como o backend é empacotado de forma portável (implementado, [Seção 5.1](#51-conteinerizacao-de-servicos)), como build e testes são validados automaticamente a cada alteração (implementado, [Seção 5.2]
(#52-proposta-de-infraestrutura-de-deploy-e-ambiente-em-producao)) e como seria a implantação em nuvem (proposta, sem recursos provisionados). A disciplina não cobra deploy prático em nuvem; o modo oficial de executar o sistema continua sendo o Docker Compose.

## 5.1. Conteinerização de Serviços

- **Caminho do Dockerfile do Backend**: [src/backend/Dockerfile](../src/backend/Dockerfile)
- **Caminho do Docker Compose**: [docker-compose.yml](../docker-compose.yml) (raiz do repositório)

O `docker-compose.yml` sobe dois contêineres na mesma rede: `db` (SQL Server 2022) e `api` (imagem construída pelo Dockerfile multi-stage do backend). A API só inicia após o *healthcheck* do banco passar (`depends_on: condition: service_healthy`), e recebe a connection string e o segredo JWT por variáveis de ambiente — nenhum segredo fica na imagem. Um volume nomeado (`mssql-data`) persiste os dados entre execuções. Comando único para executar e testar localmente: `docker compose up -d --build`.

**Schema do banco**: ao subir, o contêiner `api` aplica as migrations do EF Core pendentes (`Database.Migrate()`, ver [Seção 2.1](#21-schema-e-diagrama-entidade-relacionamento)); não há script de banco a executar à mão. Se o banco ainda não estiver pronto, a API sobe mesmo assim e o `/health` responde `Unhealthy` até a conexão ser restabelecida. Para recriar o banco do zero — por exemplo, um volume criado pela versão anterior, que usava `EnsureCreated` e não tem o histórico de migrations — apague o volume uma vez e suba de novo:

```bash
docker compose down -v
docker compose up -d --build
```

---

## 5.2. Proposta de Infraestrutura de Deploy e Ambiente em Produção

### Modelo de CI (implementado)

O repositório tem um workflow do GitHub Actions em [.github/workflows/backend-ci.yml](../.github/workflows/backend-ci.yml) que valida o backend a cada `push` e a cada `pull_request` que alterem `src/backend/**` ou o próprio workflow. O job roda em `ubuntu-latest`, a partir de `src/backend`:

1. `actions/checkout` baixa o código;
2. `actions/setup-dotnet` instala o SDK `8.0.x`, a mesma versão alvo da API e dos testes;
3. `dotnet restore` restaura as dependências da solução;
4. `dotnet build --no-restore -c Release` compila API e testes em Release;
5. `dotnet test --no-build -c Release` executa a suíte xUnit ([Seção 4](#4-estrategia-e-relatorio-de-testes-automatizados)) sobre os binários do passo anterior.

Qualquer erro de compilação ou teste com falha encerra o passo com código diferente de zero e o run fica vermelho, o que aparece no commit e no pull request. Como os testes usam SQLite em memória, o CI não precisa de SQL Server, Docker nem segredo algum: o workflow só tem permissão de leitura do repositório e não recebe variáveis secretas. O resultado de cada execução fica na aba **Actions** do repositório.

**Decisão: CI apenas com build e testes, sem job de deploy.** Motivo: a disciplina avalia a proposta de implantação, não um deploy prático, e um job de publicação exigiria recursos na nuvem e credenciais no repositório sem ganho para a avaliação. O build e o teste usam a mesma configuração (`-c Release`) para que o `--no-build` encontre os binários compilados. Alternativas descartadas: pipeline completo de CD (publicação automática no App Service), que fica como evolução futura; e rodar os testes contra SQL Server em contêiner de serviço no Actions, mais lento e desnecessário para as regras testadas no nível de service.

### Arquitetura física proposta (não provisionada)

A equipe propõe implantar a API na **Microsoft Azure**, usando a assinatura acadêmica Azure for Students (plano Student). Nenhum recurso foi provisionado; a proposta descreve como o sistema desta versão seria publicado sem mudanças de código:

| Componente | Recurso proposto | Função |
| :--- | :--- | :--- |
| API | **Azure App Service** (Linux, pilha .NET 8), uma instância | Executa a Web API publicada (`dotnet publish -c Release`) e responde em `https://<app>.azurewebsites.net/api/v1` |
| Banco | **Azure SQL Database** | Mesmo SQL Server usado localmente; nenhuma consulta muda, inclusive o `UPDLOCK` da [Seção 2.2](#22-integracao-e-infraestrutura-distribuida) |
| Configuração secreta | **App Settings** do App Service | `ConnectionStrings__Default` e `Jwt__Secret`, com valores cadastrados só no portal |

- **Segredos**: a API já lê a connection string e o segredo JWT por variáveis de ambiente (o mesmo mecanismo do Docker Compose); no App Service, as App Settings viram essas variáveis. Nenhum valor fica no repositório, na imagem ou neste documento, e o `appsettings.Development.json` não é usado em produção.
- **Schema**: as migrations pendentes são aplicadas na inicialização da API (`Database.Migrate()`, [Seção 2.1](#21-schema-e-diagrama-entidade-relacionamento)); não há script a executar à mão no Azure SQL. O firewall do Azure SQL seria configurado para aceitar apenas conexões de serviços do Azure.
- **HTTPS**: terminado pelo App Service, com o certificado do domínio `azurewebsites.net` e a opção *HTTPS Only* ligada; a API continua escutando HTTP dentro da plataforma, como no contêiner local. Isso atende ao requisito de JWT sobre HTTPS da [Seção 3.3](#33-segurança-e-autorização).
- **Saúde**: o *Health check* do App Service aponta para `/health`, que já verifica a conexão com o banco.
- **Escala**: vertical, trocando o plano do App Service; horizontal, aumentando o número de instâncias do mesmo plano. A escala horizontal é possível porque a autenticação é *stateless* (qualquer instância valida o JWT) e a concorrência de reservas é resolvida no banco, não na memória da API; o limite passa a ser o pool de conexões somado das instâncias frente ao limite do Azure SQL.

**Decisão: uma instância de App Service para a API única, apontando para um Azure SQL Database.** Motivo: a solução é uma API modular com um único banco ([Seção 1](#1-escopo-e-objetivos-do-backend)); uma instância cabe na assinatura acadêmica e mantém a consistência transacional da criação de reservas sem coordenação entre serviços. Alternativa descartada: um App Service por módulo — os módulos compartilham banco e transação, e separá-los hoje multiplicaria o custo e exigiria consistência entre serviços. Os módulos poderiam virar App Services próprios no futuro, com banco próprio e comunicação REST, se a carga ou a equipe justificarem; hoje não compensa. Também foram descartadas as alternativas de contêiner (Azure Container Apps com a imagem do Dockerfile), que acrescentariam um registro de imagens sem ganho para uma única API.

**Limitações da assinatura acadêmica.** O crédito do Azure for Students é limitado e expira; os planos gratuitos ou básicos do App Service têm pouca CPU e memória, sem escala automática nem *slots* de implantação; o Azure SQL em camada básica ou *serverless* pode pausar por inatividade, o que torna lenta a primeira requisição após a pausa. Por isso a proposta assume demonstração acadêmica, sem SLA, e o ambiente de avaliação continua sendo o Docker Compose da [Seção 5.1](#51-conteinerizacao-de-servicos).

---

# 6. Referências Acadêmicas e de Engenharia

[Registre as referências que deram suporte técnico para a modelagem lógica, banco de dados ou metodologias de automação do backend das APIs.]

1. **DATE, C. J**. *Introdução a Sistemas de Bancos de Dados*. Rio de Janeiro: Elsevier, 2004.
2. **RICHARDSON, Leonard; RUBY, Sam**. *RESTful Web Services*. O'Reilly Media, 2007.
3. **MICROSOFT. *ASP.NET Core Documentation*: Dependency injection in ASP.NET Core**. Microsoft Learn, 2024. Disponível em: <https://learn.microsoft.com/aspnet/core/fundamentals/dependency-injection>.
4. *MICROSOFT. *Entity Framework Core: Modeling entity types and relationships**. Microsoft Learn, 2024. Disponível em: <https://learn.microsoft.com/ef/core/modeling/>.
5. *MARTIN, Robert C. *Clean Architecture: A Craftsman's Guide to Software Structure and Design**. Boston: Prentice Hall, 2017.
[Adicione referências de documentação oficial, SGBDs ou bibliotecas utilizadas].
