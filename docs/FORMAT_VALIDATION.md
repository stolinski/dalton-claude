# Format Validation and Repair

Dalton enforces strict template compliance through automatic validation and repair.

## How It Works

### Automatic Validation

Every `dalton work` command:
1. Validates all `.dalton/` files against templates
2. Automatically repairs format issues
3. Preserves all user content while fixing structure
4. Creates backups before making changes
5. Reports what was fixed

### Manual Validation

Use `dalton repair` to validate and repair files on demand:

```bash
dalton repair
```

## What Gets Validated

### Roadmap Files (`.dalton/roadmap.md`)

**Template:** `templates/ROADMAP_TEMPLATE.md`

**Checks:**
- ✅ H1 heading ends with "Roadmap"
- ✅ Required H2 sections in correct order:
  - Vision
  - Technical Overview
  - Phases
  - Success Metrics
  - Technology Stack
  - Constraints & Assumptions
- ✅ Phases are H3 under "Phases" section
- ✅ Phase format: `### Phase X: Name` (sequential numbers)
- ✅ Each phase has: Goal, Duration, Status, Key deliverables
- ✅ Valid Status values: not_started|in_progress|completed
- ✅ No unfilled {{PLACEHOLDERS}}

### Phase Files (`.dalton/phases/phase_X.md`)

**Template:** `templates/PHASE_TEMPLATE.md`

**Checks:**
- ✅ H1 heading: `# Phase X: Name` (matches filename)
- ✅ Top-level fields: Status, Started, Target Completion, Progress
- ✅ Required H2 sections in order:
  - Overview
  - Key Deliverables
  - Tasks
  - Phase Dependencies
  - Technical Considerations
  - Notes
- ✅ Tasks are H3 under "Tasks" section
- ✅ Task ID format: `### pX-Y: description`
- ✅ Task IDs are sequential (no gaps)
- ✅ Each task has required fields:
  - Status: pending|in_progress|completed
  - Priority: high|medium|low
  - Type: feature|UI|database|test|infrastructure
  - Estimated Effort: small|medium|large
  - Preferred Agent
  - Description
  - Acceptance Criteria (checkbox format)
  - Dependencies
- ✅ No unfilled {{PLACEHOLDERS}}

## Repair Strategy

### Principle: Preserve Content, Fix Structure

The validator **always preserves:**
- Your vision, descriptions, notes
- Task names and descriptions
- Acceptance criteria text
- Dependencies and technical considerations
- Custom additions to Notes sections

The validator **always fixes:**
- Heading hierarchy (H1, H2, H3 levels)
- Section names and order
- Field labels and formatting (`**Label**:`)
- Task ID format and sequence
- Field value normalization
- Placeholder removal

### Example Repairs

**Heading corrections:**
```diff
- #### Task Description
+ ### p1-1: Task Description

- ## Phase 1 - Setup
+ ### Phase 1: Setup
```

**Field corrections:**
```diff
- Status: done
+ **Status**: completed

- Type: backend
+ **Type**: feature
```

**Task ID renumbering:**
```diff
Before: p1-1, p1-3, p1-5
After:  p1-1, p1-2, p1-3
(Dependencies updated accordingly)
```

**Section reordering:**
```diff
- Technical Considerations (before Tasks)
+ Tasks (before Technical Considerations)
```

## Validation Reports

### Success (No Issues)

```
Validation Results
==================

✓ .dalton/roadmap.md - Valid
✓ .dalton/phases/phase_1.md - Valid
✓ .dalton/phases/phase_2.md - Valid

All files comply with template format.
```

### Issues Found and Repaired

```
Repair Results
==============

✓ .dalton/roadmap.md - No changes needed

✓ .dalton/phases/phase_1.md - Repaired (3 fixes):
  - Fixed task ID: p1-task-1 → p1-1
  - Added missing field: Estimated Effort: medium (inferred)
  - Normalized status: done → completed
  - Backup saved: .dalton/phases/phase_1.md.backup

✓ .dalton/phases/phase_2.md - Repaired (2 fixes):
  - Fixed heading: ## Phase 2 → # Phase 2: Implementation
  - Renumbered tasks: p2-3 → p2-2 (adjusted dependencies)
  - Backup saved: .dalton/phases/phase_2.md.backup

All files now comply with template format.
```

## Idempotent Repairs

Running `dalton repair` twice produces:
1. **First run:** Finds issues, repairs them, creates backups
2. **Second run:** Validates clean, reports no changes

This ensures repairs are stable and predictable.

## Safety Features

1. **Backups:** `.backup` files created before repairs
2. **Content preservation:** User text never lost
3. **Validation before work:** Format checked before each task
4. **Clear reporting:** Always shows what was fixed and why

## When Validation Runs

### Automatic
- Before every `dalton work` command
- Part of standard workflow
- Transparent to user

### Manual
- Via `dalton repair` command
- When you want to check/fix format
- After manual edits to `.dalton/` files

## Benefits

1. **Consistent structure** - Files always match templates
2. **Agent reliability** - Predictable format means reliable parsing
3. **No drift** - Manual edits preserved but structure maintained
4. **Peace of mind** - Format issues auto-fixed, never block work
5. **Audit trail** - Backups show what changed

## Integration with Workflow

```bash
# Standard workflow - validation is automatic
dalton work              # Validates, then works on next task

# Manual validation when needed
dalton repair            # Check and fix all files

# After manual edits
vim .dalton/phases/phase_1.md    # Edit file manually
dalton repair                     # Fix any format issues introduced
dalton work                       # Continue work with valid files
```

## Technical Details

### Validator Agent

Location: `agent/validator.md`

**Responsibilities:**
- Load and parse templates
- Validate roadmap and phase files
- Detect format drift
- Repair files idempotently
- Report validation results

**Called by:**
- `@dalton` orchestrator (automatic validation in `dalton work`)
- `dalton repair` command (manual validation)

### Templates

**Source of truth:**
- `templates/ROADMAP_TEMPLATE.md` - Canonical roadmap structure
- `templates/PHASE_TEMPLATE.md` - Canonical phase structure

**Usage:**
- Loaded before validation
- Used to compare existing files
- Structure preserved during repair
- Placeholders replaced with actual content

## Best Practices

1. **Trust the validator** - It preserves your content while fixing structure
2. **Run `dalton repair`** after major manual edits
3. **Check backups** if repairs seem wrong (`.backup` files)
4. **Keep templates stable** - They're the format specification
5. **Review repair reports** to understand what was fixed

## Troubleshooting

**Issue: Validator reports errors but can't repair**
- File may be severely corrupted
- Check `.backup` file to see original
- Manually fix critical issues, then re-run `dalton repair`

**Issue: Content lost after repair**
- Should never happen - file a bug if it does
- Restore from `.backup` file
- Content preservation is guaranteed

**Issue: Repairs keep reverting**
- Check if templates match your desired format
- Templates are the source of truth
- Update templates if format needs to change

**Issue: Validation too strict**
- By design - templates define the format
- Format consistency enables reliable automation
- Strict validation prevents drift
