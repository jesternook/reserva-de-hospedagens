FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ReservaHospedagens.Api/ReservaHospedagens.Api.csproj ReservaHospedagens.Api/
RUN dotnet restore ReservaHospedagens.Api/ReservaHospedagens.Api.csproj
COPY . .
RUN dotnet publish ReservaHospedagens.Api/ReservaHospedagens.Api.csproj -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 8080
ENTRYPOINT ["dotnet", "ReservaHospedagens.Api.dll"]
