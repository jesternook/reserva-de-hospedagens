using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace ReservaHospedagens.Api.Common;

public class JwtSettings
{
    public string Secret { get; set; } = string.Empty;
    public string Issuer { get; set; } = string.Empty;
    public string Audience { get; set; } = string.Empty;
    public int ExpiresInSeconds { get; set; } = 3600;

    public TokenValidationParameters CriarParametrosDeValidacao() => new()
    {
        ValidateIssuer = true,
        ValidIssuer = Issuer,
        ValidateAudience = true,
        ValidAudience = Audience,
        ValidateLifetime = true,
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(Secret)),
        RoleClaimType = ClaimTypes.Role,
        NameClaimType = "name",
    };
}
