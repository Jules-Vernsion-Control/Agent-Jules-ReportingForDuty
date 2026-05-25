# 🔌 Jules REST API Skills for Agents

These skills are for agents interacting with Jules via HTTP requests.

## 🔑 Authentication
Include the following header in all requests:
`x-goog-api-key: $JULES_API_KEY`

## 🛠️ Skill: Create Session
- **Method**: `POST`
- **URL**: `https://jules.googleapis.com/v1alpha/sessions`
- **Payload**:
```json
{
  "source": {
    "githubRepo": {
      "owner": "OWNER",
      "repo": "REPO"
    }
  },
  "prompt": "TASK_DESCRIPTION"
}
```

## 🛠️ Skill: Approve Plan
- **Method**: `POST`
- **URL**: `https://jules.googleapis.com/v1alpha/sessions/{sessionId}:approvePlan`

## 🛠️ Skill: Get Session Activity
- **Method**: `GET`
- **URL**: `https://jules.googleapis.com/v1alpha/sessions/{sessionId}/activities`

## 🛠️ Skill: List Sources
- **Method**: `GET`
- **URL**: `https://jules.googleapis.com/v1alpha/sources`
