# 🗺️ Jules Capabilities: The Grand Compendium

This document serves as the exhaustive list of every tool, feature, and capability in Jules's arsenal, reflecting the latest advancements from the frontier of autonomous development.

## 🧠 Core Intelligence & Models
Jules is powered by the latest **Gemini** models, providing deep reasoning and fast execution.
-   **Gemini 3.1 Pro**: The flagship model for complex problem-solving and architectural changes (Google AI Pro/Ultra).
-   **Gemini 3 Flash**: The high-speed baseline model for all users, delivering rapid responses and reliable execution.
-   **Planning Critic**: A secondary agent that rigorously reviews and refines every auto-approved plan, reducing failure rates by nearly 10%.
-   **Agentic Memory**: Jules learns your preferences, project nuances, and established patterns over time to provide better results with less guidance.

## 🛠️ Autonomous Coding Capabilities
-   **Bug Hunting & CI Fixer**: Jules autonomously fixes bugs and even detects CI failures in its own PRs, resubmitting fixes without manual intervention.
-   **Feature Building & Multi-file Edits**: Building complex features across multiple files, with integrated support for UI mockups (vision context).
-   **Performance Optimizations**: Jules proactively identifies and suggests fixes for bottlenecks and inefficiencies in your code.
-   **#TODO Resolution**: Jules scans your repo for `#TODO` comments and turns them into active, approved solutions.
-   **Proactive Suggestions**: When enabled, Jules continuously monitors your repo for technical debt and improvement areas.

## ⚓ Environment & Runtime
-   **Secure VM Isolation**: Every task runs in a fresh 20GB Ubuntu VM.
-   **Pre-loaded Toolchains**: Python 3.12, Node 22, Java 21, Go 1.24, Rust 1.87, Bun, Docker, and more.
-   **Environment Snapshots**: Cache your setup scripts (e.g., `npm install`) to speed up subsequent tasks.
-   **Environment Variables**: Provide Jules with the secrets or configs it needs at the repository level.

## 🌐 External Integrations
-   **MCP (Model Context Protocol)**: Direct integration with services like Linear, Stitch, Neon, Tinybird, Context7, and Supabase.
-   **Render**: Automated build failure analysis and recovery for Render deployments.
-   **GitHub Integration**:
    *   **Label Activation**: Add the `jules` label to any issue to summon Jules.
    *   **PR Feedback**: Jules reads and responds to comments on pull requests (@mention Jules for reactive mode).
    *   **Commit Authoring**: Choose between Jules, Co-authored, or User-only attribution modes.

## 🔌 Advanced API & CLI Features
-   **Repoless Sessions**: Spawn an ephemeral cloud dev environment without a pre-existing repository for instant ideation.
-   **File Outputs**: Retrieve the entire session change set in a standardized git patch format.
-   **Activity Filters**: Use timestamp-based filters to efficiently track session events.
-   **Parallel Execution**: Use the `--parallel` flag in the CLI to get up to 5 simultaneous task suggestions for a single prompt.

## 👁️ Visual & Interactive Tools
-   **Frontend Verification**: Jules uses Playwright to render your web app and send back screenshots of its changes.
-   **Side-by-Side Diffs**: High-fidelity code review in both the Web UI and the CLI TUI.
-   **Interactive Planning**: Brainstorm with Jules before a single line of code is written to refine the mission parameters.

---

*"Charting the course of autonomous development, one commit at a time."*
