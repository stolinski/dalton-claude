#!/usr/bin/env node

import { promises as fs } from 'fs';
import * as path from 'path';
import { homedir } from 'os';
import { parseArgs } from 'util';

const DALTON_SOURCE_DIR = __dirname;
const HOME_CLAUDE_DIR = path.join(homedir(), '.claude');
const LOCAL_CLAUDE_DIR = '.claude';

interface InstallOptions {
  global: boolean;
  skip: boolean;
  help: boolean;
}

const HELP_TEXT = `
Dalton Deploy - Deploy Dalton agents, commands, and hooks to Claude Code

Usage: dalton-deploy [options]

Options:
  -g, --global    Deploy globally (~/.claude) instead of in current project
  -s, --skip      Skip existing files instead of overwriting them
  -h, --help      Show this help message

Examples:
  dalton-deploy              # Deploy/update to current project (.claude/)
  dalton-deploy --global     # Deploy/update globally (~/.claude/)
  dalton-deploy --skip       # Deploy only missing files, skip existing ones
`;

const FILES_TO_INSTALL = [
  // Agents
  { 
    source: 'agent/svelte_pro.md',
    dest: 'agents/svelte_pro.md',
    type: 'agent'
  },
  {
    source: 'agent/data_impl.md', 
    dest: 'agents/data_impl.md',
    type: 'agent'
  },
  {
    source: 'agent/test_impl.md',
    dest: 'agents/test_impl.md', 
    type: 'agent'
  },
  // Commands
  {
    source: 'command/dalton.md',
    dest: 'commands/dalton.md',
    type: 'command'
  },
  // Templates (project only)
  {
    source: 'templates/ROADMAP_TEMPLATE.md',
    dest: 'templates/ROADMAP_TEMPLATE.md',
    type: 'template',
    projectOnly: true
  },
  {
    source: 'templates/PHASE_TEMPLATE.md',
    dest: 'templates/PHASE_TEMPLATE.md',
    type: 'template',
    projectOnly: true
  },
  {
    source: 'templates/SVELTE_GUIDELINES.md',
    dest: 'templates/SVELTE_GUIDELINES.md',
    type: 'template',
    projectOnly: true
  }
];

// Hooks configuration that will be merged
const HOOKS_CONFIG = {
  "hooks": {
    "SessionStart": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "echo 'Dalton Project Management System Active' && if [ -f .dalton/state.json ]; then echo 'Current state:' && cat .dalton/state.json; fi"
          }
        ]
      }
    ],
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command", 
            "command": "jq -r '\"[\\(.session_id | .[0:8])] Bash: \\(.tool_input.command)\"' >> ~/.claude/dalton-commands.log"
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Write|Edit|MultiEdit",
        "hooks": [
          {
            "type": "command",
            "command": "jq -r 'if .tool_name == \"Write\" or .tool_name == \"Edit\" or .tool_name == \"MultiEdit\" then \"[\\(.session_id | .[0:8])] Modified: \\(.tool_input.file_path)\" else empty end' >> ~/.claude/dalton-changes.log"
          }
        ]
      }
    ],
    "UserPromptSubmit": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "jq -r 'if (.prompt | test(\"dalton\")) then \"[Dalton Command]: \\(.prompt)\" else empty end' >> ~/.claude/dalton-usage.log"
          }
        ]
      }
    ]
  }
};

async function parseOptions(): Promise<InstallOptions> {
  const { values } = parseArgs({
    args: process.argv.slice(2),
    options: {
      global: { type: 'boolean', short: 'g' },
      skip: { type: 'boolean', short: 's' },
      help: { type: 'boolean', short: 'h' }
    }
  });

  return {
    global: values.global || false,
    skip: values.skip || false,
    help: values.help || false
  };
}

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function ensureDir(dir: string): Promise<void> {
  await fs.mkdir(dir, { recursive: true });
}

async function readSourceFile(source: string): Promise<string> {
  const sourcePath = path.join(DALTON_SOURCE_DIR, source);
  return fs.readFile(sourcePath, 'utf-8');
}

async function installFile(
  source: string, 
  destPath: string, 
  skip: boolean
): Promise<boolean> {
  const exists = await fileExists(destPath);
  
  if (skip && exists) {
    console.log(`⏭️  Skipping existing: ${destPath}`);
    return false;
  }

  const content = await readSourceFile(source);
  await ensureDir(path.dirname(destPath));
  await fs.writeFile(destPath, content);
  
  if (exists) {
    console.log(`✓ Updated: ${destPath}`);
  } else {
    console.log(`✓ Installed: ${destPath}`);
  }
  
  return true;
}

async function mergeHooksConfig(settingsPath: string): Promise<void> {
  let existingConfig: any = {};
  
  if (await fileExists(settingsPath)) {
    const content = await fs.readFile(settingsPath, 'utf-8');
    try {
      existingConfig = JSON.parse(content);
    } catch (e) {
      console.warn('⚠️  Warning: Could not parse existing settings.json');
    }
  }

  // Deep merge hooks
  if (!existingConfig.hooks) {
    existingConfig.hooks = {};
  }

  for (const [hookType, hookConfigs] of Object.entries(HOOKS_CONFIG.hooks)) {
    if (!existingConfig.hooks[hookType]) {
      existingConfig.hooks[hookType] = hookConfigs;
    } else {
      // Merge by checking if hook already exists
      for (const newHook of hookConfigs as any[]) {
        const exists = (existingConfig.hooks[hookType] as any[]).some(
          existing => JSON.stringify(existing) === JSON.stringify(newHook)
        );
        if (!exists) {
          existingConfig.hooks[hookType].push(newHook);
        }
      }
    }
  }

  await fs.writeFile(settingsPath, JSON.stringify(existingConfig, null, 2));
  console.log(`✓ Updated hooks in: ${settingsPath}`);
}

async function main() {
  try {
    const options = await parseOptions();

    if (options.help) {
      console.log(HELP_TEXT);
      process.exit(0);
    }

    const baseDir = options.global ? HOME_CLAUDE_DIR : LOCAL_CLAUDE_DIR;
    console.log(`\n🚀 Deploying Dalton to: ${baseDir}\n`);

    // Check if target directory exists
    if (!options.global && !await fileExists('.git')) {
      console.warn('⚠️  Warning: Not in a git repository. Consider running from project root.\n');
    }

    // Install files
    let installedCount = 0;
    let skippedCount = 0;

    for (const file of FILES_TO_INSTALL) {
      // Skip project-only files when installing globally
      if (options.global && file.projectOnly) {
        continue;
      }

      const destPath = path.join(baseDir, file.dest);
      const installed = await installFile(file.source, destPath, options.skip);
      
      if (installed) {
        installedCount++;
      } else {
        skippedCount++;
      }
    }

    // Install/merge hooks
    const settingsPath = path.join(baseDir, 'settings.json');
    await mergeHooksConfig(settingsPath);

    // Create logs directory
    const logsDir = path.join(HOME_CLAUDE_DIR);
    await ensureDir(logsDir);

    // Summary
    console.log(`\n✨ Deployment complete!`);
    console.log(`   Deployed: ${installedCount} files`);
    if (skippedCount > 0) {
      console.log(`   Skipped: ${skippedCount} files`);
    }
    console.log(`\n📝 Next steps:`);
    console.log(`   1. Restart Claude Code to load new agents and commands`);
    console.log(`   2. Type /dalton to see available commands`);
    console.log(`   3. Start with: /dalton plan to create a project roadmap\n`);

  } catch (error) {
    console.error('❌ Deployment failed:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}