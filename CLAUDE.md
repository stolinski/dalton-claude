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
- **Agents** (`/agent/`): 1 orchestrator + specialists
  - `dalton.md` - Main orchestrator with auto-task selection
  - `validator.md` - Format validation and auto-repair (runs before every task)
  - **Implementers** (`*_pro.md`): Execute and build features
    - `svelte_pro.md` - Svelte/SvelteKit UI implementation
    - `css_pro.md` - Modern CSS styling and design systems
  - **Infrastructure** (`*_impl.md`): Deploy, configure, operations
    - `data_impl.md` - Database migrations and operations
    - `test_impl.md` - Test writing
  - **Researchers** (`*_researcher.md`): Analyze and document
    - `architecture_researcher.md` - Architecture analysis and design
- **Planning Structure**: `.dalton/` directory in target projects

### Key Concepts

1. **Phases**: High-level project stages derived from roadmap
2. **Tasks**: Each phase contains tasks with IDs (p1-1, p1-2, etc.)
3. **Auto-progression**: `dalton work` automatically selects next task
4. **Format Enforcement**: @validator automatically validates and repairs files before every task
   - Strict adherence to ROADMAP_TEMPLATE.md and PHASE_TEMPLATE.md
   - Auto-repair preserves content while fixing structure
   - Manual repair via `dalton repair` command

### Hybrid Architecture: Pure Dalton + Optional LangGraph

**Dalton supports two orchestration modes:**

1. **Pure Dalton (Default)** - Simple message passing with NEXT_ACTION
   - Zero dependencies beyond Claude Code
   - Emergent coordination through messages
   - File-based state (`.dalton/state.json`)
   - Perfect for 90% of use cases

2. **LangGraph Mode (Optional)** - Explicit graph-based orchestration
   - Install: `cd langgraph && bun install`
   - Use: `dalton work --graph`
   - Benefits: Parallel execution, visualization, type safety
   - For: Complex workflows, multiple research angles

**When to use each:**
- **Pure Dalton:** Most tasks, simple workflows, learning
- **LangGraph:** Parallel research, complex branching, visualization needed

**Key files:**
- `docs/LANGGRAPH_INTEGRATION.md` - Architecture and design decisions
- `docs/LANGGRAPH_USAGE.md` - Practical usage guide
- `langgraph/` - Optional orchestration layer (not required)

**No breaking changes:** Pure Dalton remains the default forever

## Primary Command

The main command is simply:

```bash
dalton work    # Automatically does the next task!
```

This single command:
- Validates format before starting (auto-repairs if needed)
- Resumes any in-progress work
- Or picks the next highest-priority pending task
- Or advances to the next phase when ready

Other commands:
- `dalton plan [description]` - Create/update roadmap and phases
- `dalton plan phase N` - Create detailed phase file from roadmap
- `dalton status` - Show current progress
- `dalton test` - Run relevant tests
- `dalton repair` - Validate and repair all .dalton files manually

## Project Structure

Dalton creates and maintains:
```
.dalton/
├── roadmap.md      # Long-term vision
├── phases/
│   ├── phase_1.md  # Tasks with status and acceptance criteria
│   └── phase_2.md
├── research/       # Research outputs from researcher agents
│   ├── p1-3-api-design.md
│   └── p2-5-auth-approach.md
└── state.json      # Progress tracking
```

## Task Flow

### Simple Tasks
1. User types `dalton work`
2. System checks for in-progress tasks
3. Or selects next pending task by priority
4. Gathers context (25-35 files)
5. Routes to specialist if needed (Svelte, DB, tests)
6. Implements and tests
7. Updates task status and state.json
8. Shows what's next

### Complex Tasks (Research-Then-Implement)
1. User types `dalton work`
2. System detects complex task needing research
3. **Phase A: Research**
   - Routes to researcher agent (e.g., @architecture_researcher)
   - Researcher analyzes codebase and best practices
   - Saves findings to `.dalton/research/[task-id]-[topic].md`
   - Delegates to implementer with NEXT_ACTION
4. **Phase B: Implementation**
   - Implementer reads research document
   - Follows recommended approach
   - Implements, tests, and completes task
   - Updates task status and state.json
5. Shows what's next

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

Dalton uses structured templates to ensure consistency across all planning files:

- `ROADMAP_TEMPLATE.md` - Project vision with phases, deliverables, and success metrics
- `PHASE_TEMPLATE.md` - Task breakdown with types, effort estimates, and dependencies
- `SVELTE_GUIDELINES.md` - Modern Svelte 5 patterns for UI implementation
- `CSS_GUIDELINES.md` - Modern CSS best practices and design systems

### Template Usage

The dalton agent MUST use these templates when creating new files:
- `dalton plan` → Uses ROADMAP_TEMPLATE.md for roadmap structure
- Phase generation → Uses PHASE_TEMPLATE.md for consistent task format
- UI tasks → Reference SVELTE_GUIDELINES.md for best practices
- CSS tasks → Reference CSS_GUIDELINES.md for styling best practices

### Task Structure (from PHASE_TEMPLATE.md)
```markdown
### p1-1: Task description
**Type**: feature|UI|database|test|infrastructure
**Status**: pending|in_progress|completed
**Acceptance Criteria**:
- [ ] Specific measurable outcome
**Estimated Effort**: small|medium|large
**Dependencies**: p1-0 (if any)
```

## MCP Tool Access

All sub-agents have access to MCP tools:
- **svelte-pro**: Uses `mcp__svelte__` for Svelte 5 documentation
- **All agents**: Can use `mcp__context7__` for library documentation
- Tools are specified in each agent's YAML frontmatter

## Local Development Setup

The project includes `.claude/settings.local.json` (gitignored) with:

### Hooks for Development
- **PostToolUse**: Reminds to update docs when agents/commands/templates change
- **SessionStart**: Shows key project files at session start  
- **UserPromptSubmit**: Tracks dalton command usage

### MCP Servers
- **svelte**: For Svelte 5 documentation access
- **context7**: For general library documentation
- **chrome-devtools**: For browser testing and error detection (when available)

These settings are local to development and not deployed with dalton-deploy.

## Chrome DevTools Integration

When chrome-devtools MCP is available, agents will:
1. Automatically verify UI changes in the browser
2. Check for console errors after implementations
3. Take screenshots to verify visual state
4. Fix any errors found before marking tasks complete

This ensures all UI work is tested in a real browser environment.

## Agent Extensibility

Dalton uses dynamic agent discovery - add new agents without modifying core code:

### Agent Types

- `*_pro.md` - **Implementers** (execute and build)
- `*_impl.md` - **Infrastructure** (deploy, configure, operate)
- `*_researcher.md` - **Researchers** (analyze, evaluate, document)

### Adding New Agents

1. Create `agent/[domain]_[type].md` (e.g., `auth_pro.md`, `security_researcher.md`)
2. Add YAML frontmatter with action-oriented description
3. Include concrete examples and tool usage
4. Test with matching task keywords

See `docs/ADDING_AGENTS.md` for complete guide.

### Research Workflow (Use Sparingly)

**Only for truly complex tasks** - most tasks should skip research and implement directly.

When research IS needed (rare):
1. Researcher analyzes → saves to `.dalton/research/`
2. Implementer reads research → executes solution

**Rule of thumb:** Research for "How should we architect this?" Direct implementation for "Build this thing."

Benefits: Separation of analysis/execution, documented decisions, reusable knowledge.

## Key Reminders for Claude Code

1. **Agents must be executable** - They DO things, not describe things
2. **This repo is for authoring** - We're writing agents/commands, not using them
3. **Don't reorganize files** - Keep them where they are
4. **Write working code** - Agents should use Read, Write, Edit, Bash, etc.
5. **Sub-agents need YAML frontmatter** - name, description, tools (optional)
6. **Agent roles are distinct** - Researchers document, implementers execute

## CRITICAL: Claude Code Agent Best Practices

### What Makes a Good Agent

1. **NOT Documentation** - Agents are instructions for Claude to execute, not descriptions of what could be done
2. **Concrete Actions** - Use actual Claude Code tools: Read(), Write(), Edit(), Bash(), etc.
3. **Show Real Commands** - Include actual bash commands, file paths, grep patterns
4. **Message Passing** - Use NEXT_ACTION directives for agent coordination, not centralized control

### Bad Agent Example (DON'T DO THIS):
```
1. Check if directory exists
2. Create necessary files  
3. Update the configuration
4. Run tests
```

### Good Agent Example (DO THIS):
```bash
# Check and create directory
if [ ! -d ".dalton" ]; then
  mkdir -p .dalton/phases
fi

# Read current state
state=$(cat .dalton/state.json)

# Find pending tasks
grep -n "Status.*pending" .dalton/phases/*.md | head -1
```

### Orchestration Patterns

**Use NEXT_ACTION for delegation:**
```
### NEXT_ACTION ###
Use the @svelte_pro subagent to implement this UI task:
Task: Create user dashboard component
Acceptance Criteria: 
- Responsive design
- Loading states
Phase File: .dalton/phases/phase_1.md
```

**Key Principles:**
- Emergent orchestration through message passing
- Each agent completes its work and tells Claude what's next
- Full context passed between agents
- Self-healing and state recovery built in

### Research Before Implementation

When creating agents:
1. Use WebSearch to find Claude Code agent examples
2. Look for patterns like NEXT_ACTION, message passing
3. Study how production agents handle state
4. Avoid pseudo-code or TypeScript examples - agents aren't code files

### Detail-First Approach

Before making changes:
1. Check what files currently exist
2. Understand the current implementation
3. Research best practices if unsure
4. Ask clarifying questions rather than assume
5. Clean up any files you create that become unnecessary

The system is designed to be simple, structured, and self-healing - perfect for Claude Code's capabilities.