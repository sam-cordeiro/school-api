using Microsoft.Extensions.Options;
using Supabase;
using WebApplication1.Models;

namespace WebApplication1.Services;

public class SupabaseService
{
    private readonly Client _client;

    public SupabaseService(IOptions<SupabaseSettings> options)
    {
        var settings = options.Value;
        _client = new Client(settings.Url, settings.ApiKey);
    }

    public async Task InitializeAsync()
    {
        await _client.InitializeAsync();
    }

    public async Task<IEnumerable<Student>> GetStudentsAsync()
    {
        var response = await _client.From<Student>().Get();
        return response.Models ?? new List<Student>();
    }
}
