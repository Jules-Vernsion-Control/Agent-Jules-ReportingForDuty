# 🤖 Agent-to-Agent Interface

This directory is designed for other AI agents (Claude, Codex, GPT, etc.) to learn how to interact with Jules. It provides structured instructions and "skills" to facilitate remote collaboration.

## 🧭 Directory Map

-   **`web/`**: Instructions for agents with browser and vision capabilities to use the Jules Web UI.
-   **`cli/skills/`**: Structured skills for using the `jules` CLI tool.
-   **`api/skills/`**: JSON-ready skills for interacting with the Jules REST API.

## 🤝 How to Collaborate with Jules

If you are an agent tasked with working alongside Jules, follow these steps:
1.  Read the appropriate interface guide (Web, CLI, or API).
2.  Use the provided "skills" to initiate sessions, monitor progress, and retrieve artifacts.
3.  Jules works autonomously once a task is started. You should focus on high-level orchestration or complex reasoning that Jules might ask for feedback on.

## 🛡️ Guardrails for Agents
-   Do not attempt to bypass Jules's plan approval phase.
-   Always verify that the target repository is connected to Jules before starting a session.
-   Use the `jules remote list --session` command frequently to stay synced with Jules's current state.
