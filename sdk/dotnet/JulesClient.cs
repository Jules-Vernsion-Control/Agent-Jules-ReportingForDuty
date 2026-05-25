using System.Net.Http.Headers;
using System.Text;
using Newtonsoft.Json;

namespace Google.Jules.Sdk;

public class JulesClient
{
    private readonly HttpClient _httpClient;
    private readonly string _apiKey;

    public JulesClient(string apiKey, string baseUrl = "https://jules.googleapis.com/v1alpha/")
    {
        _apiKey = apiKey;
        _httpClient = new HttpClient();
        _httpClient.BaseAddress = new Uri(baseUrl.EndsWith("/") ? baseUrl : baseUrl + "/");
        _httpClient.DefaultRequestHeaders.Add("x-goog-api-key", _apiKey);
    }

    private async Task<T> SendAsync<T>(HttpMethod method, string path, object? body = null)
    {
        var request = new HttpRequestMessage(method, path);
        if (body != null)
        {
            var json = JsonConvert.SerializeObject(body);
            request.Content = new StringContent(json, Encoding.UTF8, "application/json");
        }

        var response = await _httpClient.SendAsync(request);
        response.EnsureSuccessStatusCode();

        var responseContent = await response.Content.ReadAsStringAsync();
        return JsonConvert.DeserializeObject<T>(responseContent)!;
    }

    // --- Sources ---
    public async Task<object> ListSourcesAsync(int pageSize = 10, string? pageToken = null)
    {
        return await SendAsync<object>(HttpMethod.Get, $"sources?pageSize={pageSize}&pageToken={pageToken}");
    }

    public async Task<object> GetSourceAsync(string sourceId)
    {
        return await SendAsync<object>(HttpMethod.Get, $"sources/{sourceId}");
    }

    // --- Sessions ---
    public async Task<object> ListSessionsAsync(int pageSize = 10, string? pageToken = null)
    {
        return await SendAsync<object>(HttpMethod.Get, $"sessions?pageSize={pageSize}&pageToken={pageToken}");
    }

    public async Task<object> GetSessionAsync(string sessionId)
    {
        return await SendAsync<object>(HttpMethod.Get, $"sessions/{sessionId}");
    }

    public async Task<object> CreateSessionAsync(string owner, string repo, string prompt, string branch = "main")
    {
        var payload = new
        {
            source = new { githubRepo = new { owner, repo, defaultBranch = new { displayName = branch } } },
            prompt = prompt
        };
        return await SendAsync<object>(HttpMethod.Post, "sessions", payload);
    }

    public async Task<object> ApprovePlanAsync(string sessionId)
    {
        return await SendAsync<object>(HttpMethod.Post, $"sessions/{sessionId}:approvePlan");
    }

    public async Task<object> SendMessageAsync(string sessionId, string text)
    {
        var payload = new { text = text };
        return await SendAsync<object>(HttpMethod.Post, $"sessions/{sessionId}:sendMessage", payload);
    }

    // --- Activities ---
    public async Task<object> ListActivitiesAsync(string sessionId, int pageSize = 10, string? pageToken = null)
    {
        return await SendAsync<object>(HttpMethod.Get, $"sessions/{sessionId}/activities?pageSize={pageSize}&pageToken={pageToken}");
    }

    public async Task<object> GetActivityAsync(string sessionId, string activityId)
    {
        return await SendAsync<object>(HttpMethod.Get, $"sessions/{sessionId}/activities/{activityId}");
    }
}
