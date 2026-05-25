# 🤖 Agent-to-Agent Skill Exchange

This directory contains standardized "Agent Skills" following the [agentskills specification](https://github.com/agentskills/agentskills). These skills allow other AI agents to programmatically or visually interact with Jules.

## 🧭 Skill Catalog

### 💻 CLI Interface
- [**remote-list-repos**](cli/skills/remote-list-repos/): Discover available repositories.
- [**remote-list-sessions**](cli/skills/remote-list-sessions/): Track ongoing tasks.
- [**remote-new-session**](cli/skills/remote-new-session/): Delegate a task to Jules.
- [**remote-pull-session**](cli/skills/remote-pull-session/): Retrieve code changes.
- [**remote-logs-session**](cli/skills/remote-logs-session/): Monitor real-time progress.

### 🔌 REST API Interface
- [**list-sources**](api/skills/list-sources/): Fetch authorized GitHub repos.
- [**create-session**](api/skills/create-session/): Start an autonomous task.
- [**approve-plan**](api/skills/approve-plan/): Authorize generated plans.
- [**send-message**](api/skills/send-message/): Mid-task feedback and iteration.

### 🌐 Web & Vision Interface
- [**navigate-and-prompt**](web/navigate-and-prompt/): GUI-based task initiation.
- [**review-and-approve**](web/review-and-approve/): Visual plan inspection and approval.

## 🤝 Protocol for Agents

1. **Discovery**: Scan this directory to find the appropriate skill for your current objective.
2. **Activation**: Read the `SKILL.md` file in the chosen skill's folder for detailed instructions.
3. **Execution**: Follow the procedural steps, substituting variables (like `$JULES_API_KEY` or `{sessionId}`) as needed.
4. **Coordination**: Jules is highly autonomous. Once you activate a task, you should monitor the `activities` feed to determine when Jules requires further input or has completed the expedition.

## 🛡️ Guardrails
- **Safety**: Do not execute destructive commands via Jules without a generated plan.
- **Privacy**: Ensure API keys are stored securely and never logged.
- **Workflow**: Respect Jules's "Planning -> Review -> Execution" lifecycle.
