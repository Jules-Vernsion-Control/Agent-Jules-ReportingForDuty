# Skill: List Session Activities
Monitor the progress of a session by listing its activities.

## Description
Activities represent events in the session like plan generation, messages, and code execution.

## Instructions
```bash
curl -H "x-goog-api-key: $JULES_API_KEY" \
     "https://jules.googleapis.com/v1alpha/sessions/{sessionId}/activities"
```

## Expected Output
A JSON list of `Activity` objects.
