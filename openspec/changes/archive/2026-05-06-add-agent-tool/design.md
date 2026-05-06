## Context

AnyTools is a Next.js app with self-contained browser tools registered through `src/lib/tools.ts` and rendered under `/tools/<slug>`. Existing tools use local React state, shared `ToolLayout`, global utility classes, and client-side copy/download behavior. The Agent tool should follow that pattern and avoid introducing backend or model-provider dependencies for the first version.

## Goals / Non-Goals

**Goals:**
- Add a dedicated `/tools/agent-builder` page for composing AI agent instructions and configuration.
- Keep all user input and generated output local to the browser.
- Provide an ergonomic, structured form for common agent design fields.
- Generate both a readable prompt and a JSON-style configuration from the same source state.
- Make the tool discoverable from the existing catalog and homepage search.

**Non-Goals:**
- Running an AI model, validating prompts against a provider API, or storing agents remotely.
- Managing API keys, authentication, team sharing, or server-side persistence.
- Creating a reusable agent runtime or plugin execution framework.

## Decisions

1. Build the tool as a single client component.
   - Rationale: Current tool pages are small, self-contained React client components, and this feature only needs local state plus deterministic text generation.
   - Alternative considered: Add shared form/generator utilities. That would be premature until multiple AI workflow tools share the same shape.

2. Model the editor as explicit fields rather than one free-form textarea.
   - Rationale: Agent prompts are easier to reuse when role, objective, constraints, inputs, outputs, tools, and workflow are captured separately.
   - Alternative considered: A single Markdown editor with templates. That is faster to implement but gives less structure for JSON export and future validation.

3. Generate Markdown prompt and JSON preview on every state change.
   - Rationale: A live preview matches the existing lightweight utility style and avoids extra "generate" state.
   - Alternative considered: Require a generate button. That adds a step without protecting against expensive work because generation is just string formatting.

4. Keep tool definitions as editable multiline text for version one.
   - Rationale: It is flexible enough for users to list tool names, descriptions, and limits without building a complex nested editor.
   - Alternative considered: Dynamic rows for each tool. That can improve polish later, but multiline text is sufficient for the initial capability.

## Risks / Trade-offs

- [Risk] Users may expect the tool to call an actual AI model -> Mitigation: Title and generated content should frame the feature as an agent builder/prompt generator, not an execution environment.
- [Risk] Large generated prompts may become hard to scan on small screens -> Mitigation: Use responsive two-column layout that collapses to one column and constrain preview blocks with wrapping.
- [Risk] JSON preview may contain invalid structure if built by string concatenation -> Mitigation: Build an object in code and render it with `JSON.stringify`.
- [Risk] Clipboard API can fail in insecure or restricted browser contexts -> Mitigation: Use existing copy-button pattern and keep text selectable as a fallback.

## Migration Plan

1. Add the new page at `src/app/tools/agent-builder/page.tsx`.
2. Register the page in the "开发工具" category in `src/lib/tools.ts`.
3. Reuse existing global classes where possible; add scoped inline styles only where needed.
4. Verify TypeScript build and manually check the page at desktop and mobile widths.

Rollback is limited to removing the new page and catalog entry.

## Open Questions

- None for the first implementation.
