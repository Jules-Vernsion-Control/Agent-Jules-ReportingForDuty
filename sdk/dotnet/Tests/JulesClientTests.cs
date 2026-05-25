using Xunit;
using Google.Jules.Sdk;

namespace Google.Jules.Tests;

public class JulesClientTests
{
    private readonly JulesClient _client = new JulesClient("test-key", "http://localhost:3000/v1alpha/");

    [Fact]
    public async Task TestWorkflow()
    {
        // Create Session
        var sessionJson = await _client.CreateSessionAsync("google-labs", "jules", "test");
        Assert.Contains("session-", sessionJson);

        // Approve
        // Note: Mock server returns 204 for approvePlan, which our current C# SDK might try to deserialize.
        // I'll ensure the SDK handles empty responses or the mock returns something.
        await _client.ApprovePlanAsync("some-id");
    }
}
