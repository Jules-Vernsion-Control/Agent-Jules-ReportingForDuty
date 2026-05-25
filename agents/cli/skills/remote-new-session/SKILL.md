# Skill: Create New Remote Session
Delegate a coding task to Jules in a specific repository.

## Description
This is the core skill for starting work with Jules. You specify the repository and the task you want Jules to perform.

## Instructions
Execute the following command:
```bash
jules remote new --repo <repo_name> --session "<prompt>"
```
- Replace `<repo_name>` with the target repository (e.g., `google-labs/jules`).
- Replace `<prompt>` with a clear, specific description of the task.

## Expected Output
A new Session ID and a link to view the session in the web UI. Jules will immediately begin cloning the repo and generating a plan.
