---
name: headroom
description: Use this skill to optimize and compress large tool payloads, documentation scrapes, raw JSON payloads, and build traces before they enter the LLM context window using Headroom token reduction strategies.
---

# Headroom — Context Optimization & Payload Compression

Use this skill when handling bulky tool responses, scraped web pages, extensive JSON API payloads, or heavy database query outputs.

## Core Directives

1. **Intelligent Payload Pruning:**
   - Compress bulky tool results and structured responses before passing them into the model's reasoning loop.
   - For JSON objects: Strip null values, empty arrays, redundant metadata, and internal database timestamps unless specifically relevant to the task.
   - For HTML/Scraped content: Extract markdown text, headers, code snippets, and links; strip navigation menus, scripts, inline SVGs, and boilerplate footers.

2. **Headroom Proxy & Wrapper Mechanics:**
   - If `headroom` CLI or MCP is configured (`headroom_compress`, `headroom_retrieve`):
     - Route large data fetches through Headroom to automatically cache raw content on disk and return a high-density, compressed version.
     - Use targeted retrieval (`headroom_retrieve --key ...`) only for specific subsections needed during execution.
   - If Headroom is not running as a daemon, emulate its compression patterns:
     - Project JSON fields using jq-style extraction (`Select-Object`, `jq`, or Python slices) to isolate only the target fields.
     - Paginate database and API queries with strict limits (`LIMIT 20` instead of `SELECT *`).

3. **Log & Trace Compaction:**
   - Filter stack traces to the topmost application frames, omitting deep framework/runtime internals (e.g., node internal modules, python traceback glue).
   - Compress repetitive repeating logs into count summaries (e.g., `"50 identical retry notices omitted"`).
