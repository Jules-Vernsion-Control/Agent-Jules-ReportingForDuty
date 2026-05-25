# 💻 Jules CLI Skills for Agents

These skills are designed to be used by agents capable of executing bash/terminal commands.

## 🛠️ Skill: Start Remote Session
Starts a new autonomous coding task for Jules.
- **Command**: `jules remote new --repo <repo_name> --session "<prompt>"`
- **Inputs**:
    - `repo_name`: e.g., `google-labs/my-project`
    - `prompt`: Detailed description of the task.

## 🛠️ Skill: List Active Sessions
Checks the status of current and past tasks.
- **Command**: `jules remote list --session`

## 🛠️ Skill: Pull Results
Retrieves the completed work from a finished session.
- **Command**: `jules remote pull --session <session_id>`

## 🛠️ Skill: View Logs
Follows the progress of a running session.
- **Command**: `jules remote logs --session <session_id>` (if available) or `jules` (TUI).
