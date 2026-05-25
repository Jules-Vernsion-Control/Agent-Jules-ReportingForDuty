# Skill: Get Activity Details
Fetch detailed logs or metadata for a specific session activity.

## Description
Use this to drill down into a specific event, such as seeing the full plan or specific error messages.

## Instructions
```bash
curl -H "x-goog-api-key: $JULES_API_KEY" \
     "https://jules.googleapis.com/v1alpha/sessions/{sessionId}/activities/{activityId}"
```

## Expected Output
A JSON `Activity` object.
