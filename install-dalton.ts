#!/usr/bin/env node

import { promises as fs } from "fs";
import * as path from "path";
import { homedir } from "os";
import { parseArgs } from "util";

const DALTON_SOURCE_DIR = __dirname;
const HOME_CLAUDE_DIR = path.join(homedir(), ".claude");
const LOCAL_CLAUDE_DIR = ".claude";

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

interface FileToInstall {
  source: string;
  dest: string;
  type: string;
  projectOnly?: boolean;
}

async function discoverFilesToInstall(): Promise<FileToInstall[]> {
  const files: FileToInstall[] = [];

  // Discover agents
  const agentDir = path.join(DALTON_SOURCE_DIR, "agent");
  if (await fileExists(agentDir)) {
    const agentFiles = await fs.readdir(agentDir);
    for (const file of agentFiles) {
      if (file.endsWith(".md")) {
        files.push({
          source: `agent/${file}`,
          dest: `agents/${file}`,
          type: "agent",
        });
      }
    }
  }

  // Discover commands
  const commandDir = path.join(DALTON_SOURCE_DIR, "command");
  if (await fileExists(commandDir)) {
    const commandFiles = await fs.readdir(commandDir);
    for (const file of commandFiles) {
      if (file.endsWith(".md")) {
        files.push({
          source: `command/${file}`,
          dest: `commands/${file}`,
          type: "command",
        });
      }
    }
  }

  // Discover templates (project only)
  const templateDir = path.join(DALTON_SOURCE_DIR, "templates");
  if (await fileExists(templateDir)) {
    const templateFiles = await fs.readdir(templateDir);
    for (const file of templateFiles) {
      if (file.endsWith(".md")) {
        files.push({
          source: `templates/${file}`,
          dest: `templates/${file}`,
          type: "template",
        });
      }
    }
  }

  // Sort files: agents first, then commands, then templates
  // Within each type, sort alphabetically
  files.sort((a, b) => {
    const typeOrder: Record<string, number> = { agent: 0, command: 1, template: 2 };
    const typeCompare = (typeOrder[a.type] || 99) - (typeOrder[b.type] || 99);
    if (typeCompare !== 0) return typeCompare;
    return a.source.localeCompare(b.source);
  });

  return files;
}

async function parseOptions(): Promise<InstallOptions> {
  const { values } = parseArgs({
    args: process.argv.slice(2),
    options: {
      global: { type: "boolean", short: "g" },
      skip: { type: "boolean", short: "s" },
      help: { type: "boolean", short: "h" },
    },
  });

  return {
    global: values.global || false,
    skip: values.skip || false,
    help: values.help || false,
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
  return fs.readFile(sourcePath, "utf-8");
}

async function installFile(source: string, destPath: string, skip: boolean): Promise<boolean> {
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
    if (!options.global && !(await fileExists(".git"))) {
      console.warn("⚠️  Warning: Not in a git repository. Consider running from project root.\n");
    }

    // Discover files to install
    const filesToInstall = await discoverFilesToInstall();

    const agentCount = filesToInstall.filter(f => f.type === 'agent').length;
    const commandCount = filesToInstall.filter(f => f.type === 'command').length;
    const templateCount = filesToInstall.filter(f => f.type === 'template').length;

    console.log(`Found ${filesToInstall.length} files to deploy:`);
    console.log(`  - ${agentCount} agents`);
    console.log(`  - ${commandCount} commands`);
    console.log(`  - ${templateCount} templates\n`);

    // Install files
    let installedCount = 0;
    let skippedCount = 0;
    let currentType = '';

    for (const file of filesToInstall) {
      // Print section header when type changes
      if (file.type !== currentType) {
        currentType = file.type;
        console.log(`\n${file.type.charAt(0).toUpperCase() + file.type.slice(1)}s:`);
      }

      const destPath = path.join(baseDir, file.dest);
      const installed = await installFile(file.source, destPath, options.skip);

      if (installed) {
        installedCount++;
      } else {
        skippedCount++;
      }
    }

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
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}
