using LevelUp.Domain.Entities;
namespace LevelUp.Application.Graduates;

/// <summary>
/// Use cases for managing graduates. Controllers call this service; this service calls the repository.
/// </summary>
public interface IGraduateService
{
    // TODO: Define the operations the API needs (create, update, delete, view all, view one).

    Task<List<Graduate>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<Graduate?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<Graduate> CreateAsync(Graduate graduate, CancellationToken cancellationToken = default);
    Task<Graduate?> UpdateAsync(Guid id, Graduate updatedDate, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default);
}
