# Jules .NET SDK

C# client for the Jules REST API.

## Usage
```csharp
var client = new JulesClient("YOUR_API_KEY");
var session = await client.CreateSessionAsync("owner", "repo", "Refactor module");
```
