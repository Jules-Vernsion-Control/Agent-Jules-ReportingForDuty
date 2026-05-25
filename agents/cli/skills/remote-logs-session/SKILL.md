# Skill: View Session Logs
Monitor the real-time activity and thought process of an active Jules session.

## Description
Use this skill to see exactly what Jules is doing, including setup steps, plan generation, and file edits.

## Instructions
Execute the following command:
```bash
jules remote logs --session <session_id>
```
- Replace `<session_id>` with the target Session ID.

Alternatively, run `jules` without arguments to open the interactive TUI dashboard.

## Expected Output
A stream of log messages showing Jules's progress and any output from commands run in the VM.
