# EXAMPLE.AGENTS.md: The Master Guide

This file serves as a template and guide for creating your own `AGENTS.md` file. By placing a file named `AGENTS.md` in the root (or any subdirectory) of your repository, you provide Jules with specific rules and guardrails to follow.

## 📋 What to Include

### 1. Coding Standards
Tell Jules which style guides to follow or which linting tools to use.
```markdown
## Coding Standards
- Follow the Google Python Style Guide.
- All JavaScript must be linted with ESLint using the 'standard' config.
```

### 2. Verification Steps
Instruct Jules on how to verify its work before submitting a PR.
```markdown
## Verification
- Run `npm test` after any changes.
- Ensure `mypy .` passes for all Python files.
```

### 3. File Organization
Help Jules understand where things live in your repo.
```markdown
## Layout
- Source code is in `src/`.
- Unit tests must be in `tests/unit/`.
```

### 4. Custom Skills
Define specific commands or scripts Jules should use for certain tasks.
```markdown
## Skills
- To build the project, run `./scripts/build.sh`.
- To generate icons, use `node tools/icon-gen.js`.
```

## 💡 Best Practices

-   **Precedence**: Deeper `AGENTS.md` files override those in parent directories. Use this to set specific rules for sub-modules.
-   **Clarity**: Be explicit. Instead of "Fix the bug," use "Fix the NullPointerException in `UserManager.java` using the provided stack trace."
-   **Updates**: Keep your `AGENTS.md` up to date as your project evolves. Jules reads this file every time a new session starts.

---

*For more examples of how to prompt Jules effectively, check out the [Jules Awesome List](https://github.com/google-labs-code/jules-awesome-list).*
