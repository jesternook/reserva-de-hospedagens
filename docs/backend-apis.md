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
| **H36b** | `T2.1` | `ATV2.1` | Configuração do Boilerplate da API, Roteamento e Inicialização | Gabriel Eger | `GabrielEger2` | `📝 Em Progresso` | [Instalação/README](../src/backend/README.md) | [ ] |
| **H36b** | `T2.2` | `ATV2.1` | Modelagem e Persistência de Dados (Conexão DB, ORM, Schemas) | [Nome do Aluno 2] | `username2` | `⌛ Não Iniciado` | [Seção 2.1](#21-schema-e-diagrama-entidade-relacionamento) | [ ] |
| **H36b** | `T2.3` | `ATV2.1` | Implementação de Endpoints CRUD e Lógica de Negócios Principal | [Nome do Aluno 3] | `username3` | `⌛ Não Iniciado` | [Seção 3.0](#3-especificacao-avancada-de-endpoints) | [ ] |
| **H36b** | `T2.4` | `ATV2.1` | Mecanismo de Segurança da API (Autenticação/Autorização JWT) | Gabriel Eger | `GabrielEger2` | `✔️ Entregue` | [Seção 3.3](#33-seguranca-e-autorizacao) | [x] |
| **H35b** | `T2.5` | `ATV2.1` | Gateway, Integração de Serviços Web e Clientes HTTP Externos | [Nome do Aluno 5] | `username5` | `⌛ Não Iniciado` | [Seção 2.2](#22-integracao-e-infraestrutura-distribuida) | [ ] |
| **H36c** | `T2.6` | `ATV2.2` | Desenvolvimento de Testes Automatizados (Unitários/Integração) | [Nome do Aluno 6] | `username6` | `⌛ Não Iniciado` | [Seção 4.0](#4-estrategia-e-relatorio-de-testes-automatizados) | [ ] |
| **H35c** | `T2.7` | `ATV2.1` | Construção de Dockerfile e Configuração de docker-compose | Gabriel Eger | `GabrielEger2` | `📝 Em Progresso` | [Seção 5.1](#51-conteinerizacao-de-servicos) | [ ] |
| **H36c** | `T2.8` | `ATV2.2` | Proposta de Implantação e Pipeline de CI/CD Backend | Maria Eduarda Borges | `mariaesborges` | `📝 Em Progresso` | [Seção 5.2](#52-proposta-de-infraestrutura-de-deploy-e-ambiente-em-producao) | [ ] |

---

# 1. Escopo e Objetivos do Backend

[Insira aqui uma breve introdução descrevendo o papel e os objetivos técnicos do seu ecossistema de APIs de backend. Esclareça quais microserviços ou módulos compõem a solução, a escolha de tecnologias de desenvolvimento (SGBDs, frameworks) e o que se espera em termos de volumetria e capacidade transacional.]

---

# 2. Modelagem da Aplicação e Arquitetura de Dados

*(Esta seção atende diretamente à rubrica **H35b**)*

## 2.1. Schema e Diagrama Entidade-Relacionamento

[Insira aqui o detalhamento lógico de banco de dados por meio de tabelas, relacionamentos, chaves primárias e estrangeiras. Também deve ser incluído o DER (Diagrama Entidade-Relacionamento) ou script de migração schema DDls.]

```
[Insira o Diagrama de Classes, DER ou representação lógica das entidades aqui]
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
| `GET`	| `/api/v1/hospedagens` | Busca e listagem geral de acomodações com filtros | Não | Luanna |
| `GET` |	`/api/v1/hospedagens/{id}`|	Detalhes completos de uma acomodação específica | Não | Luanna |
| `POST` | `/api/v1/hospedagens`|	Cadastro de nova acomodação | Sim (Proprietário) | Luanna |
| `PUT` |	`/api/v1/hospedagens/{id}`| Atualização integral dos dados do anúncio |Sim (Proprietário - Dono) | Luanna |
| `DELETE` | `/api/v1/hospedagens/{id}`| Desativação lógica (soft delete) do anúncio |Sim (Proprietário - Dono) | Luanna |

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

#### Endpoint: POST /api/v1/hospedagens (Cadastro de Hospedagem)
- **Autenticação**: Requer token JWT com claim role = "PROPRIETARIO". O proprietarioId é extraído do claim sub do token.
- **Payload de Entrada (JSON)**:
 ```json
{
  "titulo": "Chalé Vista da Serra",
  "descricao": "Chalé acolhedor para 4 pessoas com lareira e vista panorâmica.",
  "cidade": "Ouro Preto",
  "estado": "MG",
  "endereco": "Estrada da Serra, km 3",
  "capacidade": 4,
  "precoPorNoite": 250.00
}
```
- **Validações**: titulo obrigatório (máx 150 caracteres); cidade, estado (2 dígitos) e endereco obrigatórios; capacidade maior que zero; precoPorNoite estritamente positivo.
- **Resposta de Sucesso (`200 OK`)**:
  ```json
  {
  "id": 12,
  "proprietarioId": 15,
  "titulo": "Chalé Vista da Serra",
  "descricao": "Chalé acolhedor para 4 pessoas com lareira e vista panorâmica.",
  "cidade": "Ouro Preto",
  "estado": "MG",
  "endereco": "Estrada da Serra, km 3",
  "capacidade": 4,
  "precoPorNoite": 250.00,
  "status": "PUBLICADO",
  "criadoEm": "2026-09-08T19:00:00Z"
  }
- **Erros**:
  - `400 Bad Request` (`DADOS_INVALIDOS`): violação das restrições de validação.
  - `401 Unauthorized`  (`NAO_AUTENTICADO`): token JWT ausente ou expirado.
  - `403 Forbidden` (`ACESSO_NEGADO`): usuário autenticado possui perfil HOSPEDE.

#### Endpoint: GET /api/v1/hospedagens/{id} (Detalhes da Hospedagem)
- **Autenticação**: Pública (não requer token).
- **Parâmetros de Rota**: id (inteiro).
- **Resposta de Sucesso (`200 OK`)**:
```json
{
  "id": 12,
  "proprietarioId": 15,
  "titulo": "Chalé Vista da Serra",
  "descricao": "Chalé acolhedor para 4 pessoas com lareira e vista panorâmica.",
  "cidade": "Ouro Preto",
  "estado": "MG",
  "endereco": "Estrada da Serra, km 3",
  "capacidade": 4,
  "precoPorNoite": 250.00,
  "status": "PUBLICADO",
  "fotos": [
    { "id": 1, "url": "https://storage.exemplo.com/hosp12-1.jpg", "ordem": 1 }
  ]
}
```
- **Erros**:
  - `404 Not Found` (`HOSPEDAGEM_NAO_ENCONTRADA`): acomodação inexistente ou inativa.

#### Endpoint: PUT /api/v1/hospedagens/{id} (Edição de Hospedagem)
- **Autenticação**: Requer token JWT com claim role = "PROPRIETARIO". O sub do token deve ser idêntico ao proprietarioId do registro.
- **Payload de Entrada (JSON)**:
```json
{
  "titulo": "Chalé Vista da Serra - Luxo",
  "descricao": "Chalé reformado com banheira de hidromassagem e lareira.",
  "cidade": "Ouro Preto",
  "estado": "MG",
  "endereco": "Estrada da Serra, km 3",
  "capacidade": 4,
  "precoPorNoite": 320.00
}
```
- **Resposta de Sucesso (`200 OK`)**:
- **Erros**:
  - `400 Bad Request` (`DADOS_INVALIDOS`): dados em desacordo com as regras de validação.
  - `401 Unauthorized` (`NAO_AUTENTICADO`): sem credenciais.
  - `403 Forbidden` (`ACESSO_NEGADO`): usuário logado não é o proprietário desta hospedagem.
  - `404 Not Found` (`HOSPEDAGEM_NAO_ENCONTRADA`): id informado não existe.

 #### Endpoint: DELETE /api/v1/hospedagens/{id} (Exclusão Lógica)
 - **Autenticação**: Requer token JWT de perfil PROPRIETARIO e verificação de posse do recurso.
 - **Regra de Negócio**: Não remove fisicamente o registro da base para preservar histórico financeiro e integridade referencial. O status da hospedagem é alterado para **EXCLUIDO**
 - **Resposta de Sucesso** (`204 No Content`).
 - **Erros**:
   - `403 Forbidden` (`ACESSO_NEGADO`): tentativa de exclusão por usuário que não é o anunciante.
   - `409 Conflict` (`HOSPEDAGEM_POSSUI_RESERVAS_ATIVAS`): caso existam reservas com status CONFIRMADA em datas futuras associadas à acomodação.



*(Os payloads detalhados dos demais endpoints — hospedagens, disponibilidade e reservas — devem ser adicionados aqui pelos respectivos responsáveis técnicos, seguindo a especificação da Etapa 1.)*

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

O controle de acesso usa o mecanismo declarativo de *roles* do ASP.NET Core, alimentado pela claim `role` do token:

| Nível de acesso | Implementação | Exemplos de rotas |
| :--- | :--- | :--- |
| Público | Sem atributo / `[AllowAnonymous]` | `POST /usuarios`, `POST /auth/login`, `GET /hospedagens` |
| Autenticado (qualquer perfil) | `[Authorize]` | `POST /reservas`, `GET /reservas` |
| Perfil específico | `[Authorize(Roles = "PROPRIETARIO")]` | `POST /hospedagens`, `PUT/DELETE /hospedagens/{id}` |
| Dono do recurso | Verificação na camada de serviço comparando o `sub` do token com o dono do registro | `PUT/DELETE /hospedagens/{id}` (dono do anúncio), `GET/DELETE /reservas/{id}` (hóspede ou proprietário envolvido) |

A distinção entre os dois últimos níveis é importante: o atributo de *role* barra um hóspede de criar hospedagens (`403 Forbidden`), mas não impede um proprietário de editar o anúncio *de outro* proprietário — essa checagem de posse é feita explicitamente no código do serviço, também retornando `403 Forbidden`.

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
3. [Adicione referências de documentação oficial, SGBDs ou bibliotecas utilizadas].

