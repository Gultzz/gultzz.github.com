---
name: context-model
description: Use this skill for context engineering, context window hygiene, and token management during long-running or complex agent workflows. Prevents context degradation and memory thrashing.
---

# Context Model — Context Engineering & Memory Discipline

Use this skill to optimize how state, documentation, and session history are managed across the agent's context window.

## Principles of Context Engineering

1. **High-Signal Tokens Only:**
   - Every token occupying context should either be an active user requirement, critical codebase constraint, or immediate plan step.
   - Avoid dumping full multi-megabyte files into the main conversation thread when a 10-line excerpt or AST summary suffices.

2. **Progressive Disclosure & On-Demand Retrieval:**
   - Keep system rules and skills minimal until triggered.
   - Load deep documentation, schema definitions, or API reference files only at the moment they are actively needed for implementation.
   - Once a subtask is complete, synthesize the takeaway rather than accumulating raw payload history.

3. **Subagent Delegation for Token Heavy Work:**
   - Delegate heavy exploration, broad searches, or multi-page documentation reads to specialized subagents (`research` or background tasks).
   - Have the subagent return concise, actionable answers back to the coordinator agent, protecting the main context window from noise.

4. **Context Compaction Strategy:**
   - When a conversation history becomes deep, proactively summarize completed phases and discard intermediate failed attempts.
   - Recommend using `/compact` when the conversation history is extensive.

5. **Scratchpad Discipline:**
   - Use persistent scratch files (`scratch/`) for intermediate calculations, complex refactoring plans, and working notes instead of keeping them in transient chat messages.
