using LevelUp.Application.Common.Interfaces;
using LevelUp.Domain.Entities;
using System.Net.Mail;

namespace LevelUp.Application.Graduates;

public class GraduateService(IRepository<Graduate> graduates) : IGraduateService
{
    private readonly IRepository<Graduate> _graduates = graduates;

    public async Task<List<Graduate>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var all = await _graduates.GetAllAsync(cancellationToken);
        return all.Where(g => !g.IsDeleted).ToList();
    }

    public async Task<Graduate?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var graduate = await _graduates.GetByIdAsync(id, cancellationToken);
        return graduate is null || graduate.IsDeleted ? null : graduate;
    }

    public async Task<Graduate> CreateAsync(Graduate graduate, CancellationToken cancellationToken = default)
    {
        ValidateGraduate(graduate);

        graduate.GraduateId = Guid.NewGuid();
        graduate.Age = CalculateAge(graduate.DateOfBirth);
        graduate.DateCreated = DateTime.UtcNow;
        graduate.DateEdited = null;
        graduate.IsDeleted = false;

        await _graduates.AddAsync(graduate, cancellationToken);
        return graduate;
    }

    public async Task<Graduate?> UpdateAsync(Guid id, Graduate updatedData, CancellationToken cancellationToken = default)
    {
        var existing = await _graduates.GetByIdAsync(id, cancellationToken);
        if (existing is null || existing.IsDeleted)
        {
            return null;
        }

        ValidateGraduate(updatedData);

        existing.FirstName = updatedData.FirstName;
        existing.LastName = updatedData.LastName;
        existing.EmailAddress = updatedData.EmailAddress;
        existing.PhoneNumber = updatedData.PhoneNumber;
        existing.DateOfBirth = updatedData.DateOfBirth;
        existing.Age = CalculateAge(updatedData.DateOfBirth);
        existing.DateEdited = DateTime.UtcNow;

        await _graduates.UpdateAsync(existing, cancellationToken);
        return existing;
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var existing = await _graduates.GetByIdAsync(id, cancellationToken);
        if (existing is null || existing.IsDeleted)
        {
            return false;
        }

        existing.IsDeleted = true;
        existing.DateEdited = DateTime.UtcNow;

        await _graduates.SoftDeleteAsync(existing, cancellationToken);
        return true;
    }

    private static void ValidateGraduate(Graduate graduate)
    {
        if (string.IsNullOrWhiteSpace(graduate.EmailAddress) || !IsValidEmail(graduate.EmailAddress))
        {
            throw new ArgumentException("A valid email address is required.");
        }

        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        if (graduate.DateOfBirth >= today)
        {
            throw new ArgumentException("A valid Date of birth is required.");
        }

    }

    private static bool IsValidEmail(string email)
    {
        try
        {
            var addr = new MailAddress(email);
            return addr.Address == email.Trim();
        }
        catch
        {
            return false;
        }
    }

    private static int CalculateAge(DateOnly dateOfBirth)
    {
        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        var age = today.Year - dateOfBirth.Year;
        if (dateOfBirth > today.AddYears(-age))
        {
            age--;
        }
        return age;
    }

    // TODO: Implement IGraduateService using _graduates.
}
