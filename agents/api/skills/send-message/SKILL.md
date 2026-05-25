# Skill: Send API Message
Send a feedback message or clarification to Jules during a session.

## Description
Allows an agent to interact with Jules mid-task to provide more info or request revisions.

## Instructions
```bash
curl -X POST -H "x-goog-api-key: $JULES_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{ "text": "MESSAGE_CONTENT" }' \
     "https://jules.googleapis.com/v1alpha/sessions/{sessionId}:sendMessage"
```

## Expected Output
A JSON object confirming the message was received. Jules will process the message and may update its plan.
