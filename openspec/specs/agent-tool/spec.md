# agent-tool Specification

## Purpose
TBD - created by archiving change add-agent-tool. Update Purpose after archive.
## Requirements
### Requirement: Agent builder page
The system SHALL provide an AI Agent builder tool at `/tools/agent-builder`.

#### Scenario: User opens the agent builder
- **WHEN** a user navigates to `/tools/agent-builder`
- **THEN** the system displays an Agent builder page using the shared tool layout with a clear title and description

### Requirement: Agent input fields
The system SHALL let users edit structured fields for agent name, role, objective, constraints, expected inputs, expected outputs, workflow steps, and available tools.

#### Scenario: User edits agent details
- **WHEN** a user changes any agent input field
- **THEN** the system updates the stored page state for that field without requiring navigation or page reload

### Requirement: Prompt preview generation
The system SHALL generate a readable prompt preview from the current agent fields.

#### Scenario: Prompt reflects current fields
- **WHEN** a user edits an agent field
- **THEN** the prompt preview includes the updated field value in a structured prompt format

### Requirement: Configuration preview generation
The system SHALL generate a JSON-style configuration preview from the current agent fields.

#### Scenario: Configuration reflects current fields
- **WHEN** a user edits an agent field
- **THEN** the configuration preview displays valid JSON generated from the current field values

### Requirement: Copy actions
The system SHALL provide copy actions for the generated prompt and generated configuration.

#### Scenario: User copies generated content
- **WHEN** a user activates the copy action for the prompt or configuration
- **THEN** the system attempts to write the selected generated content to the clipboard

### Requirement: Example and reset actions
The system SHALL provide actions to load a useful example and reset the form to an empty starting state.

#### Scenario: User loads example content
- **WHEN** a user activates the example action
- **THEN** the system populates the agent fields with a coherent sample agent

#### Scenario: User resets the form
- **WHEN** a user activates the reset action
- **THEN** the system clears editable agent fields back to the default empty state

### Requirement: Catalog discoverability
The system SHALL register the Agent builder in the existing tools catalog.

#### Scenario: User searches or browses developer tools
- **WHEN** the home page renders the tools catalog
- **THEN** the Agent builder appears in the developer tools category and can be found by matching its name or description

