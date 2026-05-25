# Skill: List API Sessions
Retrieve a paginated list of all Jules coding sessions via the REST API.

## Description
Fetches sessions including their status, prompt, and repository source.

## Instructions
```bash
curl -H "x-goog-api-key: $JULES_API_KEY" \
     "https://jules.googleapis.com/v1alpha/sessions?pageSize=10"
```

## Expected Output
A JSON object with a list of `sessions` and a `nextPageToken`.
