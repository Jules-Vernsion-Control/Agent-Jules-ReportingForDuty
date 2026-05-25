# Jules Java SDK Tests

These tests use JUnit 4 and require the Mock API server to be running.

## Running Tests
1. Start the mock server:
   ```bash
   cd tools/mock-api
   node index.js
   ```
2. Run the Java tests:
   ```bash
   cd sdk/java
   mvn test
   ```
