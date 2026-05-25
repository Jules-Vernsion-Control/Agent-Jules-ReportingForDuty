# Jules .NET SDK Tests

These tests use XUnit and require the Mock API server to be running.

## Prerequisites
- .NET 8.0 SDK
- Node.js (for the mock server)

## Running Tests
1. Start the mock server:
   ```bash
   cd tools/mock-api
   node index.js
   ```
2. Run the .NET tests:
   ```bash
   cd sdk/dotnet
   dotnet test
   ```
