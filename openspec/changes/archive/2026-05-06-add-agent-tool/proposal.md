## Why

AnyTools already includes developer-focused utilities, but it does not yet provide a focused workspace for designing AI agent behavior. Adding an Agent tool gives users a practical way to turn rough agent ideas into structured instructions, tool definitions, and copy-ready output without leaving the browser.

## What Changes

- Add a new "AI Agent 构建器" tool page under `/tools/agent-builder`.
- Let users enter an agent name, role, objective, constraints, expected inputs/outputs, workflow steps, and available tools.
- Generate a structured agent prompt and JSON-style configuration preview from the entered fields.
- Provide quick actions to copy generated prompt/config and reset or load a useful example.
- Register the tool in the existing developer tools catalog so it appears in search and category browsing.

## Capabilities

### New Capabilities
- `agent-tool`: Defines the browser-based AI Agent builder experience, including inputs, generated outputs, copy behavior, and catalog discoverability.

### Modified Capabilities

None.

## Impact

- Affected code: `src/app/tools/agent-builder/page.tsx`, `src/lib/tools.ts`, and any small shared styling needed for the page.
- APIs/dependencies: No backend API, external model API, or new runtime dependency is required for the initial version.
- Systems: The tool runs entirely client-side and follows existing AnyTools page/layout conventions.
