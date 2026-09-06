# 📦 Módulo de Backend (APIs)

Este diretório deve conter todo o código-fonte da API central e serviços distribuídos do projeto.

---

## 🚀 Orientações de Desenvolvimento

Para manter a organização e a qualidade do projeto, garanta que:
1. Os códigos estejam organizados em camadas limpas (ex: Controllers, Services, Models, Repositories).
2. Não sejam utilizados dados estáticos ou JSONs simulados ("mocado") nas lógicas de resposta, as requisições devem persistir e consultar em seu Banco de Dados distribuído.
3. Seus arquivos de testes unitários ou de integração residam nesta pasta.

## 🛠️ Como Executar a Aplicação

A API é uma Web API REST em **ASP.NET Core 8 (C#)** com **SQL Server**, em [ReservaHospedagens.Api/](ReservaHospedagens.Api/). Os módulos de domínio (usuários/auth, hospedagens, reservas) serão adicionados em `Modules/<nome>/` seguindo camadas limpas (`Controllers → Services → Repositories → Models/Schemas`).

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

A connection string de desenvolvimento está em `appsettings.Development.json`; em produção ela é injetada por variável de ambiente (`ConnectionStrings__Default`).

### Verificação

- **Health check**: `GET http://localhost:8080/health` → `Healthy` (inclui checagem de conexão com o banco).
- **Swagger UI**: `http://localhost:8080/swagger` — documentação interativa dos endpoints.

Os contratos dos endpoints de negócio (usuários/auth, hospedagens, reservas) estão especificados em [docs/backend-apis.md](../../docs/backend-apis.md) e serão implementados nas tarefas da Etapa 2.

### Testes

*Suíte de testes automatizados a ser adicionada na tarefa T2.6 (`dotnet test` a partir de `src/backend`).*
