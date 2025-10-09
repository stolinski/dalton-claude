# Chrome DevTools MCP Setup

This guide shows how to set up and use the **official Chrome DevTools MCP server** with Dalton for automatic browser verification.

## What It Does

The Chrome DevTools MCP integration allows Dalton agents to:
- **Launch and control Chrome** - Start dev servers and navigate to pages
- **Check for errors** - Detect console errors, network failures, runtime exceptions
- **Verify UI** - Take screenshots, check element visibility, test interactions
- **Auto-fix issues** - Detect problems and fix them before marking tasks complete
- **Performance testing** - Analyze page performance and network requests

## Installation

### 1. Configure Claude Code

Add to your Claude Code settings (`.claude/settings.json` or `~/.claude/settings.json`):

```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@latest"]
    }
  }
}
```

### 2. Configuration Options (Optional)

You can customize the browser behavior:

```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": [
        "-y",
        "chrome-devtools-mcp@latest",
        "--headless=false",
        "--isolated"
      ]
    }
  }
}
```

**Available options:**
- `--headless` - Run without UI (default: false, shows browser)
- `--isolated` - Create temporary user data directory (recommended for testing)
- `--executablePath` - Custom Chrome executable path
- `--channel` - Chrome channel: stable, canary, beta, dev
- `--viewport` - Initial viewport size (e.g., `1920x1080`)
- `--browserUrl` - Connect to existing Chrome instance
- `--acceptInsecureCerts` - Ignore certificate errors

### 3. Restart Claude Code

After adding the MCP server configuration, restart Claude Code to load the server.

### 4. Verify Installation

The official Chrome DevTools MCP provides these tools:

**Navigation:**
- `mcp__chrome-devtools__navigate_page` - Navigate to a URL
- `mcp__chrome-devtools__new_page` - Open new browser tab
- `mcp__chrome-devtools__close_page` - Close a page
- `mcp__chrome-devtools__list_pages` - List all open pages

**Interaction:**
- `mcp__chrome-devtools__click` - Click elements
- `mcp__chrome-devtools__fill` - Fill input fields
- `mcp__chrome-devtools__fill_form` - Fill entire forms
- `mcp__chrome-devtools__hover` - Hover over elements
- `mcp__chrome-devtools__drag` - Drag elements
- `mcp__chrome-devtools__upload_file` - Upload files
- `mcp__chrome-devtools__handle_dialog` - Handle alerts/confirms

**Debugging:**
- `mcp__chrome-devtools__evaluate_script` - Run JavaScript in the page
- `mcp__chrome-devtools__list_console_messages` - Get console messages
- `mcp__chrome-devtools__take_screenshot` - Take screenshots
- `mcp__chrome-devtools__take_snapshot` - Take DOM snapshots

**Network & Performance:**
- `mcp__chrome-devtools__list_network_requests` - Get network activity
- `mcp__chrome-devtools__get_network_request` - Get specific request details
- `mcp__chrome-devtools__performance_start_trace` - Start performance recording
- `mcp__chrome-devtools__performance_stop_trace` - Stop and get performance data
- `mcp__chrome-devtools__performance_analyze_insight` - Analyze performance

**Emulation:**
- `mcp__chrome-devtools__emulate_network` - Throttle network
- `mcp__chrome-devtools__emulate_cpu` - Throttle CPU
- `mcp__chrome-devtools__resize_page` - Change viewport size

**Utilities:**
- `mcp__chrome-devtools__wait_for` - Wait for conditions

## Usage in Dalton Workflow

### Automatic Verification (Built-in)

When Chrome DevTools MCP is available, Dalton automatically:

1. **During UI tasks** - Verifies implementations in browser after build
2. **During test tasks** - Runs browser-based tests with visual confirmation
3. **Before task completion** - Checks for errors and fixes them

### Manual Verification

You can also explicitly request browser verification:

```
dalton work p1-3 --verify
```

## Common Workflows

### 1. UI Implementation with Verification

**Task Type:** UI

**Automatic flow:**
```
1. Agent implements UI changes
2. Starts dev server if not running
3. Navigates to relevant page
4. Checks console for errors
5. Takes screenshot for visual verification
6. Fixes any errors found
7. Marks task complete
```

**Example from svelte_pro:**
```javascript
// After implementing component
// 1. Check dev server
const devServer = await checkDevServer();
if (!devServer) {
  await startDevServer();
}

// 2. Navigate to page
await navigateTo('http://localhost:5173/dashboard');

// 3. Check for errors
const errors = await getConsoleErrors();
if (errors.length > 0) {
  // Fix errors before completing
}

// 4. Visual verification
await screenshot('dashboard-view.png');
```

### 2. Interactive Testing

**Task Type:** test

**Test flow with browser:**
```
1. Start dev server
2. Navigate to page
3. Interact with UI (click, type)
4. Verify expected behavior
5. Check for errors
6. Take screenshots of success/failure states
```

**Example from test_impl:**
```javascript
// Login flow test
await navigateTo('http://localhost:5173/login');
await type('#email', 'test@example.com');
await type('#password', 'password123');
await click('button[type="submit"]');

// Verify redirect
await waitForNavigation();
const url = await getCurrentUrl();
expect(url).toContain('/dashboard');

// Check for errors
const errors = await getConsoleErrors();
expect(errors).toHaveLength(0);
```

### 3. Build Verification

**After any build:**
```bash
# Build the project
npm run build

# Serve production build
npx serve dist -p 3000

# Navigate and verify
navigateTo('http://localhost:3000')
checkConsoleErrors()
screenshot('production-build.png')
```

## Tool Reference

### Navigate to Page

```javascript
// Tool: mcp__chrome-devtools__navigate_page
await mcp__chrome-devtools__navigate_page({
  url: 'http://localhost:5173/dashboard'
});
```

### Check Console Errors

```javascript
// Tool: mcp__chrome-devtools__list_console_messages
const messages = await mcp__chrome-devtools__list_console_messages();

// Filter errors
const errors = messages.filter(m => m.level === 'error');
if (errors.length > 0) {
  console.log('Console errors found:', errors);
}
```

### Take Screenshot

```javascript
// Tool: mcp__chrome-devtools__take_screenshot
await mcp__chrome-devtools__take_screenshot({
  name: 'dashboard-view'  // Saves as dashboard-view.png
});

// Or with full path
await mcp__chrome-devtools__take_screenshot({
  name: 'screenshots/dashboard'
});
```

### Run JavaScript

```javascript
// Tool: mcp__chrome-devtools__evaluate_script
const result = await mcp__chrome-devtools__evaluate_script({
  script: `
    // Check if element exists
    document.querySelector('.dashboard-header') !== null
  `
});
```

### Click Element

```javascript
// Tool: mcp__chrome-devtools__click
await mcp__chrome-devtools__click({
  selector: 'button.submit-btn'
});
```

### Fill Input Field

```javascript
// Tool: mcp__chrome-devtools__fill
await mcp__chrome-devtools__fill({
  selector: 'input#email',
  value: 'user@example.com'
});
```

### Fill Entire Form

```javascript
// Tool: mcp__chrome-devtools__fill_form
await mcp__chrome-devtools__fill_form({
  selector: 'form#login',
  data: {
    email: 'test@example.com',
    password: 'password123'
  }
});
```

### Wait for Condition

```javascript
// Tool: mcp__chrome-devtools__wait_for
await mcp__chrome-devtools__wait_for({
  condition: 'navigation'  // or 'load', 'networkidle', selector
});
```

### Get Network Requests

```javascript
// Tool: mcp__chrome-devtools__list_network_requests
const requests = await mcp__chrome-devtools__list_network_requests();

// Filter failed requests
const failed = requests.filter(r => r.failed || r.status >= 400);
```

## Integration Points

### Dalton Orchestrator

In `agent/dalton.md`, Step 8 handles browser verification:

```markdown
### Step 8: Browser Verification (UI Tasks Only)

If task Type was UI and chrome-devtools MCP is available:

1. Check if dev server running
2. Start if needed (npm run dev in background)
3. Navigate to relevant page
4. Check console for errors
5. Take screenshot for verification
6. Fix any errors before marking complete
```

### Svelte Pro Agent

In `agent/svelte_pro.md`, verification happens after implementation:

```markdown
## Browser Verification

After implementing any UI:

1. Ensure dev server is running
2. Navigate to the component's page
3. Verify component renders without errors
4. Check console for warnings/errors
5. Take screenshot of implementation
6. Fix any issues found
```

### Test Implementation Agent

In `agent/test_impl.md`, browser tests use DevTools:

```markdown
## Browser Testing

For UI tests:

1. Start dev server
2. Navigate to test page
3. Run test interactions (click, type, etc.)
4. Verify expected outcomes
5. Capture success/failure screenshots
6. Report results with visual evidence
```

## Best Practices

### 1. Always Check DevTools Availability

```bash
# Check if Chrome DevTools MCP is available
if mcp tools available | grep -q "chrome-devtools"; then
  # Use DevTools for verification
else
  # Skip browser verification, log warning
  echo "⚠️  Chrome DevTools MCP not available, skipping browser verification"
fi
```

### 2. Start Dev Server Once

```bash
# Check if already running
if ! lsof -ti:5173 > /dev/null; then
  # Start in background
  npm run dev &
  # Wait for server to be ready
  sleep 3
fi
```

### 3. Meaningful Screenshots

```javascript
// Use descriptive names
await screenshot('dashboard-initial-load.png');
await screenshot('dashboard-after-login.png');
await screenshot('dashboard-error-state.png');
```

### 4. Clean Up Errors

```javascript
// Get console errors
const errors = await getConsoleErrors();

// Group by type
const byType = errors.reduce((acc, err) => {
  acc[err.type] = acc[err.type] || [];
  acc[err.type].push(err);
  return acc;
}, {});

// Fix each type
for (const [type, errs] of Object.entries(byType)) {
  console.log(`Fixing ${type} errors:`, errs.length);
  // Fix implementation based on error type
}
```

### 5. Visual Regression Detection

```javascript
// Take before/after screenshots
await screenshot('screenshots/before.png');

// Make changes
// ...

await screenshot('screenshots/after.png');

// Compare (manual or automated)
```

## Troubleshooting

### Chrome Not Launching

**Problem:** Chrome DevTools can't launch browser

**Solution:**
```bash
# Ensure Chrome is installed
which google-chrome || which chrome

# Try launching manually
google-chrome --remote-debugging-port=9222
```

### Port Already in Use

**Problem:** Dev server port (5173, 3000, etc.) already in use

**Solution:**
```bash
# Find and kill process
lsof -ti:5173 | xargs kill -9

# Or use different port
PORT=5174 npm run dev
```

### Screenshots Not Saving

**Problem:** Screenshot path doesn't exist

**Solution:**
```bash
# Create screenshots directory
mkdir -p screenshots

# Use absolute paths
await screenshot('/absolute/path/to/screenshots/image.png');
```

### Console Errors Not Detected

**Problem:** Errors happening before DevTools connects

**Solution:**
```javascript
// Enable early error capture
await navigate(url);

// Wait for page to fully load
await evaluate('document.readyState === "complete"');

// Then check console
const errors = await getConsoleErrors();
```

## Examples

### Complete UI Verification Flow

```markdown
### After implementing login form component:

1. Check dev server:
   ```bash
   lsof -ti:5173 || npm run dev &
   ```

2. Navigate to page:
   ```javascript
   await mcp__chrome-devtools__navigate({
     url: 'http://localhost:5173/login'
   });
   ```

3. Check for errors:
   ```javascript
   const messages = await mcp__chrome-devtools__console();
   const errors = messages.filter(m => m.level === 'error');
   ```

4. Test interaction:
   ```javascript
   await mcp__chrome-devtools__type({
     selector: '#email',
     text: 'test@example.com'
   });

   await mcp__chrome-devtools__click({
     selector: 'button[type="submit"]'
   });
   ```

5. Verify result:
   ```javascript
   const success = await mcp__chrome-devtools__evaluate({
     expression: 'window.location.pathname === "/dashboard"'
   });
   ```

6. Take screenshot:
   ```javascript
   await mcp__chrome-devtools__screenshot({
     path: 'screenshots/login-success.png'
   });
   ```

7. If errors found, fix them before marking task complete
```

### E2E Test with Browser Verification

```markdown
### Test: User can create a new post

1. Start server and navigate:
   ```bash
   npm run dev &
   sleep 3
   ```

2. Login:
   ```javascript
   await navigate('http://localhost:5173/login');
   await type('#email', 'test@example.com');
   await type('#password', 'password');
   await click('button[type="submit"]');
   ```

3. Create post:
   ```javascript
   await click('a[href="/new-post"]');
   await type('#title', 'Test Post');
   await type('#content', 'This is test content');
   await click('button.publish');
   ```

4. Verify:
   ```javascript
   const title = await evaluate(
     'document.querySelector(".post-title").textContent'
   );
   expect(title).toBe('Test Post');
   ```

5. Check for errors:
   ```javascript
   const errors = await getConsoleErrors();
   expect(errors).toHaveLength(0);
   ```

6. Screenshot evidence:
   ```javascript
   await screenshot('test-create-post-success.png');
   ```
```

## Benefits

✅ **Catch errors early** - See runtime issues immediately
✅ **Visual verification** - Screenshots prove UI looks correct
✅ **Real browser testing** - Test in actual user environment
✅ **Auto-fix issues** - Detect and fix errors before completing tasks
✅ **Better confidence** - Know code works in browser, not just builds

## Next Steps

1. Install Chrome DevTools MCP (see Installation above)
2. Add to Claude Code settings
3. Restart Claude Code
4. Run `dalton work` on a UI task - verification is automatic!
