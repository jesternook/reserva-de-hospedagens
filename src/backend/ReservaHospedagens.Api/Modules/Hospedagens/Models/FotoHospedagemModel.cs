using Microsoft.Extensions.Diagnostics.HealthChecks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ReservaHospedagens.Api.Modules.Hospedagens.Models
{
    public class FotoHospedagemModel
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int HospedagemId { get; set; }

        [ForeignKey("HospedagemId")]
        public HospedagemModel? Hospedagem { get; set; }

        [Required]
        public string Url { get; set; } = string.Empty;

        public bool IsCapa { get; set; } = false;

	}
}
