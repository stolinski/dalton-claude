# Project Instructions for Claude Code

This project uses Dalton for task management and specialized agents for implementation.

## Dalton Agents

This project has access to specialized agents via the Task tool:

- **svelte-pro** - Svelte 5 components and SvelteKit pages
- **css-pro** - Modern CSS styling and design systems
- **data-impl** - Database migrations and schemas
- **test-impl** - Test writing with browser verification

## When to Invoke Agents

**CRITICAL: Use the Task tool immediately when you see these patterns:**

### Svelte Work
User says: "Create a component", "Build a page", "Add a Svelte route"
```javascript
Task(
  subagent_type: "svelte-pro",
  description: "Brief task description",
  prompt: "Detailed requirements with acceptance criteria"
)
```

### CSS/Styling Work
User says: "Style this", "Add CSS for", "Create a design system"
```javascript
Task(
  subagent_type: "css-pro",
  description: "Brief task description",
  prompt: "Styling requirements with modern CSS patterns"
)
```

### Database Work
User says: "Create a migration", "Update schema", "Add a table"
```javascript
Task(
  subagent_type: "data-impl",
  description: "Brief task description",
  prompt: "Database changes with migration details"
)
```

### Testing Work
User says: "Write tests", "Add test coverage", "Test this feature"
```javascript
Task(
  subagent_type: "test-impl",
  description: "Brief task description",
  prompt: "What to test with acceptance criteria"
)
```

## Trigger Keywords

**Recognize these and use Task tool:**

- **svelte-pro**: "component", "Svelte", "page", "route", "$state", "runes"
- **css-pro**: "style", "CSS", "design system", "theme", "layout", "responsive"
- **data-impl**: "migration", "schema", "database", "SQL", "Prisma", "Drizzle"
- **test-impl**: "test", "spec", "coverage", "e2e", "integration"

## Important Notes

- Do NOT use @ mentions to invoke agents
- Just call the Task tool directly when patterns match
- Agents will handle their specialized work and report back
- Each agent has access to MCP tools (svelte, context7, chrome-devtools)
