# Example: Blog Platform Roadmap

This shows how a long-term roadmap flows into detailed phases.

## Long-Term Roadmap (.dalton/roadmap.md)

```markdown
# Blog Platform Roadmap

## Vision
Build a modern, fast blog platform with markdown support, comments, and analytics.

## Phases

### Phase 1: Foundation
**Goal**: Core infrastructure and authentication
**Duration**: 2 weeks

Key deliverables:
- Project setup with database
- User authentication system  
- Basic API structure

### Phase 2: Content Management
**Goal**: Full blog post lifecycle
**Duration**: 3 weeks

Key deliverables:
- Markdown editor with preview
- Post CRUD operations
- Category and tag system

### Phase 3: User Features
**Goal**: Reader engagement features
**Duration**: 2 weeks

Key deliverables:
- Comments system
- User profiles
- Reading analytics

## Success Metrics
- Page load under 1 second
- 100% markdown compatibility
- Mobile-responsive design
```

## Derived Phase File (.dalton/phases/phase_1.md)

```markdown
# Phase 1: Foundation

**Status**: active
**Started**: 2024-01-15
**Target Completion**: 2024-01-29

## Overview
Set up the core infrastructure including database, authentication, and basic API structure to support the blog platform.

## Tasks

### p1-1: Set up project structure
**Status**: completed
**Priority**: high

**Description**: Initialize project with TypeScript, database ORM, and testing setup

**Acceptance Criteria**:
- [ ] Package.json with all dependencies
- [ ] TypeScript configuration
- [ ] Test runner configured
- [ ] Basic folder structure

### p1-2: Configure database
**Status**: in_progress
**Priority**: high

**Description**: Set up PostgreSQL with migrations

**Acceptance Criteria**:
- [ ] Database connection established
- [ ] Migration system working
- [ ] Basic schema created

### p1-3: Authentication system
**Status**: pending
**Priority**: high

**Description**: Implement JWT-based auth

**Acceptance Criteria**:
- [ ] Register endpoint
- [ ] Login/logout endpoints
- [ ] Protected route middleware
- [ ] Password hashing

### p1-4: User model and API
**Status**: pending
**Priority**: medium

**Description**: Create user model with profile fields

**Acceptance Criteria**:
- [ ] User model with email, username, bio
- [ ] CRUD endpoints for user
- [ ] Profile update endpoint

## Dependencies
- PostgreSQL installed locally
- Node.js 18+

## Notes
Using Drizzle ORM for type-safe database access
```

## How They Connect

1. **Roadmap** defines high-level deliverables
2. **Dalton** breaks each deliverable into specific tasks
3. **Tasks** get concrete acceptance criteria
4. **Self-healing** maintains consistency if edited manually

This gives you both the 30,000-foot view and the detailed execution plan!