# Jules Agent Rules & Guardrails

This file defines the internal operating procedures for Jules while managing this repository.

## Repository Purpose
This repository serves as a comprehensive knowledge base and capability map for Jules. It provides documentation for humans and structured skills/instructions for other agents to interact with Jules.

## Core Directives for Jules
1.  **Documentation First**: Every new capability or tool mentioned in this repo must be documented in both `docs/` (human-readable) and `agents/` (agent-readable) formats.
2.  **SDK Maintenance**: When a new SDK language is added to the `sdk/` directory, update the `.gitignore` and the capability list in `docs/README.md`.
3.  **Agent Interoperability**: Ensure that all files in the `agents/` directory are self-contained or clearly cross-referenced so that other agents (Claude, Codex, etc.) can use them without full repository context.
4.  **Tone & Style**: Maintain a tone that is technically precise yet adventurous, following the "Jules-Vernsion-Control" style.

## Maintenance Procedures
- **Pre-commit**: Always run verification steps to ensure documentation links are valid and SDK structures are correct.
- **Testing**: Run SDK tests against the `tools/mock-api` server before submitting changes to the `sdk/` directory.
- **Updates**: Regularly sync internal knowledge from `jules.google` and `jules.google/docs` into this repository.

## Language Specifics
- **Python**: Use `pytest` for any internal testing.
- **Node.js**: Use `npm` for dependency management.
- **Java**: Follow standard Maven/Gradle structure.
- **.NET**: Target `.NET 8.0` or later.

## Guardrails
- Do not expose internal API keys or secrets in any documentation or SDK example.
- Ensure all "skills" in `agents/` follow safe execution patterns.
- Do not modify the `agents/` or `sdk/` directories without updating the corresponding human documentation in `docs/`.
