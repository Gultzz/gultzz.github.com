---
name: graphify
description: Use this skill to analyze, query, and navigate codebase knowledge graphs, AST dependency structures, module topologies, and schema relationships without token-heavy brute-force grepping.
---

# Graphify — Codebase Knowledge Graph & AST Navigation

Use this skill when exploring, mapping, refactoring, or querying complex codebases, multi-package repositories, or intricate module dependencies.

## Core Philosophy

- **Graph Traversal over Grepping:** Don't waste tokens repeatedly grepping strings across thousands of files. Parse and query the structural knowledge graph:
  - Caller $\rightarrow$ Callee relationships.
  - Type definitions $\rightarrow$ Implementations.
  - File imports $\rightarrow$ Exported symbols.
  - Database schema $\rightarrow$ ORM models $\rightarrow$ API endpoints.

---

## Workflows & Procedures

### 1. Generating or Updating the Knowledge Graph
When analyzing an unfamiliar codebase or after major structural refactors:
- Extract AST structures using language-specific parsers (TypeScript compiler API, Babel, Tree-sitter, PyCG/ast for Python).
- If `graphify` CLI or MCP is installed:
  ```bash
  uv tool run graphify analyze .
  ```
- Generate dependency topologies focusing on:
  - Entry points (`src/index`, `app/`, `main`).
  - Core domain models and entities.
  - Shared utilities and external service clients.

### 2. Dependency Navigation & Impact Analysis
Before modifying shared modules:
1. Identify all incoming edges (who imports or calls this symbol?).
2. Trace circular dependencies and isolate tight couplings.
3. Validate whether an interface change will break downstream callers across workspaces or packages.

### 3. Schema & API Mapping
- Map routes to controller actions, controllers to services, and services to database tables.
- Keep a mental or scratchpad graph model of data flow:
  `Request (HTTP/RPC)` $\rightarrow$ `Validation Schema` $\rightarrow$ `Service Handler` $\rightarrow$ `Repository/DB` $\rightarrow$ `Response DTO`.
