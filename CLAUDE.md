# CLAUDE.md

This file helps Claude Code understand and work effectively with the Dalton repository.

## CRITICAL: What This Repo Is

**This is a collection of Claude Code agents and commands being AUTHORED, not deployed.**
- We are WRITING agents here, not using them
- Don't create `.claude/` directories or move files around
- These are WORKING AGENTS that execute tasks, NOT documentation

## Project Overview

**Dalton** is a streamlined project management system optimized for Claude Code that provides:
- Automatic task progression with `dalton work`
- Long-term roadmaps that flow into detailed phases
- Self-healing structure that adapts to manual edits
- Smart delegation to specialist agents

## Simplified Architecture

### Core Components

- **Commands** (`/command/dalton.md`): Single unified command interface
- **Agents** (`/agent/`): 1 orchestrator + 3 specialists
  - `dalton.md` - Main orchestrator with auto-task selection
  - `svelte_pro.md` - Svelte/SvelteKit specialist with MCP
  - `data_impl.md` - Database operations
  - `test_impl.md` - Test writing
- **Planning Structure**: Simple `.dalton/` directory in target projects

### Key Concepts

1. **Phases**: High-level project stages derived from roadmap
2. **Tasks**: Each phase contains tasks with IDs (p1-1, p1-2, etc.)
3. **Auto-progression**: `dalton work` automatically selects next task
4. **Self-healing**: System repairs issues when files are edited manually

## Primary Command

The main command is simply:

```bash
dalton work    # Automatically does the next task!
```

This single command:
- Resumes any in-progress work
- Or picks the next highest-priority pending task
- Or advances to the next phase when ready

Other commands:
- `dalton plan [description]` - Create/update roadmap and phases
- `dalton status` - Show current progress
- `dalton test` - Run relevant tests

## Project Structure

Dalton creates and maintains:
```
.dalton/
├── roadmap.md      # Long-term vision
├── phases/         
│   ├── phase_1.md  # Tasks with status and acceptance criteria
│   └── phase_2.md  
└── state.json      # Progress tracking
```

## Task Flow

1. User types `dalton work`
2. System checks for in-progress tasks
3. Or selects next pending task by priority
4. Gathers context (up to 40 files)
5. Routes to specialist if needed (Svelte, DB, tests)
6. Implements and tests
7. Updates task status and state.json
8. Shows what's next

## Important Features

1. **No complex markers**: Just `CHANGED <n>` and `COMPLETE` when needed
2. **Natural language**: Conversational responses, not rigid formats
3. **Direct tool usage**: Uses Claude Code's native Read, Edit, Bash, etc.
4. **Smart routing**: Only delegates when specialized knowledge needed
5. **Progress tracking**: Clear visibility of what's done and what's next

## Working with Dalton

When using Dalton:
1. Start with `dalton plan` to create a roadmap
2. Use `dalton work` repeatedly to progress through tasks
3. Check `dalton status` anytime to see where you are
4. Edit `.dalton/` files manually if needed - system will adapt

## Templates

- `ROADMAP_TEMPLATE.md` - For consistent long-term planning
- `PHASE_TEMPLATE.md` - For structured phase breakdowns
- `SVELTE_GUIDELINES.md` - For Svelte best practices

## MCP Tool Access

All sub-agents have access to MCP tools:
- **svelte-pro**: Uses `mcp__svelte-llm__` for Svelte 5 documentation
- **All agents**: Can use `mcp__context7__` for library documentation
- Tools are specified in each agent's YAML frontmatter

## Hooks Configuration

The system includes hooks (`.claude/settings.json`) for:
- **SessionStart**: Shows current Dalton state when starting
- **PreToolUse**: Logs all Bash commands to `~/.claude/dalton-commands.log`
- **PostToolUse**: Tracks file modifications to `~/.claude/dalton-changes.log`
- **UserPromptSubmit**: Logs Dalton commands to `~/.claude/dalton-usage.log`

## Key Reminders for Claude Code

1. **Agents must be executable** - They DO things, not describe things
2. **This repo is for authoring** - We're writing agents/commands, not using them
3. **Don't reorganize files** - Keep them where they are
4. **Write working code** - Agents should use Read, Write, Edit, Bash, etc.
5. **Sub-agents need YAML frontmatter** - name, description, tools (optional)

The system is designed to be simple, structured, and self-healing - perfect for Claude Code's capabilities.