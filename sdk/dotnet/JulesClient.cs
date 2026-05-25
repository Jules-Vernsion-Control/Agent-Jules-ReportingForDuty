using System.Net.Http.Headers;
using System.Text;
using Newtonsoft.Json;

namespace Google.Jules.Sdk;

public class JulesClient
{
    private readonly HttpClient _httpClient;
    private readonly string _apiKey;

    public JulesClient(string apiKey)
    {
        _apiKey = apiKey;
        _httpClient = new HttpClient();
        _httpClient.BaseAddress = new Uri("https://jules.googleapis.com/v1alpha/");
        _httpClient.DefaultRequestHeaders.Add("x-goog-api-key", _apiKey);
    }

    public async Task<string> CreateSessionAsync(string owner, string repo, string prompt)
    {
        var payload = new
        {
            source = new { githubRepo = new { owner, repo } },
            prompt = prompt
        };
        var content = new StringContent(JsonConvert.SerializeObject(payload), Encoding.UTF8, "application/json");
        var response = await _httpClient.PostAsync("sessions", content);
        response.EnsureSuccessStatusCode();
        return await response.Content.ReadAsStringAsync();
    }
}
