# 📦 Módulo de Backend (APIs)

Este diretório deve conter todo o código-fonte da API central e serviços distribuídos do projeto.

---

## 🚀 Orientações de Desenvolvimento

Para manter a organização e a qualidade do projeto, garanta que:
1. Os códigos estejam organizados em camadas limpas (ex: Controllers, Services, Models, Repositories).
2. Não sejam utilizados dados estáticos ou JSONs simulados ("mocado") nas lógicas de resposta, as requisições devem persistir e consultar em seu Banco de Dados distribuído.
3. Seus arquivos de testes unitários ou de integração residam nesta pasta.

## 🛠️ Como Executar a Aplicação

A API é uma Web API REST em **ASP.NET Core 8 (C#)** com **SQL Server**, em [ReservaHospedagens.Api/](ReservaHospedagens.Api/), organizada em módulos de domínio (`Modules/<nome>/`) com camadas limpas (`Controllers → Services → Repositories → Models/Schemas`). O módulo `Usuarios` (cadastro + autenticação JWT) é a referência de estrutura para os próximos módulos (hospedagens, reservas).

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

### Testes

*Suíte de testes automatizados a ser adicionada na tarefa T2.6 (`dotnet test` a partir de `src/backend`).*
