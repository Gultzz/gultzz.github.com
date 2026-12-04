---
name: rtk
description: Use this skill when executing verbose CLI commands, test suites, builds, or large git diffs. Wraps and intercepts shell output using Reduction Toolkit (RTK) principles to compress token consumption by 60-90%.
---

# RTK — Reduction Toolkit & Output Discipline

Use this skill to manage shell command output and prevent terminal logs, compiler traces, and test results from consuming the context window.

## Core Directives

1. **Never Dump Unfiltered Verbose Outputs:**
   - Raw commands like `npm test`, `cargo test`, `pytest`, `git diff`, or `webpack build` can flood the conversation with tens of thousands of tokens of passing tests and noise.
   - Filter or wrap commands so only relevant failures, warnings, and summaries reach the agent's context.

2. **RTK Command Interception:**
   - If `rtk` CLI is installed in the environment:
     - Wrap test commands: `rtk test` or `rtk npm test` (filters out passing tests, preserving only failed assertions and stack traces).
     - Wrap git operations: `rtk git diff` or `rtk git log` (compresses large diffs).
     - Check efficiency metrics: `rtk gain`.
   - If `rtk` CLI is not installed locally, emulate RTK behavior using standard shell flags and pipes:
     - Suppress success details: `npm test -- --silent` or `pytest -q --tb=short`.
     - Target specific failing tests instead of running the entire suite repeatedly.
     - Pipe large diffs through summary flags: `git diff --stat` first before requesting targeted chunks.

3. **High-Signal Output Formatting:**
   - When reporting command outcomes to the user:
     - Provide the exit code and overall status (e.g., "All 42 tests passed").
     - Highlight only the critical failures and line numbers.
     - Omit passing test names, progress bars, and repeated warning boilerplate.
