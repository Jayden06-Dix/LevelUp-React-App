using LevelUp.Application.Graduates;
using Microsoft.AspNetCore.Mvc;
using LevelUp.Domain.Entities;

namespace LevelUp.Api.Controllers;

[Route("api/[controller]")]
[ApiController]
public class GraduatesController(IGraduateService graduateService) : ControllerBase
{
    private readonly IGraduateService _graduateService = graduateService;

    [HttpGet]
    public async Task<ActionResult<List<Graduate>>> GetAll(CancellationToken cancellationToken)
    {
        var graduates = await _graduateService.GetAllAsync(cancellationToken);
        return Ok(graduates);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<Graduate>> GetById(Guid id, CancellationToken cancellationToken)
    {
        var graduate = await _graduateService.GetByIdAsync(id, cancellationToken);
        if (graduate is null)
        {
            return NotFound(new { message = "Graduate not found."});
        }
        return Ok(graduate);
    }

    [HttpPost]
    public async Task<ActionResult<Graduate>> Create([FromBody] Graduate graduate, CancellationToken cancellationToken)
    {
        try
        {
            var created = await _graduateService.CreateAsync(graduate, cancellationToken);
            return CreatedAtAction(nameof(GetById), new { id = created.GraduateId }, created);
        }
        catch(ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpPut("{id:guid}")]
    public async Task<ActionResult<Graduate>> Update(Guid id, [FromBody] Graduate graduate, CancellationToken cancellationToken)
    {
        try
        {
            var updated = await _graduateService.UpdateAsync(id, graduate, cancellationToken);
            if (updated is null)
            {
                return NotFound(new { message = "Graduate not found."});
            }
            return Ok(updated);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id, CancellationToken cancellationToken)
    {
        var deleted = await _graduateService.DeleteAsync(id, cancellationToken);
        if (!deleted)
        {
            return NotFound(new { message = "Graduate not found." });
        }
        return NoContent();
    }

    // TODO add the graduate functionalities
}
