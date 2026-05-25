# Jules Java SDK

Maven-based SDK for the Jules API.

## Build
```bash
mvn clean install
```

## Usage
```java
JulesClient client = new JulesClient("YOUR_API_KEY");
Session session = client.createSession("owner", "repo", "Write tests");
```
