# Using Dalton with Claude Code

This document shows how the optimized Dalton system works within Claude Code.

## What Changed

### Simplified Architecture
- **Before**: 19 agents with complex routing and marker-based communication
- **After**: 1 main orchestrator (dalton) + specialized agents (svelte_pro, css_pro, data_impl, test_impl)

### Maintained Structure
- **Kept**: Phase-based planning, task IDs (p1-1, p1-2), acceptance criteria
- **Simplified**: Stored in `.dalton/` directory instead of complex planning structure
- **Direct**: Uses Claude Code's native tools instead of custom abstractions

## How It Works

### Project Structure

```
your-project/
├── .dalton/
│   ├── roadmap.md        # High-level phases
│   ├── phases/
│   │   ├── phase_1.md    # Tasks with acceptance criteria
│   │   └── phase_2.md    
│   └── state.json        # Progress tracking
└── src/                  # Your actual code
```

## Example Workflow

### 1. Planning a Project

#### From Scratch:
```
Human: dalton plan a blog platform with markdown support

Claude: I'll create a structured project plan for a blog platform.

[Creates .dalton/roadmap.md with phases]
[Generates phase files with specific tasks]

Created roadmap with 3 phases:
Phase 1: Foundation (5 tasks)
Phase 2: Core Features (4 tasks)
Phase 3: Polish (3 tasks)

Ready to start with: dalton work
```

#### From Existing Documents:
```
Human: dalton plan phase 2 from docs/api-specification.md

Claude: I'll create Phase 2 tasks based on your API specification.

[Reads docs/api-specification.md]
[Extracts endpoints and requirements]
[Creates .dalton/phases/phase_2.md]

Created Phase 2: API Implementation (6 tasks)
- p2-1: POST /api/posts - Create blog post
- p2-2: GET /api/posts - List posts with pagination  
- p2-3: PUT /api/posts/:id - Update post
- p2-4: DELETE /api/posts/:id - Soft delete
- p2-5: POST /api/posts/:id/comments - Add comment
- p2-6: GET /api/posts/:id/comments - List comments

Each task includes the acceptance criteria from your spec!
```

### 2. Working on Tasks (Auto Next Task!)

```
Human: dalton work

Claude: Starting task p1-1: Set up project structure
(Automatically selected as highest priority pending task)

[Updates task status to 'in_progress' in phase file]
[Gathers context with Grep/Glob]
[Creates project structure]

✓ Created package.json with dependencies
✓ Set up folder structure (src/, tests/, etc.)
✓ Added configuration files
✓ Tests passing
CHANGED 8

Task p1-1 completed. 
Progress: Phase 1 (1/5 tasks done)
Next task ready: p1-2 "Configure database"

Just run 'dalton work' again to continue!
```

### Continuous Flow

```
Human: dalton work

Claude: Resuming task p1-2: Configure database...

### 3. Specialized Work (Svelte Example)

```
Human: dalton work p2-3

Claude: Working on p2-3: Post display component

[Detects this needs Svelte work, delegates to @svelte_pro]

@svelte_pro: Creating blog post display component with Svelte 5...
[Uses mcp__svelte__ for latest patterns]

✓ Created src/lib/components/BlogPost.svelte
✓ Used $state rune for reactive content
✓ Added markdown rendering
✓ Implemented proper props with $props
✓ Created tests
CHANGED 3

Task p2-3 completed.
```

### 4. Checking Progress

```
Human: dalton status

Claude: Project Status:

**Current Phase**: 2 (Core Features)
**Overall Progress**: 9/13 tasks (69%)

Phase 1: Foundation ✓ (5/5 completed)
Phase 2: Core Features (4/4 in progress)
  ✓ p2-1: Blog post model
  ✓ p2-2: Markdown editor  
  ✓ p2-3: Post display component
  ⏳ p2-4: Comments system (next)

Phase 3: Polish (0/4 not started)

Next recommended task: dalton work p2-4
```

## Key Benefits

1. **Structure Without Complexity** 
   - Clear phases and tasks
   - Simple file-based tracking
   - No complex markers or orchestration

2. **Natural Claude Code Integration**
   - Direct use of Read/Write/Edit tools
   - Native Bash for testing
   - Smart context gathering with Grep/Glob

3. **Specialized When Needed**
   - Svelte expert for UI components and logic
   - CSS expert for modern styling and design systems
   - Database specialist for schema changes
   - Test expert for comprehensive coverage

4. **Maintainable**
   - Everything in one `.dalton/` directory
   - Human-readable markdown files
   - Simple JSON state tracking

## Architecture

```
dalton (orchestrator)
├── Planning (.dalton/ structure)
├── Task Management (phase files + state.json)
├── Context Gathering (Grep/Glob up to 40 files)
├── Implementation
│   ├── Direct for most tasks
│   └── Delegates when specialized:
│       ├── @svelte_pro (Svelte/SvelteKit UI components)
│       ├── @css_pro (Modern CSS styling)
│       ├── @data_impl (Database)
│       └── @test_impl (Tests)
├── Test Execution (Bash)
└── Progress Updates (file + state.json)
```

This approach gives you the structure and organization of the original Dalton system but with dramatically less complexity, making it perfect for Claude Code.