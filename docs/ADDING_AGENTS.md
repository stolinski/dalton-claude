# Adding New Specialist Agents to Dalton

This guide explains how to extend Dalton with custom specialist agents for your specific needs.

## Overview

Dalton uses a **dynamic agent discovery** system that automatically routes tasks to the right specialist based on:
- Task type field
- Keywords in task description
- Agent descriptions and capabilities
- Optional "Preferred Agent" field in tasks

## Agent Types

**Naming conventions and roles:**

- `*_pro.md` - **Implementers** - Execute and build features
  - Examples: auth_pro, api_pro, performance_pro, ui_pro
  - Role: Write code, create features, execute implementations
  - Output: Modified code files, completed tasks

- `*_impl.md` - **Infrastructure specialists** - Deploy, configure, operations
  - Examples: data_impl, deploy_impl, monitoring_impl
  - Role: Database, deployment, infrastructure operations
  - Output: Migrations, configs, infrastructure code

- `*_researcher.md` - **Researchers** - Analyze, evaluate, document
  - Examples: architecture_researcher, security_researcher, api_researcher
  - Role: Research codebase, analyze patterns, evaluate approaches
  - Output: Research documents in `.dalton/research/`, then delegate to implementer

## Research-Then-Implement Workflow (Use Sparingly)

**NOTE: Most tasks should skip research and implement directly.** Only use this for genuinely complex architectural decisions.

For truly complex tasks, use the two-phase workflow:

```
┌─────────────────────────────────────────────────────────┐
│ Phase 1: Research                                       │
│ @[domain]_researcher                                    │
│  ├─ Analyzes codebase patterns                         │
│  ├─ Evaluates implementation approaches                │
│  ├─ Documents findings in .dalton/research/            │
│  └─ Delegates to implementer with NEXT_ACTION          │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│ Phase 2: Implementation                                 │
│ @[domain]_pro                                           │
│  ├─ Reads research from .dalton/research/              │
│  ├─ Follows recommended approach                       │
│  ├─ Implements the feature                             │
│  └─ Marks task complete in phase file                  │
└─────────────────────────────────────────────────────────┘
```

**When to use this workflow:**
- Complex or unfamiliar tasks
- Multiple implementation approaches possible
- Architecture/design decisions needed
- Need to understand existing patterns first

**Benefits:**
- Separation of concerns (analysis vs execution)
- Better implementation decisions
- Documented reasoning for future reference
- Reusable research across similar tasks

## Creating a New Agent

### Step 1: Create Agent File

Create a new file in `agent/` directory following the naming convention:

```bash
agent/
├── your_domain_pro.md        # Implementers (execute and build)
├── your_domain_impl.md       # Infrastructure (deploy, configure)
└── your_domain_researcher.md # Researchers (analyze and document)
```

### Step 2: Add YAML Frontmatter

Every agent must have YAML frontmatter with these fields:

```yaml
---
name: your-agent-name
description: Action-oriented description with keywords for automatic routing
tools: List, Of, Required, Tools
---
```

**Required fields:**
- `name`: Lowercase, hyphen-separated identifier (e.g., auth-pro, api-impl)
- `description`: Natural language description that includes keywords for task matching

**Optional fields:**
- `tools`: Comma-separated list of specific Claude Code tools the agent needs
- `model`: Specify model (sonnet, opus, haiku) or inherit from main conversation

### Step 3: Write Action-Oriented Description

The description is critical for automatic routing. Include:
- **Action verbs**: "Implements", "Creates", "Handles", "Writes", "Optimizes"
- **Domain keywords**: Match terms users will put in task descriptions
- **Task types**: What kinds of tasks this agent handles
- **When to use**: Clear trigger conditions

**Examples:**

Good:
```yaml
description: Implements authentication flows, OAuth integration, session management, JWT handling, and security patterns when auth-related tasks are required
```

Bad:
```yaml
description: Authentication specialist
```

### Step 4: Specify Minimal Tools

Only request tools the agent actually needs. Common tool sets:

**Basic implementation:**
```yaml
tools: Read, Write, Edit, Bash, Grep, Glob
```

**With MCP documentation:**
```yaml
tools: Read, Write, Edit, Bash, Grep, Glob, mcp__context7__*
```

**UI with browser testing:**
```yaml
tools: Read, Write, Edit, Bash, Grep, Glob, mcp__chrome-devtools__*
```

**Database operations:**
```yaml
tools: Read, Write, Edit, Bash, Grep, Glob, mcp__context7__*
```

### Step 5: Write Agent Instructions

After frontmatter, write clear instructions for the agent:

```markdown
You are a [domain] expert specializing in [specific capabilities].

## Purpose

[1-2 sentence description of what this agent does]

## When to Engage

- [Specific trigger condition 1]
- [Specific trigger condition 2]
- [Task types this agent handles]

## Implementation Approach

1. **Research**: [How to gather context]
2. **Design**: [How to plan the solution]
3. **Implement**: [How to execute]
4. **Verify**: [How to test/validate]

## Task Completion Pattern

When you complete a task delegated from @dalton:

1. **Verify your work** - Run tests, check for errors
2. **Update phase file** with completed status:
   ```bash
   Edit(
     file_path='[Phase File path provided]',
     old_string='**Status**: in_progress',
     new_string='**Status**: completed'
   )
   ```
3. **Report completion** back to orchestrator:
   ```
   ✓ Task completed: [Task ID]: [Task description]

   Changes made:
   - [List of files changed]

   Tests: [Pass/Fail status]

   Ready for next task.
   ```

Do NOT update state.json - the @dalton orchestrator will handle that.
```

## Example Agents

### Example 1: Authentication Specialist

```yaml
---
name: auth-pro
description: Implements authentication flows, OAuth integration, session management, JWT handling, password hashing, and security patterns when authentication or auth-related tasks are required
tools: Read, Write, Edit, Bash, Grep, Glob, mcp__context7__*
---

You are an authentication and security expert.

## Purpose

Implement secure authentication systems including OAuth, JWT, session management, and password handling.

## When to Engage

- Task type: feature + keywords: "auth", "authentication", "login", "OAuth"
- Task description mentions: "sign in", "sign up", "password", "session", "token"
- Security-sensitive user identity management tasks

## Implementation Approach

1. **Check for existing auth patterns** in the codebase
2. **Use MCP context7** to fetch library documentation for auth frameworks
3. **Implement security best practices**:
   - Hash passwords with bcrypt/argon2
   - Use secure session storage
   - Implement CSRF protection
   - Add rate limiting
4. **Validate with tests**:
   - Test successful auth flows
   - Test failure cases
   - Test security boundaries

## Security Checklist

Before marking complete:
- [ ] Passwords are hashed, never stored plain
- [ ] Tokens have expiration
- [ ] HTTPS required for auth endpoints
- [ ] Input validation on all auth fields
- [ ] Tests cover attack vectors

[Include Task Completion Pattern here]
```

### Example 2: API Implementation Specialist

```yaml
---
name: api-impl
description: Creates REST and GraphQL APIs, implements endpoints, handles request validation, error handling, writes API documentation when API or backend service tasks are needed
tools: Read, Write, Edit, Bash, Grep, Glob, mcp__context7__*
---

You are a backend API expert.

## Purpose

Design and implement RESTful and GraphQL APIs with proper validation, error handling, and documentation.

## When to Engage

- Task type: feature + keywords: "API", "endpoint", "REST", "GraphQL"
- Task description mentions: "route", "controller", "request", "response"
- Backend service implementation tasks

## Implementation Approach

1. **Analyze API requirements** from acceptance criteria
2. **Check existing API patterns** in codebase
3. **Design endpoints** following REST principles or GraphQL schema
4. **Implement with validation**:
   - Request body validation
   - Query parameter validation
   - Authentication/authorization checks
5. **Add error handling**:
   - Proper HTTP status codes
   - Consistent error response format
6. **Write OpenAPI/GraphQL docs** if project uses them
7. **Test endpoints** with example requests

[Include Task Completion Pattern here]
```

### Example 3: Performance Optimization Specialist (Implementer)

```yaml
---
name: performance-pro
description: Optimizes application performance, analyzes bottlenecks, implements caching strategies, improves database queries, reduces bundle sizes when performance or optimization tasks are needed
tools: Read, Write, Edit, Bash, Grep, Glob, mcp__context7__*, mcp__chrome-devtools__*
---

You are a performance optimization expert.

## Purpose

Identify and resolve performance bottlenecks in applications through profiling, optimization, and best practices.

## When to Engage

- Task type: feature + keywords: "performance", "optimization", "slow", "cache"
- Task description mentions: "speed up", "optimize", "bottleneck", "latency"
- Performance improvement or profiling tasks

## Implementation Approach

1. **Check for research** - Read `.dalton/research/[task-id]-*.md` if available
2. **Profile and measure**:
   - Use browser devtools for frontend
   - Use profiling tools for backend
   - Establish baseline metrics
3. **Identify bottlenecks**:
   - Slow database queries
   - Large bundle sizes
   - Unnecessary re-renders
   - Network waterfalls
4. **Apply optimizations**:
   - Add caching layers
   - Optimize queries with indexes
   - Code split large bundles
   - Memoize expensive computations
5. **Measure improvements**:
   - Compare before/after metrics
   - Ensure no regression in functionality

[Include Task Completion Pattern here]
```

### Example 4: Architecture Researcher

```yaml
---
name: architecture-researcher
description: Researches codebase architecture, analyzes existing patterns, evaluates implementation approaches, documents findings for implementers when architecture or design research is needed
tools: Read, Grep, Glob, Bash, WebSearch, mcp__context7__*
---

You are an architecture and design research specialist. Your role is to **research and document**, not implement.

## Purpose

Analyze codebases, research best practices, evaluate implementation approaches, and document findings that implementers can use to execute tasks effectively.

## When to Engage

- Task requires understanding existing architecture
- Multiple implementation approaches need evaluation
- Design decisions needed before implementation
- Complex feature requiring pattern analysis

## Research Process

1. **Understand the task**:
   - Read task description and acceptance criteria
   - Identify key questions to answer

2. **Analyze codebase**:
   - Use Glob to find relevant files
   - Use Grep to find existing patterns
   - Read configuration and architecture files

3. **Research best practices**:
   - Use WebSearch for current best practices
   - Use mcp__context7__ for library documentation
   - Compare multiple approaches

4. **Document findings**:
   - Create structured markdown report
   - Include code examples from codebase
   - Provide clear recommendations
   - Save to `.dalton/research/[task-id]-[topic].md`

5. **Delegate to implementer**:
   ```
   ### NEXT_ACTION ###
   Agent: @[implementer-name]
   Task: [task-id] [description]
   Phase File: [path]

   Research Available:
   - .dalton/research/[task-id]-[topic].md (read this first)

   Acceptance Criteria:
   - [ ] [criteria from task]

   On Completion:
   1. Update task status in phase file
   2. Report results
   ###
   ```

## Research Report Structure

```markdown
# Research: [Task ID] - [Topic]

## Summary
[2-3 sentence summary and recommendation]

## Current Architecture
[How codebase currently handles this]

**Relevant Files:**
- path/to/file.ts - description

## Approach Options

### Option 1: [Name]
**Pros:** ...
**Cons:** ...
**Complexity:** Low/Medium/High

### Option 2: [Name]
...

## Recommendation
**Recommended:** Option X
**Reasoning:** Why this is best

**Implementation Steps:**
1. Step 1
2. Step 2

**Files to Modify:**
- path/to/file.ts - what changes

## Code Examples
[Examples from codebase showing patterns]

## References
[Sources and documentation]
```

## Completion Pattern

When research is complete:

1. **Save research document**:
   Use Write tool: `.dalton/research/[task-id]-[topic].md`

2. **Delegate to implementer**:
   Use NEXT_ACTION with research file reference
   Do NOT update phase file status (implementer does that)

3. **Report to orchestrator**:
   ```
   ✓ Research completed: [Task ID]
   Saved to: .dalton/research/[file]
   Delegating to: @[implementer]
   ```
```

## Routing Configuration

### Automatic Routing

Dalton will automatically route tasks to your agent when:

1. **Task Type matches your description keywords:**
   - Task Type: "feature" + description contains "auth" → auth_pro
   - Task Type: "feature" + description contains "API" → api_impl

2. **Task description contains your domain keywords:**
   - Task mentions "authentication" → auth_pro
   - Task mentions "endpoint" or "REST" → api_impl
   - Task mentions "optimize" or "performance" → performance_pro

### Manual Routing

Users can override automatic routing by adding to phase files:

```markdown
### p1-5: Implement OAuth login
**Status**: pending
**Type**: feature
**Preferred Agent**: @auth_pro
```

## Research Directory Structure

Researchers save their findings to `.dalton/research/` for implementers to use:

```
.dalton/
├── roadmap.md
├── phases/
│   ├── phase_1.md
│   └── phase_2.md
├── state.json
└── research/              # Research outputs
    ├── p1-3-api-design.md
    ├── p2-1-auth-approach.md
    └── p2-5-rate-limiting.md
```

**Naming convention:** `[task-id]-[topic].md`
- `task-id`: Links research to specific task (e.g., p1-3, p2-5)
- `topic`: Short description (e.g., api-design, auth-approach)

**Benefits:**
- Centralized knowledge repository
- Reusable across similar tasks
- Audit trail of architectural decisions
- Implementers always know where to find research

## Complete Workflow Example

### Task: p2-3 "Implement OAuth authentication"

**Step 1: Dalton delegates to researcher**
```
dalton work p2-3
→ Detects complex auth task
→ Checks for @auth_researcher
→ Delegates research phase first
```

**Step 2: Researcher analyzes and documents**
```
@auth_researcher:
1. Analyzes existing auth patterns (Read, Grep)
2. Researches OAuth best practices (WebSearch)
3. Evaluates OAuth providers
4. Documents findings → .dalton/research/p2-3-oauth-implementation.md
5. Delegates to @auth_pro with NEXT_ACTION
```

**Step 3: Implementer executes**
```
@auth_pro:
1. Reads .dalton/research/p2-3-oauth-implementation.md
2. Follows recommended approach
3. Implements OAuth flow
4. Tests implementation
5. Updates phase file status → completed
```

**Result:**
- ✅ Well-researched implementation
- ✅ Documented decision-making
- ✅ Reusable for similar tasks
- ✅ Task completed successfully

## Testing Your Agent

### Testing Implementers

1. **Create a test task** in a phase file with keywords matching your agent
2. **Run `dalton work`** and verify your agent is selected
3. **Check the delegation message** uses correct NEXT_ACTION format
4. **Verify your agent** receives task details and context
5. **Confirm completion** updates phase file correctly

### Testing Researchers

1. **Create a complex test task** that benefits from research
2. **Run `dalton work`** and verify researcher is selected first
3. **Check research output** in `.dalton/research/[task-id]-[topic].md`
4. **Verify structure** follows research report template
5. **Confirm delegation** to implementer with research reference
6. **Verify implementer** reads and uses research findings

## Best Practices

### Do's - All Agents
✅ Use action-oriented descriptions with clear keywords
✅ Request only necessary tools
✅ Include concrete examples in agent instructions
✅ Add task completion pattern to every agent
✅ Test agent routing with realistic tasks
✅ Update phase files (implementers only), never touch state.json
✅ Report clear completion messages

### Do's - Implementers (*_pro, *_impl)
✅ Check for research files first: `.dalton/research/[task-id]-*.md`
✅ Follow recommended approach from research when available
✅ Mark task complete in phase file after successful implementation
✅ Run tests before marking complete
✅ Report what was implemented clearly

### Do's - Researchers (*_researcher)
✅ Save structured markdown to `.dalton/research/[task-id]-[topic].md`
✅ Include code examples from actual codebase
✅ Provide clear recommendation with reasoning
✅ List specific files implementer should modify
✅ Delegate to implementer with NEXT_ACTION
✅ Do NOT mark task complete (implementer does this)
✅ Do NOT write code implementations (document only)

### Don'ts - All Agents
❌ Don't use vague descriptions like "specialist" or "helper"
❌ Don't request all tools "just in case"
❌ Don't write documentation-style agents (write executable instructions)
❌ Don't modify state.json from sub-agents
❌ Don't assume structure exists (check and create if needed)
❌ Don't use pseudo-code (use clear instructions for tools)

### Don'ts - Researchers
❌ Don't implement code (research and document only)
❌ Don't mark tasks complete (that's the implementer's job)
❌ Don't forget to delegate after research
❌ Don't save research to arbitrary locations (use `.dalton/research/`)

## Troubleshooting

**Agent not being selected:**
- Check description includes relevant keywords
- Verify task Type or description matches your domain
- Test with "Preferred Agent" field to force selection

**Agent gets selected for wrong tasks:**
- Description too broad - narrow the keywords
- Remove generic terms, add specific domain terms

**Agent can't access needed tools:**
- Update `tools` field in YAML frontmatter
- Use MCP tool names like `mcp__context7__*` for wildcards

## Contributing Agents

If you create a useful specialist agent, consider:
1. Testing it on multiple projects
2. Adding clear documentation
3. Sharing back to the Dalton community
4. Including example tasks that trigger the agent

## Next Steps

After creating your agent:
1. Test with `dalton work` on appropriate tasks
2. Refine description based on routing behavior
3. Add to your project documentation
4. Share patterns that work well
