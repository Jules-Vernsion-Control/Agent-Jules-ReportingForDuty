# Skill: Get API Source
Retrieve metadata for a specific connected repository.

## Description
Fetches details about a GitHub repository source by its ID.

## Instructions
```bash
curl -H "x-goog-api-key: $JULES_API_KEY" \
     "https://jules.googleapis.com/v1alpha/sources/{sourceId}"
```

## Expected Output
A JSON `Source` object.
