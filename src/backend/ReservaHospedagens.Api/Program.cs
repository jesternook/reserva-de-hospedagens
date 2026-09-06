using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;
using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("Default")));

builder.Services.AddHealthChecks().AddDbContextCheck<AppDbContext>("database");

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "Sistema de Reserva de Hospedagens — API",
        Version = "v1",
        Description = "Web API REST do projeto de aplicações distribuídas (PUC Minas). Contratos definidos em docs/backend-apis.md.",
    });
});

var app = builder.Build();

app.UseMiddleware<ExceptionHandlingMiddleware>();
app.UseSwagger();
app.UseSwaggerUI();
app.MapControllers();
app.MapHealthChecks("/health");

// Criação provisória do schema até a tarefa T2.2 introduzir migrations do EF Core.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    try
    {
        db.Database.EnsureCreated();
    }
    catch (Exception ex)
    {
        app.Logger.LogWarning(ex, "Banco de dados indisponível na inicialização; /health reportará Unhealthy até a conexão ser restabelecida.");
    }
}

app.Run();
