# Skill: Get API Session
Retrieve detailed information about a specific Jules session.

## Description
Fetches the current status, plan, and other metadata for a session ID.

## Instructions
```bash
curl -H "x-goog-api-key: $JULES_API_KEY" \
     "https://jules.googleapis.com/v1alpha/sessions/{sessionId}"
```

## Expected Output
A JSON representation of the `Session` resource.
