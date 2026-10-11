using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ReservaHospedagens.Api.Migrations
{
    /// <inheritdoc />
    public partial class AdicionarExclusaoLogicaUsuario : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "ExcluidoEm",
                table: "usuarios",
                type: "datetime2",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ExcluidoEm",
                table: "usuarios");
        }
    }
}
