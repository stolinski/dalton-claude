# dalton

Streamlined project management command for Claude Code.

## Description

This command provides a natural interface for structured development tasks. It orchestrates work through the @dalton agent and specialized sub-agents.

## Usage Examples

**Initialize new project:**
```
dalton init              # Start guided project setup (recommended for new projects!)
```

**Work on tasks:**
```
dalton work              # Do next task automatically!
dalton work p1-3        # Work on specific task
dalton work on auth     # Work on task matching keywords
```

**Project planning:**
```
dalton plan                                         # Interactive planning mode
dalton plan a blog platform with comments          # Quick plan with confirmation
dalton plan from design-doc.md                     # Plan from existing doc
dalton plan phase 2                                # Create detailed phase file from roadmap
dalton plan phase 2 from specs/phase2-outline.md   # Phase from document
```

**Check progress:**
```
dalton status
dalton status phase 1
```

**Run tests:**
```
dalton test
dalton test auth components
```

**Validate and repair format:**
```
dalton repair              # Validate all .dalton files and auto-fix format issues
```

## How It Works

The command parses natural language requests and delegates to @dalton agent, which:

1. **Maintains task state** using .dalton/ structure with state.json
2. **Validates format** automatically before work (via @validator)
3. **Routes to specialists** like @svelte_pro when needed
4. **Executes implementations** using Claude Code's native tools
5. **Runs tests** to verify changes
6. **Reports progress** in clear, conversational language

## Key Improvements for Claude Code

- **Natural language** instead of JSON arguments
- **Direct tool usage** (Read, Edit, Bash) instead of complex file operations
- **Smart routing** only when specialized knowledge needed
- **Minimal markers** - just enough for tracking
- **Conversational output** instead of rigid formats

## Delegates To

- `@dalton` - Main orchestrator
- `@validator` - Format validation and repair (automatic)
- `@svelte_pro` - Svelte/SvelteKit specialist (when needed)
- `@data_impl` - Database operations (when needed)
- `@test_impl` - Test writing (when needed)