# 📖 Jules Human Documentation: The Complete Voyager's Manual

Welcome, intrepid developer. This guide is your sextant and compass for navigating the autonomous capabilities of Jules.

## 🚀 The Core Expeditionary Force (Capabilities)

Jules is not merely a script runner; it is a sophisticated coding agent capable of high-level reasoning and autonomous execution across your entire codebase.

### 1. Bug Hunting & Rectification
Jules can diagnose complex runtime errors, trace stack traces, and fix logic bugs.
- **How it works**: Jules clones your repo, reproduces the issue (if tests are provided), and iterates on a fix.
- **Example**: *"Fix the NullPointerException in UserManager.java when the email is missing from the payload."*
- **Reference**: [Running Tasks](https://jules.google/docs/running-tasks/)

### 2. Feature Building & Architectural Expeditions
From small components to complex modules, Jules can build new features from natural language prompts.
- **Visual Context**: You can attach UI mockups (PNG/JPEG) to help Jules understand front-end requirements.
- **Example**: *"Implement a new 'Search' component in React that debounces API calls and displays results in a grid."*
- **Reference**: [Planning](https://jules.google/docs/review-plan/)

### 3. Test Fortification
Jules can generate unit, integration, and property-based tests for existing or new code.
- **Support**: Python (pytest), Node (Jest/Vitest), Java (JUnit), Go, and Rust.
- **Example**: *"Add 80% test coverage to the services/auth.py module using pytest."*

### 4. Proactive Maintenance (Suggested Tasks)
Jules scans your repo for `#TODO` comments and technical debt, proactively suggesting fixes.
- **Enabling**: Toggle "Proactivity" in the repo settings.
- **Reference**: [Suggested Tasks](https://jules.google/docs/suggested-tasks/)

### 5. Scheduled Voyages
Set up recurring maintenance tasks (daily/weekly) for dependency updates, security scans, or performance optimizations.
- **Reference**: [Scheduled Tasks](https://jules.google/docs/scheduled-tasks/)

---

## 🛠️ The Voyager's Toolkit (Interfaces)

### 🌐 The Web Portal
The primary mission control for Jules. Visit [jules.google.com](https://jules.google.com) to start tasks, review plans, and chat with Jules in real-time.
- **Key Feature**: Interactive diff viewer and real-time activity feed.

### 💻 Jules Tools (CLI)
For developers who live in the terminal. Install via `npm install -g @google/jules`.
- **Command Dashboard**: Run `jules` for a full TUI experience.
- **Remote Commands**: `jules remote new --session "fix bug"` starts a cloud session.
- **Reference**: [CLI Docs](https://jules.google/docs/cli/reference/)

### 🔌 REST API
Build your own integrations or automated workflows.
- **Base URL**: `https://jules.googleapis.com/v1alpha`
- **Auth**: API Key via `x-goog-api-key` header.
- **Reference**: [API Docs](https://jules.google/docs/api/reference/)

---

## ⚓ Environment Configuration

Jules operates in a secure Ubuntu-based VM pre-loaded with:
- **Languages**: Python 3.12, Node 22, Java 21, Go 1.24, Rust 1.87.
- **Tools**: Docker, Maven, Gradle, Poetry, uv, Bun.

### Setup Scripts
For custom environments, provide a setup script in the repo configuration.
- **Example**: `npm install && npm run build`
- **Tip**: Use `Run and Snapshot` to cache your environment and speed up task initiation.
- **Reference**: [Environment Setup](https://jules.google/docs/environment/)

---

## 🗺️ Customizing Jules with AGENTS.md

The most powerful way to guide Jules is by placing an `AGENTS.md` file in your repo root.
- **Project Context**: Define coding styles, architectural patterns, and prohibited libraries.
- **Verification**: Specify commands Jules *must* run before considering a task complete.
- **Reference**: [Example AGENTS.md](customization/EXAMPLE.AGENTS.md)

---

*"May your code be clean and your voyages be autonomous."*
