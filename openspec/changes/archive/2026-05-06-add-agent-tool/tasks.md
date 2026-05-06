## 1. Page Setup

- [x] 1.1 Create `src/app/tools/agent-builder/page.tsx` as a client component using `ToolLayout`.
- [x] 1.2 Define local state for agent name, role, objective, constraints, expected inputs, expected outputs, workflow steps, and available tools.
- [x] 1.3 Add helper data for empty defaults and a coherent sample agent.

## 2. Generator Behavior

- [x] 2.1 Build a deterministic Markdown prompt generator from the current form state.
- [x] 2.2 Build a JSON configuration object from the current form state and render it with `JSON.stringify`.
- [x] 2.3 Ensure prompt and configuration previews update live when fields change.

## 3. User Actions

- [x] 3.1 Add copy actions for the generated prompt and generated configuration.
- [x] 3.2 Add an example action that populates all fields with sample content.
- [x] 3.3 Add a reset action that clears editable fields back to defaults.

## 4. Catalog Integration

- [x] 4.1 Register the Agent builder in `src/lib/tools.ts` under the developer tools category.
- [x] 4.2 Ensure the catalog entry has a Chinese name, concise description, icon, and `/tools/agent-builder` path.

## 5. Verification

- [x] 5.1 Run the project build or type-checking command available in the repo.
- [x] 5.2 Manually verify the page renders, fields update previews, copy actions are wired, and the homepage catalog can find the new tool.
- [x] 5.3 Check the Agent builder layout at desktop and mobile widths for readable inputs and preview content.
