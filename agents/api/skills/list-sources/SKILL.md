# Skill: List API Sources
Retrieve all connected GitHub repositories via the REST API.

## Description
This skill uses `curl` to fetch the list of authorized sources for the authenticated user.

## Instructions
```bash
curl -H "x-goog-api-key: $JULES_API_KEY" \
     "https://jules.googleapis.com/v1alpha/sources"
```

## Expected Output
A JSON object containing an array of `sources`, each with a `name`, `id`, and `githubRepo` details.
