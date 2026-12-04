---
name: code-review
description: Use this skill to perform in-depth code reviews, pre-merge audits, PR evaluations, and diff inspections. Evaluates security, performance, correctness, type safety, error resilience, and architectural maintainability.
---

# Code Review & Pre-Merge Audit Skill

Use this skill when auditing source code, pull requests, git diffs, or reviewing new implementations against production standards.

## Audit Dimensions

Evaluate changes systematically across the following 5 core pillars:

### 1. Security & Trust Boundaries
- **Injection Attacks:** Check for SQL injection, Command Injection, XSS (unsafe innerHTML/template rendering), and Path Traversal.
- **Authentication & Authorization:** Verify permission checks precede data modification or access; ensure tenant isolation.
- **Sensitive Data & Secrets:** Verify no API keys, tokens, hardcoded secrets, or PII are logged or committed.
- **Input Sanitization & Validation:** Ensure untrusted payload parsing uses schemas (e.g., Zod, Pydantic) at all system boundaries.

### 2. Performance & Resource Efficiency
- **Database & Query Optimization:** Detect $N+1$ query patterns, missing indexes, unindexed foreign keys, or unbounded fetches.
- **Memory & Lifecycle:** Check for event listener leaks, unclosed network/database connections, or uncancelled promises/subscriptions.
- **Computational Complexity:** Identify unnecessary nested loops ($O(n^2)$), redundant cloning of large structures, or excessive re-renders in UI components.
- **Concurrency & Locks:** Ensure async calls use `Promise.all` where independent, and avoid long-held locks or thread starvation.

### 3. Correctness, Robustness & Edge Cases
- **Nullability & Type Safety:** Check for possible `undefined`/`null` dereferencing, unsafe type assertions (`as unknown as T`), or implicit type coercions.
- **Concurrency & Race Conditions:** Look for check-then-act (TOCTOU) races, stale state in closures, or non-atomic file writes.
- **Error Handling:** Ensure exceptions are caught at appropriate boundaries, logged with context, and never swallowed silently (`catch (e) {}`).
- **Edge Conditions:** Test bounds (empty lists, 0, negative values, maximum string lengths, leap years, timezone offsets).

### 4. Architecture & Clean Code
- **Single Responsibility & Cohesion:** Does each module do one cohesive job?
- **DRY vs. Over-Abstraction:** Is logic duplicated unnecessarily, or conversely, over-engineered with premature abstractions?
- **Public API & Contract Stability:** Do changes introduce breaking changes to consumers or external clients?

### 5. Test Coverage & Verifiability
- Are critical business logic paths covered with unit and integration tests?
- Are negative paths and error responses tested, not just the happy path?

---

## Review Output Format

Structure every code review output clearly:

1. **Executive Summary:** Brief assessment (e.g., "Ready with minor comments", "Needs revision", "Approved").
2. **Critical Issues (Blockers):** Security vulnerabilities, data loss risks, or major correctness bugs.
3. **Improvements & Optimizations:** Performance suggestions, clean-up, and pattern alignment.
4. **Nitpicks / Style:** Minor suggestions that do not block merging.
5. **Concrete Diff / Suggested Code:** Provide copy-pasteable replacement snippets for identified issues.
