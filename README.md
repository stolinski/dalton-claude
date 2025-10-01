# Dalton - Structured Project Management for Claude Code

A streamlined project management system that brings structure and automatic task progression to Claude Code development.

## Overview

Dalton provides:

- **Automatic next-task selection** - Just say `dalton work` to keep progressing
- **Long-term roadmaps** that flow into detailed phases
- **Self-healing structure** - Hand-edit files and the system adapts
- **Smart delegation** to specialists (Svelte, database, tests)
- **Progress tracking** with clear status visibility

## Getting Started

### New Projects - Interactive Setup

```bash
dalton init    # Start guided project setup
```

This walks you through creating a complete project structure with phases and tasks.

### Existing Projects - Quick Start

```bash
dalton work    # Automatically does the next task!
```

This single command drives your entire project by:

1. Resuming any in-progress work
2. Or selecting the next highest-priority task
3. Or advancing to the next phase when ready

## Commands

### `dalton init`

Start a guided interactive project setup (recommended for new projects).

```
dalton init    # Interactive project initialization
```

### `dalton work [task-id]`

Execute tasks with smart auto-selection.

```
dalton work              # Do next task automatically (most common!)
dalton work p1-3        # Work on specific task if needed
dalton work --dry-run   # Preview what would be done
```

### `dalton plan [description]`

Create or update project roadmap from scratch or existing documents.

```
dalton plan                                    # Interactive planning mode
dalton plan "blog platform with comments"      # Quick plan with confirmation
dalton plan from requirements.md               # Import from document
dalton plan phase 2                           # Plan specific phase
dalton plan phase 2 from specs/api-design.md  # Phase from existing spec
```

### `dalton status`

Show project progress.

```
dalton status           # Overall progress
dalton status phase 1   # Phase-specific progress
```

### `dalton test`

Run tests for recent changes.

```
dalton test             # Test recent changes
dalton test auth        # Test specific area
```

## Project Structure

Dalton maintains a simple, self-healing structure:

```
.dalton/
├── roadmap.md      # Long-term vision and phase overview
├── phases/         # Detailed task breakdowns
│   ├── phase_1.md  # Tasks with IDs (p1-1, p1-2) and status
│   └── phase_2.md  # Each task has acceptance criteria
└── state.json      # Tracks completion and current task
```

Tasks progress through: `pending` → `in_progress` → `completed`

## Templates

Dalton uses structured templates to ensure consistency:

### Roadmap Template (`/templates/ROADMAP_TEMPLATE.md`)

- **Vision & Goals**: Overall project objectives
- **Technical Overview**: Architecture decisions
- **Phases**: 3-5 major milestones with deliverables
- **Success Metrics**: How to measure completion

### Phase Template (`/templates/PHASE_TEMPLATE.md`)

```markdown
# Phase N: Title

**Status**: planning|active|completed
**Progress**: X/Y tasks completed

### pN-1: Task description

**Type**: feature|UI|database|test|infrastructure  
**Status**: pending|in_progress|completed
**Acceptance Criteria**:

- [ ] Specific measurable outcome
      **Estimated Effort**: small|medium|large
```

### Svelte Guidelines (`/templates/SVELTE_GUIDELINES.md`)

Modern Svelte 5 patterns and best practices for UI tasks

## Architecture

```
dalton (orchestrator)
├── Planning (.dalton/ structure)
├── Task Management (phase files + state.json)
├── Context Gathering (Grep/Glob - up to 40 files)
├── Implementation
│   ├── Direct implementation for most tasks
│   └── Delegation to specialists when needed:
│       ├── @svelte_pro (Svelte/SvelteKit with MCP)
│       ├── @data_impl (Database operations)
│       └── @test_impl (Test writing)
├── Test Execution (Bash)
└── Progress Updates (markdown + JSON)
```

## Agents

- **dalton.md** - Main orchestrator that handles task execution
- **svelte_pro.md** - Svelte 5 specialist with MCP integration
- **data_impl.md** - Database and schema operations
- **test_impl.md** - Test writing specialist

## Key Features

1. **Automatic Task Flow** - Just keep typing `dalton work`
2. **Self-Healing** - Fixes issues when files are edited manually
3. **Smart Delegation** - Automatically uses the right specialist
4. **Progress Tracking** - Always know what's done and what's next
5. **Structured Freedom** - Organized but not rigid

## Agent Best Practices
