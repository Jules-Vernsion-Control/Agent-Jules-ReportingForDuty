# 📖 Jules Human Documentation

This directory contains comprehensive guides on how to best use and interact with Jules.

## 🚀 Core Capabilities

| Capability | Description | Public Docs |
| :--- | :--- | :--- |
| **Bug Fixing** | Diagnosing runtime errors, logic bugs, and build failures. | [Running Tasks](https://jules.google/docs/running-tasks/) |
| **Feature Building** | Implementing new features based on natural language descriptions. | [Planning](https://jules.google/docs/review-plan/) |
| **Test Generation** | Writing unit, integration, and property-based tests. | [Awesome Prompts](https://github.com/google-labs-code/jules-awesome-list) |
| **Documentation** | Generating READMEs, API docs, and docstrings. | [Awesome Prompts](https://github.com/google-labs-code/jules-awesome-list) |
| **Refactoring** | Modernizing code, converting modules, and improving async logic. | [Environment Setup](https://jules.google/docs/environment/) |
| **Package Management** | Upgrading dependencies and fixing linter configurations. | [CLI Reference](https://jules.google/docs/cli/reference/) |

## 🛠️ Customization

You can tailor Jules to your specific needs by providing custom instructions and skills.

-   **[Customizing AGENTS.md](customization/EXAMPLE.AGENTS.md)**: A guide on how to write your own `AGENTS.md` to give Jules project-specific rules.
-   **Skill Development**: Learn how to create "skills" that Jules can use to interact with your specific tools.

## 💻 Interfaces

-   **Web UI**: The primary interface for starting tasks and reviewing plans at [jules.google](https://jules.google).
-   **Jules Tools (CLI)**: A powerful terminal interface for async workflows. [CLI Docs](https://jules.google/docs/cli/reference/)
-   **REST API**: Programmatic access for building custom integrations. [API Docs](https://jules.google/docs/api/reference/)

## 📝 Tips for Best Results

1.  **Be Specific**: Provide file names, function names, and expected outcomes in your prompts.
2.  **Use AGENTS.md**: Place an `AGENTS.md` file in your repo root to define coding standards and verification steps.
3.  **Review Plans**: Always check the plan Jules generates before approving code changes.
