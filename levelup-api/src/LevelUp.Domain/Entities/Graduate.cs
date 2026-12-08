using LevelUp.Domain.Common;

namespace LevelUp.Domain.Entities;

/// <summary>
/// A Level Up graduate.
/// </summary>
public class Graduate : IEntity
{
    public Guid GraduateId { get; set; }
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string EmailAddress { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;
    public DateOnly DateOfBirth { get; set; }
    public int Age { get; set; }
    public DateTime DateCreated { get; set; }
    public DateTime? DateEdited { get; set; }
    public bool IsDeleted { get; set; }

    // TODO: Add the remaining properties listed in the Practical Assessment document.

    // Exposes GraduateId to the generic repositories without adding a second "Id" property
    // to the model (explicit interface members are ignored by EF Core and the JSON serializer).
    Guid IEntity.Id => GraduateId;
}
