# Skill: Approve API Plan
Authorize Jules to begin code execution after a plan has been generated.

## Description
Jules pauses after generating a plan. This skill sends the approval signal via the API.

## Instructions
```bash
curl -X POST -H "x-goog-api-key: $JULES_API_KEY" \
     "https://jules.googleapis.com/v1alpha/sessions/{sessionId}:approvePlan"
```

## Expected Output
An empty JSON response on success, and the session status will transition to EXECUTING.
