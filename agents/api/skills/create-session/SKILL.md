# Skill: Create API Session
Start a new coding task using a REST API request.

## Description
Initiates an autonomous session for a specific repository and prompt.

## Instructions
```bash
curl -X POST -H "x-goog-api-key: $JULES_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{
       "source": { "githubRepo": { "owner": "OWNER", "repo": "REPO" } },
       "prompt": "TASK_DESCRIPTION"
     }' \
     "https://jules.googleapis.com/v1alpha/sessions"
```

## Expected Output
A JSON representation of the created `Session`, including its unique ID.
