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
| **H36b** | `T2.1` | `ATV2.1` | Configuração do Boilerplate da API, Roteamento e Inicialização | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Instalação/README](../src/backend/README.md), [Seção 1](#1-escopo-e-objetivos-do-backend) | [x] |
| **H36b** | `T2.2` | `ATV2.1` | Modelagem e Persistência de Dados (Conexão DB, ORM, Schemas) | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `📝 Em Progresso` | [Seção 2.1](#21-schema-e-diagrama-entidade-relacionamento) | [ ] |
| **H36b** | `T2.3` | `ATV2.1` | Implementação de Endpoints CRUD e Lógica de Negócios Principal | Luanna Gyovana Rodrigues da Silva | `luannagyo` | `📝 Em Progresso` | [Seção 3.0](#3-especificação-avançada-de-endpoints) | [ ] |
| **H36b** | `T2.4` | `ATV2.1` | Mecanismo de Segurança da API (Autenticação/Autorização JWT) | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 3.3](#33-segurança-e-autorização) | [x] |
| **H35b** | `T2.5` | `ATV2.1` | Gateway, Integração de Serviços Web e Clientes HTTP Externos | [Nome do Aluno 5] | `username5` | `⌛ Não Iniciado` | [Seção 2.2](#22-integracao-e-infraestrutura-distribuida) | [ ] |
| **H36c** | `T2.6` | `ATV2.2` | Desenvolvimento de Testes Automatizados (Unitários/Integração) | [Nome do Aluno 6] | `username6` | `⌛ Não Iniciado` | [Seção 4.0](#4-estrategia-e-relatorio-de-testes-automatizados) | [ ] |
| **H35c** | `T2.7` | `ATV2.1` | Construção de Dockerfile e Configuração de docker-compose | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 5.1](#51-conteinerizacao-de-servicos) | [x] |
| **H36c** | `T2.8` | `ATV2.2` | Proposta de Implantação e Pipeline de CI/CD Backend | Maria Eduarda Borges | `mariaesborges` | `📝 Em Progresso` | [Seção 5.2](#52-proposta-de-infraestrutura-de-deploy-e-ambiente-em-producao) | [ ] |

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
| `Usuarios` | Cadastro de usuários, login e emissão do JWT | `/api/v1/usuarios`, `/api/v1/auth/login` |
| `Hospedagens` | Busca pública, detalhe público e consulta de disponibilidade | `/api/v1/hospedagens`, `/api/v1/hospedagens/{id}`, `/api/v1/hospedagens/{id}/disponibilidade` |
| `GestaoHospedagens` | Cadastro, edição, exclusão lógica e bloqueio de datas pelo proprietário | `/api/v1/gestao-hospedagens` |
| `Reservas`, `Avaliacoes` | Apenas o modelo de dados; ainda sem endpoints | — |

**Stack**: ASP.NET Core 8 (C#), Entity Framework Core 8 com SQL Server, autenticação JWT assinada com HS256, hash de senha com BCrypt, documentação interativa com Swagger/OpenAPI e execução em contêiner (Docker Compose).

**Volumetria e capacidade**: o sistema é dimensionado para escala acadêmica (dezenas de usuários e hospedagens, uso concorrente baixo em demonstrações). Não há SLA nem medição de latência ou vazão nesta etapa; as metas de desempenho da Etapa 1 permanecem como referência de evolução, não como resultado medido.

---

# 2. Modelagem da Aplicação e Arquitetura de Dados

*(Esta seção atende diretamente à rubrica **H35b**)*

## 2.1. Schema e Diagrama Entidade-Relacionamento

### Detalhamento lógico de banco de dados

#### Tabela `usuarios`

A entidade centraliza os dados cadastrais e as credenciais de autenticação de todos os atores do sistema.

* **Identificação e Contato:** Cada registro possui chave primária inteira autoincremental (`id`), nome completo (`nome`, `VARCHAR(150)`, não nulo) e endereço eletrônico exclusivo para acesso (`email`, `VARCHAR(150)`, não nulo e único).
* **Controle de Acesso:** A credencial de autenticação é preservada de forma irreversível em `senha` (`VARCHAR(255)`, não nulo), empregando o algoritmo BCrypt com fator de custo 12. O papel operacional é categorizado por `perfil` (`VARCHAR(20)`, não nulo), restrito aos domínios `HOSPEDE` e `PROPRIETARIO`.
* **Auditoria:** O momento do cadastro é registrado em `criado_em` (`DATETIME2`, não nulo, UTC).

#### Tabela `hospedagens`

Representa as acomodações ofertadas pelos proprietários na plataforma.

* **Identificação e Propriedade:** Identificador único (`id`, PK autoincremental) e vínculo relacional com o proprietário responsável via chave estrangeira `proprietario_id` (referência a `usuarios.id`, não nula).
* **Detalhes da Acomodação:** Título descritivo público (`titulo`, `VARCHAR(150)`, não nulo) e descrição textual abrangente de regras e comodidades (`descricao`, `NVARCHAR(MAX)`, não nulo).
* **Localização Geográfica:** Composta por `cidade` (`VARCHAR(100)`, não nulo), unidade federativa (`estado`, `VARCHAR(2)`, opcional) e logradouro detalhado (`endereco`, `VARCHAR(255)`, não nulo).
* **Regras Comerciais e Operação:** Lotação máxima restrita por `capacidade` (`INT`, não nulo, $> 0$) e precificação nominal em `preco_por_noite` (`Decimal)`, não nulo, $> 0.00$). O ciclo de vida do anúncio é controlado por `status` (`VARCHAR(20)`, padrão `PUBLICADO`, admitindo `PAUSADO` e `EXCLUIDO`).
* **Auditoria:** Rastreabilidade mantida pelos campos `criado_em` (`DATETIME2`, não nulo) e `atualizado_em` (`DATETIME2`, opcional).

#### Tabela `hospedagem_fotos`

Responsável pela galeria de imagens associada a cada propriedade.

* **Estrutura:** Identificador próprio (`id`, PK autoincremental) e dependência com o anúncio em `hospedagem_id` (FK para `hospedagens.id`, não nula, com exclusão em cascata).
* **Armazenamento e Ordenação:** A URI pública do arquivo reside em `url` (`VARCHAR(500)`, não nula), enquanto `ordem` (`INT`, padrão 0) define a sequência na galeria, sendo o valor `1` reservado para a imagem de capa.

#### Tabela `disponibilidades_bloqueios`

Permite a interdição manual do calendário de uma acomodação para manutenção ou uso próprio.

* **Estrutura e Vínculo:** Identificada por `id` (PK autoincremental), vinculada à acomodação por `hospedagem_id` (FK para `hospedagens.id`, não nula, com exclusão em cascata).
* **Período e Motivação:** O intervalo bloqueado é delimitado por `data_inicio` e `data_fim` (ambos `DATE`, não nulos), com justificativa opcional descrita em `motivo` (`VARCHAR(100)`).

#### Tabela `reservas`

Formaliza as transações de locação entre hóspedes e acomodações.

* **Relações e Identificação:** Identificador transacional (`id`, PK autoincremental), chave estrangeira da acomodação (`hospedagem_id`, não nula) e chave estrangeira do contratante (`hospede_id`, referência a `usuarios.id`, não nula).
* **Estadia e Lotação:** Intervalo da locação marcado por `check_in` e `check_out` (ambos `DATE`, não nulos), complementado pelo número de ocupantes em `quantidade_hospedes` (`INT`, não nulo).
* **Financeiro e Status:** Consolidação financeira calculada em `valor_total` (`DECIMAL(10,2)`, não nulo) e ciclo de vida da transação em `status` (`VARCHAR(20)`, padrão `CONFIRMADA`, admitindo `CANCELADA` e `CONCLUIDA`).
* **Auditoria:** Data e hora de criação registradas em `criado_em` (`DATETIME2`, não nulo).

#### Tabela `avaliacoes`

Registra a avaliação de satisfação do hóspede após a estadia.

* **Restrições de Unicidade:** Identificador exclusivo (`id`, PK autoincremental) e vínculo unívoco com a estadia através de `reserva_id` (FK para `reservas.id`, não nula e única, garantindo regra de negócio 1:1).
* **Vínculos e Métricas:** Relações diretas com `hospedagem_id` e `hospede_id` (não nulas), nota quantitativa em `nota` (`INT`, não nulo, escala de 1 a 5) e parecer dissertativo opcional em `comentario` (`NVARCHAR(MAX)`).
* **Auditoria:** Momento do envio gravado em `criado_em` (`DATETIME2`, não nulo).

#### Tabela `notificacoes`

Mensageria interna para eventos assíncronos e avisos do sistema aos usuários.

* **Estrutura e Endereçamento:** Identificador único (`id`, PK autoincremental) e destinatário em `usuario_id` (FK para `usuarios.id`, não nula).
* **Contexto e Conteúdo:** Referência contextual opcional ao evento disparador em `reserva_id` (FK para `reservas.id`, opcional). O assunto sucinto reside em `titulo` (`VARCHAR(100)`, não nulo) e o corpo textual em `mensagem` (`VARCHAR(500)`, não nulo).
* **Status e Auditoria:** Flag booleana de visualização em `lida` (`BIT`, padrão 0 para não lida) e carimbo de data/hora em `criado_em` (`DATETIME2`, não nulo).

CREATE TABLE usuarios (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL CONSTRAINT UQ_Usuarios_Email UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    perfil VARCHAR(20) NOT NULL,
    criado_em DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT CHK_Usuarios_Perfil CHECK (perfil IN ('HOSPEDE', 'PROPRIETARIO'))
);
#### Script DDL Schema (T-SQL)

```sql
    CREATE TABLE hospedagens (
    id INT IDENTITY(1,1) PRIMARY KEY,
    proprietario_id INT NOT NULL,
    titulo VARCHAR(150) NOT NULL,
    descricao NVARCHAR(MAX) NOT NULL,
    cidade VARCHAR(100) NOT NULL,
    estado VARCHAR(2) NULL,
    endereco VARCHAR(255) NOT NULL,
    capacidade INT NOT NULL,
    preco_por_noite DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PUBLICADO',
    criado_em DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    atualizado_em DATETIME2 NULL,
    CONSTRAINT FK_Hospedagens_Usuarios FOREIGN KEY (proprietario_id) REFERENCES usuarios(id),
    CONSTRAINT CHK_Hospedagens_Status CHECK (status IN ('PUBLICADO', 'PAUSADO', 'EXCLUIDO')),
    CONSTRAINT CHK_Hospedagens_Capacidade CHECK (capacidade > 0),
    CONSTRAINT CHK_Hospedagens_Preco CHECK (preco_por_noite > 0.00)
);

CREATE INDEX IX_Hospedagens_ProprietarioId ON hospedagens(proprietario_id);
CREATE INDEX IX_Hospedagens_Cidade_Status ON hospedagens(cidade, status);

CREATE TABLE hospedagem_fotos (
    id INT IDENTITY(1,1) PRIMARY KEY,
    hospedagem_id INT NOT NULL,
    url VARCHAR(500) NOT NULL,
    ordem INT NOT NULL DEFAULT 0,
    CONSTRAINT FK_Fotos_Hospedagens FOREIGN KEY (hospedagem_id) REFERENCES hospedagens(id) ON DELETE CASCADE
);

CREATE TABLE disponibilidades_bloqueios (
    id INT IDENTITY(1,1) PRIMARY KEY,
    hospedagem_id INT NOT NULL,
    data_inicio DATE NOT NULL,
    data_fim DATE NOT NULL,
    motivo VARCHAR(100) NULL,
    CONSTRAINT FK_Bloqueios_Hospedagens FOREIGN KEY (hospedagem_id) REFERENCES hospedagens(id) ON DELETE CASCADE,
    CONSTRAINT CHK_Bloqueio_Datas CHECK (data_fim >= data_inicio)
);

CREATE TABLE reservas (
    id INT IDENTITY(1,1) PRIMARY KEY,
    hospedagem_id INT NOT NULL,
    hospede_id INT NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    quantidade_hospedes INT NOT NULL,
    valor_total DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'CONFIRMADA',
    criado_em DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT FK_Reservas_Hospedagens FOREIGN KEY (hospedagem_id) REFERENCES hospedagens(id),
    CONSTRAINT FK_Reservas_Usuarios FOREIGN KEY (hospede_id) REFERENCES usuarios(id),
    CONSTRAINT CHK_Reservas_Datas CHECK (check_out > check_in),
    CONSTRAINT CHK_Reservas_Status CHECK (status IN ('CONFIRMADA', 'CANCELADA', 'CONCLUIDA')),
    CONSTRAINT CHK_Reservas_Hospedes CHECK (quantidade_hospedes > 0),
    CONSTRAINT CHK_Reservas_Valor CHECK (valor_total >= 0.00)
);

CREATE INDEX IX_Reservas_Hospedagem_Datas ON reservas(hospedagem_id, check_in, check_out, status);
CREATE INDEX IX_Reservas_HospedeId ON reservas(hospede_id);

CREATE TABLE avaliacoes (
    id INT IDENTITY(1,1) PRIMARY KEY,
    reserva_id INT NOT NULL CONSTRAINT UQ_Avaliacoes_Reserva UNIQUE,
    hospedagem_id INT NOT NULL,
    hospede_id INT NOT NULL,
    nota INT NOT NULL,
    comentario NVARCHAR(MAX) NULL,
    criado_em DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT FK_Avaliacoes_Reservas FOREIGN KEY (reserva_id) REFERENCES reservas(id),
    CONSTRAINT FK_Avaliacoes_Hospedagens FOREIGN KEY (hospedagem_id) REFERENCES hospedagens(id),
    CONSTRAINT FK_Avaliacoes_Usuarios FOREIGN KEY (hospede_id) REFERENCES usuarios(id),
    CONSTRAINT CHK_Avaliacoes_Nota CHECK (nota BETWEEN 1 AND 5)
);

CREATE TABLE notificacoes (
    id INT IDENTITY(1,1) PRIMARY KEY,
    usuario_id INT NOT NULL,
    reserva_id INT NULL,
    titulo VARCHAR(100) NOT NULL,
    mensagem VARCHAR(500) NOT NULL,
    lida BIT NOT NULL DEFAULT 0,
    criado_em DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT FK_Notificacoes_Usuarios FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    CONSTRAINT FK_Notificacoes_Reservas FOREIGN KEY (reserva_id) REFERENCES reservas(id) ON DELETE SET NULL
);

CREATE INDEX IX_Notificacoes_Usuario_Lida ON notificacoes(usuario_id, lida);
```

```mermaid
erDiagram
    USUARIOS ||--o{ HOSPEDAGENS : "anuncia (1:N)"
    USUARIOS ||--o{ RESERVAS : "solicita (1:N)"
    USUARIOS ||--o{ AVALIACOES : "escreve (1:N)"
    USUARIOS ||--o{ NOTIFICACOES : "recebe (1:N)"

    HOSPEDAGENS ||--o{ HOSPEDAGEM_FOTOS : "possui (1:N)"
    HOSPEDAGENS ||--o{ DISPONIBILIDADES_BLOQUEIOS : "bloqueia (1:N)"
    HOSPEDAGENS ||--o{ RESERVAS : "recebe (1:N)"
    HOSPEDAGENS ||--o{ AVALIACOES : "acumula (1:N)"

    RESERVAS ||--o| AVALIACOES : "origina (1:1)"
    RESERVAS ||--o{ NOTIFICACOES : "dispara (1:N)"

    USUARIOS {
        int id PK
        string nome
        string email
        string senha
        string perfil
        datetime criado_em
    }

    HOSPEDAGENS {
        int id PK
        int proprietario_id FK
        string titulo
        string cidade
        string estado
        string endereco
        int capacidade
        decimal preco_por_noite
        string status
        datetime criado_em
        datetime atualizado_em
    }

    HOSPEDAGEM_FOTOS {
        int id PK
        int hospedagem_id FK
        string url
        int ordem
    }

    DISPONIBILIDADES_BLOQUEIOS {
        int id PK
        int hospedagem_id FK
        date data_inicio
        date data_fim
        string motivo
    }

    RESERVAS {
        int id PK
        int hospedagem_id FK
        int hospede_id FK
        date check_in
        date check_out
        int quantidade_hospedes
        decimal valor_total
        string status
        datetime criado_em
    }

    AVALIACOES {
        int id PK
        int reserva_id FK
        int hospedagem_id FK
        int hospede_id FK
        int nota
        string comentario
        datetime criado_em
    }

    NOTIFICACOES {
        int id PK
        int usuario_id FK
        int reserva_id FK
        string titulo
        string mensagem
        bit lida
        datetime criado_em
    }
```

## 2.2. Integração e Infraestrutura Distribuída

[Descreva como a sua arquitetura backend gerencia concorrência e escalabilidade física. Por exemplo: pool de conexões com banco de dados, divisão em microsserviços, tratamento de chamadas síncronas/assíncronas ou persistências distribuídas (como cache Redis, clusterização, mensageria via RabbitMQ).]

O projeto seguirá uma arquitetura baseada em serviços, organizada nas camadas de interface, aplicação, serviços e dados, conforme o diagrama.As interfaces Web e Mobile acessarão uma API central em ASP.NET Core com C# por HTTPS. A API encaminhará as solicitações aos serviços de Autenticação e Usuários, Hospedagens, Busca e Disponibilidade, Reservas, Avaliações e Notificações. Todos utilizarão o mesmo banco SQL Server.

Os serviços trabalharão em conjunto para realizar as operações. Por exemplo, Reservas consultará os dados da hospedagem e sua disponibilidade; Avaliações verificará se a reserva foi concluída; e Notificações informará os usuários sobre mudanças no status das reservas. O acesso às operações protegidas será feito com JWT.

Para atender vários acessos ao banco, será utilizado o pool de conexões, que reaproveita conexões disponíveis e reduz o custo de abrir novas conexões a cada consulta. Seu limite deverá considerar a capacidade do banco e o total de instâncias do backend em execução.

O principal cuidado com a concorrência será evitar reservas duplicadas. O Serviço de Reservas verificará a disponibilidade e salvará a reserva na mesma transação, mantendo um bloqueio no registro da hospedagem até a operação terminar. Cancelamentos e bloqueios de datas também deverão seguir essa regra. Assim, se duas pessoas tentarem reservar períodos que se sobrepõem, apenas uma solicitação poderá ser confirmada, e a outra receberá 409 Conflict. A disponibilidade será conferida novamente ao reservar, pois ela pode mudar depois da busca.

---

# 3. Especificação Avançada de Endpoints

*(Esta seção atende diretamente à rubrica **H36b**)*

Abaixo devem estar listados os contratos reais que foram ou serão implementados no diretório [src/backend/](src/backend/). Cada endpoint deve ser detalhado descrevendo métodos HTTP, URLs, payloads aceitos e possíveis status codes.

### 3.1. Relação Geral de Endpoints

| Método / Verbo | Caminho da Rota (URI) | Descrição do Recurso / Ação | Reclama Autenticação? | Responsável Técnico |
| :---: | :--- | :--- | :---: | :---: |
| `POST` | `/api/v1/usuarios` | Cadastro de usuário (hóspede ou proprietário) | Não | Gabriel Eger |
| `POST` | `/api/v1/auth/login` | Autenticação e emissão de token JWT | Não | Gabriel Eger |
| `GET` | `/api/v1/hospedagens` | Busca e listagem geral de acomodações com filtros | Não | Luanna Gyovana |
| `GET` | `/api/v1/hospedagens/{id}` | Detalhes públicos de uma acomodação específica | Não | Luanna Gyovana |
| `GET` | `/api/v1/hospedagens/{id}/disponibilidade` | Períodos indisponíveis (bloqueios do proprietário) em uma janela de datas | Não | Luanna Gyovana |
| `POST` | `/api/v1/gestao-hospedagens` | Cadastro de nova acomodação com fotos e endereço completo | Sim (`PROPRIETARIO`) | Luanna Gyovana |
| `GET` | `/api/v1/gestao-hospedagens/{id}` | Detalhes completos da acomodação para o proprietário | Não (`AllowAnonymous`) | Luanna Gyovana |
| `GET` | `/api/v1/gestao-hospedagens/minhas-propriedades` | Listagem das acomodações pertencentes ao proprietário autenticado | Sim (`PROPRIETARIO`) | Luanna Gyovana |
| `PUT` | `/api/v1/gestao-hospedagens/{id}` | Atualização integral dos dados cadastrais do anúncio | Sim (`PROPRIETARIO` - Dono) | Luanna Gyovana |
| `DELETE` | `/api/v1/gestao-hospedagens/{id}` | Desativação lógica (*soft delete*) alterando status para `EXCLUIDO` | Sim (`PROPRIETARIO` - Dono) | Luanna Gyovana |
| `POST` | `/api/v1/gestao-hospedagens/{id}/bloqueios` | Bloqueio manual de datas na agenda da acomodação | Sim (`PROPRIETARIO` - Dono) | Luanna Gyovana |

As rotas marcadas `PROPRIETARIO` são protegidas por `[Authorize(Roles = "PROPRIETARIO")]` na classe `GestaoHospedagensController`; apenas `GET /api/v1/gestao-hospedagens/{id}` é liberada com `[AllowAnonymous]`. Um token de `HOSPEDE` recebe `403 ACESSO_NEGADO` e uma requisição sem token recebe `401 NAO_AUTENTICADO`.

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
- **Erros**: `400 Bad Request` (`DADOS_INVALIDOS`): parâmetro fora do intervalo aceito (preço negativo, capacidade menor que 1, página ou tamanho de página inválidos).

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
      { "dataInicio": "2026-12-20T00:00:00", "dataFim": "2026-12-27T00:00:00", "origem": "BLOQUEIO" }
    ]
  }
  ```
- **Estado atual**: os períodos indisponíveis vêm dos bloqueios cadastrados pelo proprietário. O módulo de reservas ainda não expõe endpoints, portanto nenhum período com origem de reserva é retornado.
- **Erros**:
  - `400 Bad Request` (`REGRA_DE_NEGOCIO`): janela de datas inválida.
  - `404 Not Found`: hospedagem inexistente ou não publicada.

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
   - `409 Conflict` (`HOSPEDAGEM_POSSUI_RESERVAS_ATIVAS`): caso existam reservas confirmadas em datas futuras.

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
**Validações**: checkIn e checkOut obrigatórios; checkOut não pode ser anterior ao checkIn.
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
  - `400 Bad Request`: data final anterior à inicial.
  - `401 Unauthorized` (`NAO_AUTENTICADO`): sem token válido.
  - `403 Forbidden` (`ACESSO_NEGADO`): usuário sem perfil `PROPRIETARIO` ou que não é o titular do imóvel.
  - `404 Not Found`: acomodação não localizada.

> **Limitação atual**: nos endpoints de gestão e de leitura pública de hospedagens, as respostas `400` de regra de negócio e `404` ainda retornam apenas `{ "mensagem": "..." }`, sem o envelope `{ erro, mensagem, detalhes }`. Erros de validação de campos (`DADOS_INVALIDOS`), de autenticação (`NAO_AUTENTICADO`) e de perfil (`ACESSO_NEGADO`) já seguem o envelope.

*(Os payloads de reservas serão adicionados quando o módulo de reservas expuser endpoints.)*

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
| Público | Sem atributo / `[AllowAnonymous]` | `POST /usuarios`, `POST /auth/login`, `GET /hospedagens`, `GET /hospedagens/{id}`, `GET /hospedagens/{id}/disponibilidade`, `GET /gestao-hospedagens/{id}` |
| Perfil específico | `[Authorize(Roles = "PROPRIETARIO")]` na classe `GestaoHospedagensController` | `POST /gestao-hospedagens`, `GET /gestao-hospedagens/minhas-propriedades`, `PUT/DELETE /gestao-hospedagens/{id}`, `POST /gestao-hospedagens/{id}/bloqueios` |
| Dono do recurso | Verificação na camada de serviço comparando o `sub` do token com o `proprietarioId` do registro | `PUT/DELETE /gestao-hospedagens/{id}`, `POST /gestao-hospedagens/{id}/bloqueios` |

A distinção entre os dois últimos níveis é importante: o atributo de *role* barra um hóspede de criar ou gerenciar hospedagens (`403 ACESSO_NEGADO`), mas não impede um proprietário de editar o anúncio *de outro* proprietário — essa checagem de posse é feita explicitamente no código do serviço, também retornando `403 Forbidden`. Antes, o controller de gestão exigia apenas autenticação (`[Authorize]` sem perfil), o que permitia a um hóspede cadastrar hospedagens; a restrição por perfil foi aplicada na classe, mantendo apenas o detalhe por id como público.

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

*(Esta seção atende diretamente à rubrica **H36c**)*

[Explique a estratégia adotada pela equipe para testar as rotas de backend. Detalhe como rodar os testes localmente no repositório. O processo de avaliação pedagógica identificará a implementação física destes testes no diretório de código para validar as metas da rubrica.]

1. **Ferramenta de Asserção Utilizada**: (Ex: `Jest` em Node, `pytest` em Python, `xUnit/NUnit` em .NET).
2. **Método de Execução do Comando de Teste**:
   *(Exemplo)*: `npm run test:cov` ou `dotnet test`.
3. **Cobertura Esperada/Alcançada**: (Porcentagem geral de caminhos de controle avaliados).

### Exemplo de Quadro de Cobertura de Testes:

| Módulo do Sistema | Tipo de Teste (Unitário/Integração) | Cenários Avaliados | Status da Suíte |
| :--- | :--- | :--- | :---: |
| **Módulo de Autenticação** | Unitário | Geração do JWT, senhas incorretas, usuários inexistentes | ✔️ Passou |
| **Serviço de Pedidos** | Integração (com DB mockado) | Criação de orders, validação de itens esgotados, cálculo de frete | ✔️ Passou |

---

# 5. Instruções de Implantação e DevOps

*(Esta seção atende diretamente à rubrica **H35c**)*

Abaixo detalhe como a aplicação backend é empacotada de forma portável e como seria o processo ideal de implantação/hospedagem em nuvem (proposta teórica). **Nota:** Não há cobrança de deploy prático em nuvem nesta disciplina; a avaliação consiste na demonstração teórica da arquitetura física proposta e nas automações de build/testes locais.

## 5.1. Conteinerização de Serviços

[Insira aqui a justificativa e os caminhos de arquivos das imagens Docker criadas. Demonstre como múltiplos contêineres se comunicam na mesma rede por meio de um arquivo `docker-compose.yml` que sobe a API de backend juntamente com quaisquer instâncias de banco de dados ou mensageria de forma auto-contida para execução e testes locais.]

- **Caminho do Dockerfile do Backend**: [src/backend/Dockerfile](../src/backend/Dockerfile)
- **Caminho do Docker Compose**: [docker-compose.yml](../docker-compose.yml) (raiz do repositório)

O `docker-compose.yml` sobe dois contêineres na mesma rede: `db` (SQL Server 2022) e `api` (imagem construída pelo Dockerfile multi-stage do backend). A API só inicia após o *healthcheck* do banco passar (`depends_on: condition: service_healthy`), e recebe a connection string e o segredo JWT por variáveis de ambiente — nenhum segredo fica na imagem. Um volume nomeado (`mssql-data`) persiste os dados entre execuções. Comando único para executar e testar localmente: `docker compose up -d --build`.

---

## 5.2. Proposta de Infraestrutura de Deploy e Ambiente em Produção

[Descreva de forma conceitual como seria estruturado o deploy contínuo (CI/CD) para o ambiente de produção. Por exemplo, indique como seria configurado o GitHub Actions para rodar testes locais e como seria a topologia de implantação na nuvem (ex: Render, AWS, Fly.io, Azure).]

- **Modelo de CI/CD Planejado**: [Indique que ações seriam realizadas a cada push/pull request para validar o código, como testes rodando automaticamente.]
- **Arquitetura Física Proposta**: [Apresente as premissas de arquitetura de hospedagem planejadas: onde a API responderia, como seriam geridos os bancos de dados em nuvem e variáveis de ambiente secretas.]

---

# 6. Referências Acadêmicas e de Engenharia

[Registre as referências que deram suporte técnico para a modelagem lógica, banco de dados ou metodologias de automação do backend das APIs.]

1. **DATE, C. J**. *Introdução a Sistemas de Bancos de Dados*. Rio de Janeiro: Elsevier, 2004.
2. **RICHARDSON, Leonard; RUBY, Sam**. *RESTful Web Services*. O'Reilly Media, 2007.
3. **MICROSOFT. *ASP.NET Core Documentation*: Dependency injection in ASP.NET Core**. Microsoft Learn, 2024. Disponível em: <https://learn.microsoft.com/aspnet/core/fundamentals/dependency-injection>.
4. *MICROSOFT. *Entity Framework Core: Modeling entity types and relationships**. Microsoft Learn, 2024. Disponível em: <https://learn.microsoft.com/ef/core/modeling/>.
5. *MARTIN, Robert C. *Clean Architecture: A Craftsman's Guide to Software Structure and Design**. Boston: Prentice Hall, 2017.
[Adicione referências de documentação oficial, SGBDs ou bibliotecas utilizadas].
