# Phase Planning Workflow

This guide explains the complete workflow from creating a roadmap to executing tasks.

## Overview

Dalton uses a **two-level planning structure**:

1. **Roadmap** - High-level vision with phase summaries
2. **Phase Files** - Detailed task breakdowns for each phase

## Complete Workflow

### Step 1: Create Roadmap

```bash
dalton plan
```

This creates `.dalton/roadmap.md` with:
- Project vision
- Technical overview
- Phase summaries (goals, deliverables, duration)
- Success metrics

**Example roadmap phase:**
```markdown
### Phase 2: Expand Primitives
**Goal**: Add 9 new UI components
**Duration**: 3-4 weeks
**Status**: pending

Key deliverables:
- Tooltip component with positioning
- Popover with dismiss behavior
- Portal utility for overlays
- Select and Combobox components
- Form primitives (Slider, Progress, Disclosure)
```

### Step 2: Create Phase Files

For each phase in your roadmap, create a detailed phase file:

```bash
dalton plan phase 1
dalton plan phase 2
dalton plan phase 3
```

This creates `.dalton/phases/phase_N.md` files with:
- Detailed task list
- Task IDs (p1-1, p1-2, etc.)
- Acceptance criteria
- Dependencies
- Effort estimates

**What happens:**
1. Reads roadmap Phase 2 deliverables
2. Loads `templates/PHASE_TEMPLATE.md`
3. Breaks deliverables into individual tasks
4. Assigns task IDs, types, priorities
5. Writes `.dalton/phases/phase_2.md`

**Example phase file:**
```markdown
# Phase 2: Expand Primitives

**Status**: pending
**Progress**: 0/15 tasks completed

## Tasks

### p2-1: Implement Tooltip component
**Status**: pending
**Type**: UI
**Priority**: high
**Estimated Effort**: medium
**Preferred Agent**: @svelte_pro

**Description**: Create accessible tooltip with keyboard support and positioning

**Acceptance Criteria**:
- [ ] Supports top/bottom/left/right positioning
- [ ] Keyboard accessible (Escape to dismiss)
- [ ] ARIA attributes (role="tooltip", aria-describedby)
- [ ] Show on hover and focus

**Dependencies**: p2-12 (Portal utility)

### p2-2: Implement Popover component
**Status**: pending
**Type**: UI
...
```

### Step 3: Execute Tasks

```bash
dalton work
```

This:
1. Reads `.dalton/state.json` to find next task
2. Loads task from phase file
3. Delegates to specialist agent or implements directly
4. Updates task status in phase file
5. Updates state.json with progress

### Step 4: Monitor Progress

```bash
dalton status
```

Shows:
- Current phase
- Tasks completed/total
- Next pending task

## Example Session

```bash
# 1. Create project structure
$ dalton plan
> Created .dalton/roadmap.md with 3 phases

# 2. Create detailed plans for phases
$ dalton plan phase 1
> Created .dalton/phases/phase_1.md with 8 tasks

$ dalton plan phase 2
> Created .dalton/phases/phase_2.md with 15 tasks

# 3. Check status
$ dalton status
Phase 1: Foundation - 0/8 tasks completed
Next task: p1-1 (Setup project structure)

# 4. Start working
$ dalton work
> Working on p1-1: Setup project structure
> ✓ Completed
> Next: p1-2 (Configure build system)

$ dalton work
> Working on p1-2: Configure build system
> ✓ Completed
> Next: p1-3 (Setup database)

# 5. Continue until phase complete
$ dalton status
Phase 1: Foundation - 8/8 tasks completed ✓
Phase 2: Expand Primitives - 0/15 tasks pending

# 6. Move to next phase
$ dalton work
> Starting Phase 2
> Working on p2-10: Focus ring helper
```

## File Structure Over Time

**After `dalton plan`:**
```
.dalton/
├── roadmap.md           # High-level phases
└── state.json           # {current_phase: 1, completed_tasks: [], in_progress: null}
```

**After `dalton plan phase 1`:**
```
.dalton/
├── roadmap.md
├── phases/
│   └── phase_1.md       # 8 detailed tasks
└── state.json
```

**After `dalton plan phase 2`:**
```
.dalton/
├── roadmap.md
├── phases/
│   ├── phase_1.md       # 8 tasks
│   └── phase_2.md       # 15 tasks
└── state.json
```

**After `dalton work` (completed p1-1):**
```
.dalton/
├── roadmap.md
├── phases/
│   ├── phase_1.md       # p1-1: completed, p1-2: pending, ...
│   └── phase_2.md
└── state.json           # {current_phase: 1, completed_tasks: ["p1-1"], in_progress: null}
```

## Key Concepts

### Roadmap is Planning-Level
- **Purpose**: Vision, high-level phases, overall strategy
- **Content**: Phase summaries, key deliverables, success metrics
- **Created by**: `dalton plan`
- **Updated**: Rarely (only when strategy changes)

### Phase Files are Execution-Level
- **Purpose**: Actionable task list with acceptance criteria
- **Content**: Detailed tasks (p1-1, p1-2, etc.) with all metadata
- **Created by**: `dalton plan phase N`
- **Updated**: Constantly (task status changes as work progresses)

### State is Progress-Tracking
- **Purpose**: Remember where we are
- **Content**: Current phase, completed tasks, in-progress task
- **Created by**: `dalton plan` (initial state)
- **Updated**: Every `dalton work` (as tasks complete)

## When to Create Phase Files

### Option 1: All at Once (Recommended)
```bash
dalton plan              # Create roadmap
dalton plan phase 1      # Create all phase files
dalton plan phase 2
dalton plan phase 3
dalton work              # Start executing
```

**Pros:**
- Complete visibility upfront
- All tasks defined
- Can see dependencies across phases

**Cons:**
- More upfront planning
- Later phases may change

### Option 2: Just-in-Time
```bash
dalton plan              # Create roadmap
dalton plan phase 1      # Only create Phase 1
dalton work              # Work through Phase 1
# ... Phase 1 completes ...
dalton plan phase 2      # Now create Phase 2
dalton work              # Continue
```

**Pros:**
- Less upfront work
- Can adapt later phases based on learnings
- Focus on immediate work

**Cons:**
- Can't see full project scope
- May miss cross-phase dependencies

## Updating Plans

### Add Tasks to Existing Phase

Edit `.dalton/phases/phase_2.md` directly:

```markdown
### p2-16: New task discovered
**Status**: pending
**Type**: feature
**Priority**: medium
...
```

Then run:
```bash
dalton repair    # Validates and fixes format
```

### Change Task Priority

Edit the phase file to reorder tasks or change priority field, then:
```bash
dalton repair    # Ensures format is still valid
```

### Split a Phase

If a phase gets too large:

1. Edit roadmap to add new phase
2. Run `dalton plan phase 4` to create new phase file
3. Move some tasks from `phase_3.md` to `phase_4.md`
4. Update task IDs (p3-10 becomes p4-1, etc.)
5. Update dependencies
6. Run `dalton repair`

## Common Patterns

### Research Before Implementation

For complex phases:

```bash
# Create research tasks first
dalton plan phase 2
# Edit phase_2.md to add research tasks:
#   p2-1: Research tooltip positioning approaches
#   p2-2: Research popover dismiss patterns
#   p2-3: Implement tooltip (depends on p2-1)
#   p2-4: Implement popover (depends on p2-2)
```

The @architecture_researcher agent can handle research tasks and save findings to `.dalton/research/`.

### Dependency Chains

Use the `Dependencies` field to enforce order:

```markdown
### p2-1: Create Portal utility
**Dependencies**: none

### p2-2: Implement Tooltip
**Dependencies**: p2-1

### p2-3: Implement Popover
**Dependencies**: p2-1

### p2-4: Implement Select
**Dependencies**: p2-1, p2-3
```

`dalton work` will automatically follow dependencies.

## Troubleshooting

### "No tasks found" after running dalton plan

You created the roadmap but not the phase files. Run:
```bash
dalton plan phase 1
```

### Task shows in phase file but dalton work skips it

Check dependencies - it may be blocked by an incomplete dependency.

### Want to change task order

Edit the phase file directly, reorder tasks, then run `dalton repair` to validate.

### Phase file got corrupted

Run:
```bash
dalton repair
```

This validates and fixes format issues while preserving your content.

## Best Practices

1. **Plan roadmap first** - Get high-level structure right
2. **Create phase files before starting work** - Know what you're building
3. **Keep roadmap stable** - Only update for strategic changes
4. **Update phase files freely** - Add/reorder tasks as needed
5. **Run `dalton repair` after manual edits** - Ensure format stays valid
6. **Use dependencies** - Enforce correct task ordering
7. **Break large tasks** - If a task takes >1 day, split it

## Summary

```
Roadmap → Phase Files → Execute → Complete
   ↓           ↓           ↓          ↓
 Vision    Detailed    dalton    Update
 Phases     Tasks       work      status
```

The workflow is designed to support both **upfront planning** (create all phase files) and **iterative planning** (create phases as you go).
