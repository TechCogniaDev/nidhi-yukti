using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using NidhiYukti.API.Data;
using NidhiYukti.API.Models;

namespace NidhiYukti.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class UserFinancialProfilesController : ControllerBase
{
    private readonly AppDbContext _context;

    public UserFinancialProfilesController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/UserFinancialProfiles
    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<UserFinancialProfile>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IEnumerable<UserFinancialProfile>>> GetAll()
    {
        return await _context.UserFinancialProfiles.ToListAsync();
    }

    // GET: api/UserFinancialProfiles/5
    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(UserFinancialProfile), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<UserFinancialProfile>> GetById(int id)
    {
        var profile = await _context.UserFinancialProfiles.FindAsync(id);
        if (profile is null) return NotFound();
        return profile;
    }

    // POST: api/UserFinancialProfiles
    [HttpPost]
    [ProducesResponseType(typeof(UserFinancialProfile), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<UserFinancialProfile>> Create(UserFinancialProfile profile)
    {
        profile.CreatedAt = DateTime.UtcNow;
        profile.UpdatedAt = DateTime.UtcNow;
        _context.UserFinancialProfiles.Add(profile);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = profile.Id }, profile);
    }

    // PUT: api/UserFinancialProfiles/5
    [HttpPut("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Update(int id, UserFinancialProfile profile)
    {
        if (id != profile.Id) return BadRequest();

        profile.UpdatedAt = DateTime.UtcNow;
        _context.Entry(profile).State = EntityState.Modified;
        _context.Entry(profile).Property(p => p.CreatedAt).IsModified = false;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!await _context.UserFinancialProfiles.AnyAsync(e => e.Id == id))
                return NotFound();
            throw;
        }

        return NoContent();
    }

    // DELETE: api/UserFinancialProfiles/5
    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(int id)
    {
        var profile = await _context.UserFinancialProfiles.FindAsync(id);
        if (profile is null) return NotFound();

        _context.UserFinancialProfiles.Remove(profile);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
