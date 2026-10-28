# 📦 Módulo de Backend (APIs)

Este diretório deve conter todo o código-fonte da API central e serviços distribuídos do projeto.

---

## 🚀 Orientações de Desenvolvimento

Para manter a organização e a qualidade do projeto, garanta que:
1. Os códigos estejam organizados em camadas limpas (ex: Controllers, Services, Models, Repositories).
2. Não sejam utilizados dados estáticos ou JSONs simulados ("mocado") nas lógicas de resposta, as requisições devem persistir e consultar em seu Banco de Dados distribuído.
3. Seus arquivos de testes unitários ou de integração residam nesta pasta.

## 🛠️ Como Executar a Aplicação

A API é uma Web API REST em **ASP.NET Core 8 (C#)** com **SQL Server**, em [ReservaHospedagens.Api/](ReservaHospedagens.Api/), organizada em módulos de domínio (`Modules/<nome>/`) com camadas limpas (`Controllers → Services → Repositories → Models/Schemas`). O módulo `Usuarios` (cadastro, gestão da própria conta e autenticação JWT) é a referência de estrutura para os próximos módulos (hospedagens, reservas).

### Opção 1 — Docker (recomendado)

Requisito: Docker Desktop. Na **raiz do repositório**:

```bash
docker compose up -d --build
```

Sobe a API em `http://localhost:8080` e o SQL Server em `localhost:1433`, já conectados. Para parar: `docker compose down` (os dados persistem no volume `mssql-data`).

### Opção 2 — .NET local

Requisitos: .NET SDK 8 e um SQL Server acessível (pode usar só o banco do compose: `docker compose up -d db`).

```bash
cd src/backend
dotnet run --project ReservaHospedagens.Api
```

A connection string e o segredo JWT de desenvolvimento estão em `appsettings.Development.json`; em produção ambos são injetados por variáveis de ambiente (`ConnectionStrings__Default`, `Jwt__Secret`).

**CORS**: o front-end web roda em outra origem que a API, então as origens liberadas ficam em `Cors:AllowedOrigins` (`appsettings.Development.json` libera `http://localhost:5173` e `http://localhost:3000`; o compose faz o mesmo por `Cors__AllowedOrigins__0/1`). Sem configuração, nenhuma origem é liberada: em produção, informe a URL pública do front-end.

### Schema do banco (migrations)

O schema é versionado por migrations do EF Core em [ReservaHospedagens.Api/Migrations/](ReservaHospedagens.Api/Migrations/) e aplicado automaticamente quando a API sobe (`Database.Migrate()`), nas duas opções acima. Detalhes e DDL em [docs/backend-apis.md, Seção 2.1](../../docs/backend-apis.md#21-schema-e-diagrama-entidade-relacionamento).

**Criar uma nova migration** após alterar entidades ou o mapeamento em `Data/AppDbContext.cs` (requer a ferramenta `dotnet-ef` 8: `dotnet tool install --global dotnet-ef --version 8.*`):

```bash
cd src/backend
ASPNETCORE_ENVIRONMENT=Development dotnet ef migrations add <NomeDaMudanca> --project ReservaHospedagens.Api
dotnet ef migrations script --project ReservaHospedagens.Api   # confere o SQL gerado
```

O ambiente `Development` é necessário porque a ferramenta executa a inicialização da API, que exige um segredo JWT configurado. A nova migration é aplicada na próxima subida da API.

**Zerar o banco local**: `docker compose down -v` apaga o volume `mssql-data`; o próximo `docker compose up -d --build` recria o banco pelas migrations. Faça isso uma vez se o volume foi criado pela versão anterior do backend, que gerava o schema com `EnsureCreated` (sem a tabela `__EFMigrationsHistory`, a migration falha com "objeto já existe").

### Verificação

- **Health check**: `GET http://localhost:8080/health` → `Healthy` (inclui checagem de conexão com o banco).
- **Swagger UI**: `http://localhost:8080/swagger` — documentação interativa dos endpoints, com suporte a autorização Bearer.
- **Fluxo de autenticação**: `POST /api/v1/usuarios` (cadastro) e `POST /api/v1/auth/login` (emissão de JWT) — contratos detalhados em [docs/backend-apis.md](../../docs/backend-apis.md).
- **Gestão da própria conta** (com o token do usuário no botão *Authorize*): `GET /api/v1/usuarios/{id}` lê a conta, `PUT /api/v1/usuarios/{id}` atualiza nome e e-mail, `PUT /api/v1/usuarios/{id}/senha` troca a senha informando a atual e `DELETE /api/v1/usuarios/{id}` faz a exclusão lógica (`204`; depois o login responde `401 CREDENCIAIS_INVALIDAS`). O `{id}` precisa ser o do próprio token: outro id recebe `403 ACESSO_NEGADO`. A exclusão é recusada com `409` enquanto houver reserva confirmada ativa ou hospedagem não excluída do usuário.
- **Fluxo de reserva pelo Swagger** (use o botão *Authorize* com o token de cada usuário):
  1. Cadastre e faça login com um `PROPRIETARIO` e com um `HOSPEDE`.
  2. Com o token do proprietário, `POST /api/v1/gestao-hospedagens` (ex.: `capacidadeHospedes: 4`, `precoPorNoite: 250.00`) e anote o `id`.
  3. Com o token do hóspede, `POST /api/v1/reservas` com `hospedagemId`, `checkIn`/`checkOut` futuros no formato `AAAA-MM-DD` (3 noites) e `quantidadeHospedes: 2` → `201`, `valorTotal: 750.00`, `status: "CONFIRMADA"`.
  4. `GET /api/v1/reservas` com o token do hóspede (reservas feitas) e com o do proprietário (reservas recebidas); `?status=CANCELADA` filtra por status.
  5. `DELETE /api/v1/reservas/{id}` com o token do hóspede → `200`, `status: "CANCELADA"`; o registro continua disponível em `GET /api/v1/reservas/{id}`. Um terceiro usuário recebe `403 ACESSO_NEGADO` nas rotas por id.

### Testes

Os testes automatizados ficam em [ReservaHospedagens.Tests/](ReservaHospedagens.Tests/) (xUnit) e cobrem as regras de negócio de Usuarios, Auth, Reservas e GestaoHospedagens: cadastro e hash de senha, login e validação do JWT, posse da conta, troca de senha e exclusão lógica, conflito de período, posse de hospedagem e de reserva, valor total, capacidade, datas e cancelamento. Cada teste usa um banco SQLite em memória próprio, então não é preciso subir SQL Server nem Docker. Estratégia, limitações e quadro de cobertura em [docs/backend-apis.md, Seção 4](../../docs/backend-apis.md#4-estratégia-e-relatório-de-testes-automatizados).

Requisito: .NET SDK 8. A partir de `src/backend`:

```bash
dotnet test
```

Resultado esperado: todos os testes aprovados, 0 com falha.

**Sem .NET 8 na máquina**, rode no contêiner do SDK 8 (requer Docker), também a partir de `src/backend`:

```bash
docker run --rm -v "$(pwd):/src" -w /src mcr.microsoft.com/dotnet/sdk:8.0 dotnet test
```

### Integração contínua (CI)

O workflow [.github/workflows/backend-ci.yml](../../.github/workflows/backend-ci.yml) roda no GitHub Actions a cada `push` e `pull_request` que alterem `src/backend/**`: instala o .NET 8 e executa, a partir de `src/backend`, os mesmos comandos que podem ser usados localmente para conferir antes de enviar:

```bash
dotnet restore
dotnet build --no-restore -c Release
dotnet test --no-build -c Release
```

O resultado de cada execução aparece na aba **Actions** do repositório e no próprio commit ou pull request. O CI não publica a API: a proposta de implantação na nuvem (Azure App Service + Azure SQL Database) está em [docs/backend-apis.md, Seção 5.2](../../docs/backend-apis.md#52-proposta-de-infraestrutura-de-deploy-e-ambiente-em-produção).
