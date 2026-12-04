---
name: anthropic-skills
description: Use this skill to design, author, validate, and integrate standard Agent Skills (SKILL.md, YAML frontmatter, progressive disclosure, scripts, and references) compatible with Anthropic, Claude Code, Antigravity, and other modern agent frameworks.
---

# Anthropic & Agent Skills Specification

Use this skill when authoring, modifying, or auditing Agent Skills to ensure compatibility across Anthropic Claude Code, Antigravity, Cursor, and other agent systems.

## Anatomy of an Agent Skill

A skill is a self-contained directory within a discovered skills path (e.g., `.agents/skills/<skill-name>/` or `~/.gemini/config/skills/`):

```text
skills/<skill-name>/
├── SKILL.md            # Required: Primary instruction file with YAML frontmatter
├── scripts/            # Optional: Executable automation and helper scripts
├── references/         # Optional: Deep reference documentation, manuals, API specs
├── examples/           # Optional: Working reference code or templates
└── resources/          # Optional: Assets, schemas, or static data
```

---

## 1. Frontmatter Contract (`SKILL.md`)

The `SKILL.md` file MUST begin with a clean YAML frontmatter block:

```yaml
---
name: your-skill-name
description: Clear, 3rd-person description of what the skill does and when the agent should trigger it.
---
```

### Frontmatter Rules:
- **`name`**: Lowercase alphanumeric string with hyphens (`[a-z0-9-]+`). Must match the directory name.
- **`description`**: The most critical field. The agent evaluates this to decide whether to activate the skill dynamically. Use concise third-person phrasing stating **what** it does and **when** it triggers.
- Keep the frontmatter lean to preserve metadata scan speed.

---

## 2. Progressive Disclosure Architecture

To prevent token waste and context pollution:
- **Core Instructions in `SKILL.md`:** Keep the main instruction file focused on procedures, execution flow, and decisions.
- **Offload Heavy Docs to `references/`:** Store large API definitions, detailed manuals, and checklists in `references/*.md` and link to them using relative Markdown links (`[API Details](./references/api.md)`). The agent will only read those files when specifically required.
- **Offload Repetitive Tasks to `scripts/`:** Store repeatable automation scripts in `scripts/` and instruct the agent to run them directly rather than generating code from scratch.

---

## 3. Authoring Best Practices

1. **Deterministic Steps:** Number procedures sequentially ($1, 2, 3$).
2. **Verification Gates:** Include clear instructions on how the agent verifies whether a step succeeded (e.g., checking exit codes, grep for output, verifying created files).
3. **No Redundancy:** Do not repeat general programming knowledge the agent already possesses; focus strictly on project-specific rules, edge cases, and runbooks.
