#!/usr/bin/env node
'use strict';

// Installs the Sanit skill shipped inside this package. It only copies files:
// no network access, no dependencies, and nothing from the target project runs.

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const PKG = require('../package.json');
const SOURCE = path.join(__dirname, '..', 'skills', 'sanit');

// Where each agent loads skills from, in a project and for the user.
const AGENTS = {
  'claude-code': { project: ['.claude', 'skills'], global: ['.claude', 'skills'], markers: ['.claude', 'CLAUDE.md'] },
  codex: { project: ['.agents', 'skills'], global: ['.agents', 'skills'], markers: ['.agents', '.codex', 'AGENTS.md'] },
};

const USAGE = `sanit-cli ${PKG.version}

Usage:
  npx sanit-cli install [options]

Options:
  --agent <name>   claude-code or codex; repeat or separate with commas.
                   Default: the agents detected in the project.
  --global         Install for your user instead of the current project.
  --dir <path>     Project to install into. Default: the current directory.
  --dry-run        Show what would be written, and write nothing.
  --force          Replace an existing copy of the skill.
  -h, --help       Show this help.
  -v, --version    Show the version.
`;

class UsageError extends Error {}

function parse(argv) {
  const opts = { command: null, agents: [], global: false, dir: process.cwd(), dryRun: false, force: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const value = () => {
      const v = argv[++i];
      if (v === undefined || v.startsWith('--')) throw new UsageError(`${a} needs a value`);
      return v;
    };
    if (a === '-h' || a === '--help') opts.command = 'help';
    else if (a === '-v' || a === '--version') opts.command = 'version';
    else if (a === '--agent') opts.agents.push(...value().split(',').map((s) => s.trim()).filter(Boolean));
    else if (a.startsWith('--agent=')) opts.agents.push(...a.slice(8).split(',').map((s) => s.trim()).filter(Boolean));
    else if (a === '--global') opts.global = true;
    else if (a === '--dir') opts.dir = path.resolve(value());
    else if (a === '--dry-run') opts.dryRun = true;
    else if (a === '--force') opts.force = true;
    else if (!a.startsWith('-') && opts.command === null) opts.command = a;
    else throw new UsageError(`unknown argument: ${a}`);
  }
  for (const name of opts.agents) {
    if (!AGENTS[name]) throw new UsageError(`unknown agent: ${name} (use ${Object.keys(AGENTS).join(' or ')})`);
  }
  opts.agents = [...new Set(opts.agents)];
  return opts;
}

function detect(dir) {
  return Object.keys(AGENTS).filter((name) => AGENTS[name].markers.some((m) => fs.existsSync(path.join(dir, m))));
}

function install(opts, out) {
  if (!opts.global && !fs.statSync(opts.dir, { throwIfNoEntry: false })?.isDirectory()) {
    throw new UsageError(`not a directory: ${opts.dir}`);
  }
  let agents = opts.agents;
  if (agents.length === 0) {
    if (opts.global) throw new UsageError('with --global, name the agent with --agent claude-code or --agent codex');
    agents = detect(opts.dir);
    if (agents.length === 0) {
      throw new UsageError(`no agent found in ${opts.dir}; name one with --agent claude-code or --agent codex`);
    }
  }
  const base = opts.global ? os.homedir() : opts.dir;
  // Two agents can share one directory; install there once.
  const targets = [...new Set(agents.map((name) => path.join(base, ...AGENTS[name][opts.global ? 'global' : 'project'], 'sanit')))];

  let failed = false;
  for (const target of targets) {
    const existing = fs.lstatSync(target, { throwIfNoEntry: false });
    if (existing && !opts.force) {
      out.err(`skipped ${target}: it already exists (use --force to replace it)`);
      failed = true;
      continue;
    }
    if (opts.dryRun) {
      out.log(`would ${existing ? 'replace' : 'create'} ${target}`);
      continue;
    }
    const parent = path.dirname(target);
    fs.mkdirSync(parent, { recursive: true });
    // Copy beside the target first, then swap, so a failed copy leaves the old one intact.
    const staging = fs.mkdtempSync(path.join(parent, '.sanit-'));
    try {
      fs.cpSync(SOURCE, path.join(staging, 'sanit'), { recursive: true, errorOnExist: true, force: false });
      if (existing) fs.rmSync(target, { recursive: true, force: true }); // removes a symlink itself, not what it points to
      fs.renameSync(path.join(staging, 'sanit'), target);
    } finally {
      fs.rmSync(staging, { recursive: true, force: true });
    }
    out.log(`${existing ? 'replaced' : 'installed'} ${target}`);
  }
  if (!failed && !opts.dryRun) out.log('Start your agent in the project and try: /sanit (Claude Code) or $sanit (Codex)');
  return failed ? 1 : 0;
}

function main(argv, out = { log: console.log, err: console.error }) {
  try {
    const opts = parse(argv);
    if (opts.command === 'version') { out.log(PKG.version); return 0; }
    if (opts.command === null || opts.command === 'help') { out.log(USAGE); return 0; }
    if (opts.command !== 'install') throw new UsageError(`unknown command: ${opts.command}`);
    return install(opts, out);
  } catch (e) {
    if (e instanceof UsageError) { out.err(`sanit-cli: ${e.message}\n\n${USAGE}`); return 2; }
    out.err(`sanit-cli: ${e.message}`);
    return 1;
  }
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));

module.exports = { main, parse, detect };
