using System.Security.Claims;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using ReservaHospedagens.Api.Common;
using ReservaHospedagens.Api.Common.Disponibilidade;
using ReservaHospedagens.Api.Data;
using ReservaHospedagens.Api.Modules.Hospedagens.Repositories;
using ReservaHospedagens.Api.Modules.Hospedagens.Services;
using ReservaHospedagens.Api.Modules.Reservas.Repositories;
using ReservaHospedagens.Api.Modules.Reservas.Services;
using ReservaHospedagens.Api.Modules.Usuarios.Repositories;
using ReservaHospedagens.Api.Modules.Usuarios.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers()
    .AddJsonOptions(options => options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()))
    .ConfigureApiBehaviorOptions(options =>
{
    options.InvalidModelStateResponseFactory = context =>
    {
        var detalhes = context.ModelState
            .Where(entry => entry.Value?.Errors.Count > 0)
            .ToDictionary(
                entry => JsonNamingPolicy.CamelCase.ConvertName(entry.Key),
                entry => entry.Value!.Errors.Select(erro => erro.ErrorMessage).ToArray());
        return new BadRequestObjectResult(new ErrorResponse("DADOS_INVALIDOS", "Um ou mais campos são inválidos.", detalhes));
    };
});

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("Default")));

var jwtSettings = builder.Configuration.GetSection("Jwt").Get<JwtSettings>()
    ?? throw new InvalidOperationException("Configuração 'Jwt' ausente.");
if (Encoding.UTF8.GetByteCount(jwtSettings.Secret) < 32)
    throw new InvalidOperationException("'Jwt:Secret' precisa de no mínimo 32 bytes (256 bits para HS256). Defina via variável de ambiente Jwt__Secret ou user secrets.");
builder.Services.AddSingleton(jwtSettings);

builder.Services.AddScoped<IUsuarioRepository, UsuarioRepository>();
builder.Services.AddScoped<IUsuarioService, UsuarioService>();
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<ITokenService, TokenService>();
builder.Services.AddScoped<IHospedagemBuscaRepository, HospedagemBuscaRepository>();
builder.Services.AddScoped<IHospedagemBuscaService, HospedagemBuscaService>();
builder.Services.AddScoped<ReservaHospedagens.Api.Modules.GestaoHospedagens.Repositories.IGestaoHospedagensRepository, ReservaHospedagens.Api.Modules.GestaoHospedagens.Repositories.GestaoHospedagensRepository>();
builder.Services.AddScoped<ReservaHospedagens.Api.Modules.GestaoHospedagens.Services.IGestaoHospedagensService, ReservaHospedagens.Api.Modules.GestaoHospedagens.Services.GestaoHospedagensService>();
builder.Services.AddScoped<IHospedagemDisponibilidadeRepository, HospedagemDisponibilidadeRepository>();
builder.Services.AddScoped<IHospedagemDisponibilidadeService, HospedagemDisponibilidadeService>();
builder.Services.AddScoped<IReservaRepository, ReservaRepository>();
builder.Services.AddScoped<IReservaService, ReservaService>();
// Reservas implementa o contrato de disponibilidade consumido por Busca, Disponibilidade e Gestão.
builder.Services.AddScoped<IReservaDisponibilidadeProvider, ReservaDisponibilidadeProvider>();

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = jwtSettings.Issuer,
            ValidateAudience = true,
            ValidAudience = jwtSettings.Audience,
            ValidateLifetime = true,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings.Secret)),
            // O JwtBearer remapeia as claims recebidas (MapInboundClaims): "role" chega como
            // ClaimTypes.Role e "sub" como ClaimTypes.NameIdentifier. [Authorize(Roles)] lê daqui.
            RoleClaimType = ClaimTypes.Role,
            NameClaimType = "name",
        };
        options.Events = new JwtBearerEvents
        {
            OnChallenge = async context =>
            {
                context.HandleResponse();
                context.Response.StatusCode = StatusCodes.Status401Unauthorized;
                await context.Response.WriteAsJsonAsync(new ErrorResponse("NAO_AUTENTICADO", "Token de acesso ausente, inválido ou expirado."));
            },
            OnForbidden = async context =>
            {
                context.Response.StatusCode = StatusCodes.Status403Forbidden;
                await context.Response.WriteAsJsonAsync(new ErrorResponse("ACESSO_NEGADO", "Usuário não possui permissão para acessar este recurso."));
            },
        };
    });
builder.Services.AddAuthorization();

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
    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Token JWT obtido em POST /api/v1/auth/login.",
    });
    options.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference { Type = ReferenceType.SecurityScheme, Id = "Bearer" },
            },
            Array.Empty<string>()
        },
    });
});

var app = builder.Build();

app.UseMiddleware<ExceptionHandlingMiddleware>();
app.UseSwagger();
app.UseSwaggerUI();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.MapHealthChecks("/health");

// Aplica as migrations pendentes do EF Core (pasta Migrations/) ao subir a API.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    try
    {
        db.Database.Migrate();
    }
    catch (Exception ex)
    {
        app.Logger.LogWarning(ex, "Banco de dados indisponível na inicialização; /health reportará Unhealthy até a conexão ser restabelecida.");
    }
}

app.Run();
