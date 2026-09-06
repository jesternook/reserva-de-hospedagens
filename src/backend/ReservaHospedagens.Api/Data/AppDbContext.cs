using Microsoft.EntityFrameworkCore;

namespace ReservaHospedagens.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options);
