using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace NidhiYukti.API.Models;

/// <summary>
/// Represents a user's financial profile with income, expenses, and savings goals.
/// </summary>
public class UserFinancialProfile
{
    [Key]
    public int Id { get; set; }

    [Required]
    [MaxLength(128)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [MaxLength(256)]
    public string FullName { get; set; } = string.Empty;

    [Required]
    [Column(TypeName = "decimal(18,2)")]
    public decimal MonthlyIncome { get; set; }

    [Required]
    [Column(TypeName = "decimal(18,2)")]
    public decimal MonthlyExpenses { get; set; }

    [Column(TypeName = "decimal(18,2)")]
    public decimal SavingsGoalAmount { get; set; }

    [Column(TypeName = "decimal(18,2)")]
    public decimal CurrentSavings { get; set; }

    public DateTime SavingsGoalTargetDate { get; set; }

    [MaxLength(512)]
    public string? Notes { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    // Computed property – not mapped to the database column
    [NotMapped]
    public decimal MonthlySurplus => MonthlyIncome - MonthlyExpenses;

    [NotMapped]
    public decimal SavingsProgress =>
        SavingsGoalAmount > 0 ? Math.Round((CurrentSavings / SavingsGoalAmount) * 100, 2) : 0;
}
