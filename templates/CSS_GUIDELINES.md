# CSS Guidelines

## Conventions

- always use rgb( 0 0 0 / 0.5) style syntax instead of rgba(0, 0, 0, 50%);
- do not defined background or color when the cascaded values are appropriate
- always prefer a variable when one exists available

## Modern CSS Features (2025)

### Container Queries

Components adapt based on container size, not viewport:

```css
.card-container {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}
```

### Cascade Layers

Explicit specificity control:

```css
/* Define layer order at top of file */
@layer reset, base, layout, components, utilities;

@layer base {
  /* Base styles have lower priority */
  body {
    font-family: system-ui;
  }
}

@layer utilities {
  /* Utilities always win */
  .hidden {
    display: none;
  }
}
```

### @property Rule

Type-safe custom properties with animation support:

```css
@property --brand-hue {
  syntax: '<number>';
  initial-value: 200;
  inherits: true;
}

/* Now --brand-hue can animate smoothly */
.element {
  background: hsl(var(--brand-hue) 50% 50%);
  transition: --brand-hue 0.3s;
}
```

### :has() Selector

Parent/context-based styling:

```css
/* Card with image gets different layout */
.card:has(img) {
  display: grid;
}

/* Form with errors shows error state */
form:has(:invalid) {
  border-color: var(--error);
}
```

## Design Tokens & Custom Properties

### Three-Tier Token Structure

```css
:root {
  /* 1. Primitives (raw values) */
  --color-blue-500: oklch(0.6 0.2 240);
  --color-gray-900: oklch(0.2 0 0);
  --space-4: 1rem;

  /* 2. Semantic tokens (meaning) */
  --color-primary: var(--color-blue-500);
  --color-text: var(--color-gray-900);
  --spacing-default: var(--space-4);

  /* 3. Component tokens (usage) */
  --button-bg: var(--color-primary);
  --button-padding: var(--spacing-default);
}
```

### Token Naming Conventions

```css
:root {
  /* Colors: --color-{semantic}-{variant} */
  --color-primary: oklch(0.6 0.2 240);
  --color-primary-hover: oklch(0.5 0.2 240);

  /* Spacing: --space-{scale} */
  --space-1: 0.25rem;
  --space-4: 1rem;
  --space-12: 3rem;

  /* Typography: --font-{family|size|weight}-{variant} */
  --font-family-sans: system-ui, sans-serif;
  --font-size-base: 1rem;
  --font-weight-bold: 700;

  /* Effects: --shadow-{size}, --radius-{size} */
  --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.1);
  --radius-md: 0.5rem;
}
```

### Component-Scoped Tokens

```css
.button {
  /* Component defines its own tokens */
  --button-bg: var(--color-primary);
  --button-text: white;
  --button-padding: var(--space-4);

  background: var(--button-bg);
  color: var(--button-text);
  padding: var(--button-padding);
}

/* Variants override component tokens */
.button--secondary {
  --button-bg: transparent;
  --button-text: var(--color-primary);
}
```

## Logical Properties

Always prefer logical properties over physical for RTL support:

```css
/* ❌ Don't use physical properties */
margin-left: 1rem;
padding-right: 2rem;
border-top: 1px solid;

/* ✅ Use logical properties */
margin-inline-start: 1rem;
padding-inline-end: 2rem;
border-block-start: 1px solid;

/* Block axis (vertical in English) */
margin-block-start: 1rem;  /* replaces margin-top */
margin-block-end: 1rem;    /* replaces margin-bottom */
padding-block: 2rem;       /* replaces padding-top and padding-bottom */

/* Inline axis (horizontal in English) */
margin-inline-start: 1rem; /* replaces margin-left in LTR, margin-right in RTL */
margin-inline-end: 1rem;   /* replaces margin-right in LTR, margin-left in RTL */
padding-inline: 2rem;      /* replaces padding-left and padding-right */
```

## Modern Layout Patterns

### Intrinsic Sizing

```css
/* Fluid typography */
h1 {
  font-size: clamp(1.5rem, 2.5vw + 1rem, 3rem);
}

/* Responsive spacing */
.container {
  gap: clamp(1rem, 3vw, 3rem);
}

/* Flexible widths */
.content {
  width: min(100%, 70ch);
  margin-inline: auto;
}
```

### Grid + Subgrid

```css
.parent {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.child {
  display: grid;
  grid: subgrid / subgrid; /* Inherit parent's grid */
  gap: 1rem;
}
```

## Accessibility

### Focus Indicators (WCAG 2.2)

```css
/* Modern focus-visible approach */
:focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 2px;
}

/* Remove default focus for mouse users */
:focus:not(:focus-visible) {
  outline: none;
}

/* Minimum 3:1 contrast ratio required */
:root {
  --color-focus: oklch(0.5 0.2 240); /* Ensure sufficient contrast */
}
```

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Color Contrast

```css
/* Ensure 4.5:1 minimum for normal text, 3:1 for large text */
:root {
  --color-text: oklch(0.2 0 0);
  --color-bg: oklch(0.98 0 0);
}

/* Windows High Contrast Mode */
@media (forced-colors: active) {
  .button {
    border: 2px solid ButtonText;
  }
}
```

### Dark Mode Support

```css
:root {
  color-scheme: light dark;

  --color-bg: oklch(0.98 0 0);
  --color-text: oklch(0.2 0 0);
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: oklch(0.2 0 0);
    --color-text: oklch(0.9 0 0);
  }
}
```

## Performance

### CSS Containment

```css
.card {
  /* Isolate layout, style, and paint */
  contain: layout style paint;

  /* Only render when visible */
  content-visibility: auto;
}
```

### Layer-Based Loading

```css
/* Load critical styles first */
@layer reset, base, layout;

/* Defer component styles */
@layer components {
  @import url('components.css');
}
```

### Prefer Logical Properties for Performance

```css
/* ✅ Better performance - doesn't trigger layout recalc */
inline-size: 100%;
block-size: 100%;

/* ❌ Can trigger expensive layout recalc */
width: 100%;
height: 100%;
```

## Color Systems

### Modern Color Spaces

```css
/* ❌ Old: Limited gamut, not perceptually uniform */
color: hsl(200, 50%, 50%);
background: rgb(100, 150, 200);

/* ✅ New: Perceptually uniform, wider gamut */
color: oklch(0.6 0.15 240);
background: oklch(0.7 0.1 210);

/* Benefits of oklch:
   - Consistent perceived lightness
   - Wider color gamut (P3, Rec2020)
   - Better for color manipulation
   - More predictable gradients
*/
```

### Consistent Alpha Syntax

```css
/* ✅ Modern space-separated syntax */
background: rgb(0 0 0 / 0.5);
color: oklch(0.6 0.15 240 / 0.8);

/* ❌ Avoid old comma syntax */
background: rgba(0, 0, 0, 0.5);
```

## Modern Transform Properties

Use individual transform properties for better performance and easier animation:

```css
/* ❌ Old: transform function */
.card {
  transform: translateX(100px) rotate(45deg) scale(1.2);
}

.card:hover {
  /* Must repeat all transforms to change one */
  transform: translateX(100px) rotate(45deg) scale(1.5);
}

/* ✅ New: Individual properties */
.card {
  translate: 100px 0;
  rotate: 45deg;
  scale: 1.2;
}

.card:hover {
  scale: 1.5; /* Only change what you need */
}

/* ✅ Better for animations */
.card {
  translate: 0;
  transition: translate 0.3s ease;
}

.card:hover {
  translate: 100px 0; /* Smooth, isolated animation */
}

/* All three properties: */
.element {
  translate: 50px 100px;        /* X and Y translation */
  rotate: 45deg;                 /* Rotation */
  scale: 1.2 1.5;               /* X and Y scale */
}
```

## Progressive Enhancement

### Feature Queries

```css
.grid {
  display: flex; /* Fallback for older browsers */
  flex-wrap: wrap;
  gap: 1rem;
}

@supports (display: grid) {
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }
}

@supports (container-type: inline-size) {
  .card-container {
    container-type: inline-size;
  }

  @container (min-width: 400px) {
    .card {
      display: grid;
    }
  }
}
```

### Graceful Degradation

```css
/* Start with widely supported features */
.button {
  padding: 1rem 2rem;
  background: var(--color-primary, blue);
  border-radius: 0.5rem;
}

/* Enhance with modern features */
@supports (background: oklch(0.6 0.2 240)) {
  .button {
    background: oklch(0.6 0.2 240);
  }
}
```
