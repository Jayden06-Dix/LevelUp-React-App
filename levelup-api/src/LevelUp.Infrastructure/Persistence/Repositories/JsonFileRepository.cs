using LevelUp.Application.Common.Interfaces;
using LevelUp.Domain.Common;
using LevelUp.Infrastructure.Options;
using Microsoft.Extensions.Options;
using System.Text.Json;

namespace LevelUp.Infrastructure.Persistence.Repositories;

/// <summary>
/// <see cref="IRepository{T}"/> that stores every <typeparamref name="T"/> in a JSON file at
/// <c>{JsonDataDirectory}/{TypeName}s.json</c> (for example <c>App_Data/Graduates.json</c>).
/// </summary>
public class JsonFileRepository<T> : IRepository<T> where T : class, IEntity
{
    private readonly string _filePath;
    private readonly SemaphoreSlim _lock = new(1, 1);
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        WriteIndented = true,
        PropertyNameCaseInsensitive = true
    };

    public JsonFileRepository(IOptions<DatabaseOptions> options)
    {
        var directory = Path.GetFullPath(options.Value.JsonDataDirectory);
        Directory.CreateDirectory(directory);
        _filePath = Path.Combine(directory, $"{typeof(T).Name}s.json");
    }

    public async Task<List<T>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        await _lock.WaitAsync(cancellationToken);
        try
        {
            return await ReadFromFileAsync(cancellationToken);
        } 
        finally
        {
           _lock.Release(); 
        }
    }

    public async Task<T?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        await _lock.WaitAsync(cancellationToken);
        try
        {
            var items = await ReadFromFileAsync(cancellationToken);
            return items.FirstOrDefault(item => item.Id == id);
        }
        finally
        {
            _lock.Release();
        }
    }

     public async Task AddAsync(T entity, CancellationToken cancellationToken = default)
    {
        await _lock.WaitAsync(cancellationToken);
        try
        {
            var items = await ReadFromFileAsync(cancellationToken);
            items.Add(entity);
            await WriteToFileAsync(items, cancellationToken);
        }
        finally
        {
            _lock.Release();
        }
    }

    public async Task UpdateAsync(T entity, CancellationToken cancellationToken = default)
    {
        await _lock.WaitAsync(cancellationToken);
        try
        {
            var items = await ReadFromFileAsync(cancellationToken);
            var index = items.FindIndex(item => item.Id == entity.Id);
            if (index != -1)
            {
                items[index] = entity;
                await WriteToFileAsync(items, cancellationToken);
            }
        }
        finally
        {
            _lock.Release();
        }
    }

    public async Task SoftDeleteAsync(T entity, CancellationToken cancellationToken = default)
    {
        await UpdateAsync(entity, cancellationToken);

    } 

    private async Task<List<T>> ReadFromFileAsync(CancellationToken cancellationToken)
{
    if (!File.Exists(_filePath))
    {
        return new List<T>();
    }

    await using var stream = File.OpenRead(_filePath);
    if (stream.Length == 0)
    {
        return new List<T>();
    }

    return await JsonSerializer.DeserializeAsync<List<T>>(stream, JsonOptions, cancellationToken)
            ?? new List<T>();
}



    private async Task WriteToFileAsync(List<T> items, CancellationToken cancellationToken)
    {
        await using var stream = File.Create(_filePath);
        await JsonSerializer.SerializeAsync(stream, items, JsonOptions, cancellationToken);
    }

    // TODO: Implement IRepository<T> by reading from and writing to _filePath.
    // Tip: several requests can hit the file at the same time.
}
