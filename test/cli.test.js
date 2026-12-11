'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const BIN = path.join(ROOT, 'bin', 'sanit.js');
const SKILL = path.join(ROOT, 'skills', 'sanit');

function tmp() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'sanit-cli-'));
}

function run(args, { cwd, home } = {}) {
  const env = { ...process.env, HOME: home || tmp() };
  const r = spawnSync(process.execPath, [BIN, ...args], { cwd, env, encoding: 'utf8' });
  return { code: r.status, out: r.stdout, err: r.stderr };
}

function files(dir) {
  return fs.readdirSync(dir, { recursive: true }).filter((f) => fs.statSync(path.join(dir, f)).isFile()).sort();
}

test('installs into a Claude Code project it detects', () => {
  const p = tmp();
  fs.mkdirSync(path.join(p, '.claude'));
  const r = run(['install'], { cwd: p });
  assert.equal(r.code, 0, r.err);
  const target = path.join(p, '.claude', 'skills', 'sanit');
  assert.deepEqual(files(target), files(SKILL));
  assert.equal(fs.readFileSync(path.join(target, 'SKILL.md'), 'utf8'), fs.readFileSync(path.join(SKILL, 'SKILL.md'), 'utf8'));
  assert.deepEqual(fs.readdirSync(path.join(p, '.claude', 'skills')), ['sanit'], 'no staging folder left behind');
});

test('detects Codex from AGENTS.md and installs into .agents/skills', () => {
  const p = tmp();
  fs.writeFileSync(path.join(p, 'AGENTS.md'), '# agents\n');
  assert.equal(run(['install'], { cwd: p }).code, 0);
  assert.ok(fs.existsSync(path.join(p, '.agents', 'skills', 'sanit', 'SKILL.md')));
  assert.ok(!fs.existsSync(path.join(p, '.claude')));
});

test('installs for both agents when both are present', () => {
  const p = tmp();
  fs.mkdirSync(path.join(p, '.claude'));
  fs.mkdirSync(path.join(p, '.agents'));
  assert.equal(run(['install'], { cwd: p }).code, 0);
  assert.ok(fs.existsSync(path.join(p, '.claude', 'skills', 'sanit', 'SKILL.md')));
  assert.ok(fs.existsSync(path.join(p, '.agents', 'skills', 'sanit', 'SKILL.md')));
});

test('refuses to guess when no agent is found', () => {
  const p = tmp();
  const r = run(['install'], { cwd: p });
  assert.equal(r.code, 2);
  assert.match(r.err, /no agent found/);
  assert.deepEqual(fs.readdirSync(p), []);
});

test('--agent and --dir pick the target explicitly', () => {
  const p = tmp();
  assert.equal(run(['install', '--agent', 'codex', '--dir', p], { cwd: tmp() }).code, 0);
  assert.ok(fs.existsSync(path.join(p, '.agents', 'skills', 'sanit', 'SKILL.md')));
});

test('--dry-run writes nothing', () => {
  const p = tmp();
  const r = run(['install', '--agent', 'claude-code', '--dry-run'], { cwd: p });
  assert.equal(r.code, 0);
  assert.match(r.out, /would create .*\.claude.skills.sanit/);
  assert.deepEqual(fs.readdirSync(p), []);
});

test('keeps an existing copy unless --force, then replaces it', () => {
  const p = tmp();
  const target = path.join(p, '.claude', 'skills', 'sanit');
  fs.mkdirSync(target, { recursive: true });
  fs.writeFileSync(path.join(target, 'SKILL.md'), 'old');
  const r = run(['install', '--agent', 'claude-code'], { cwd: p });
  assert.equal(r.code, 1);
  assert.match(r.err, /already exists/);
  assert.equal(fs.readFileSync(path.join(target, 'SKILL.md'), 'utf8'), 'old');
  assert.equal(run(['install', '--agent', 'claude-code', '--force'], { cwd: p }).code, 0);
  assert.deepEqual(files(target), files(SKILL));
});

test('--force replaces a symlinked copy without touching what it points to', () => {
  const p = tmp();
  const elsewhere = tmp();
  fs.writeFileSync(path.join(elsewhere, 'keep.txt'), 'keep');
  fs.mkdirSync(path.join(p, '.claude', 'skills'), { recursive: true });
  fs.symlinkSync(elsewhere, path.join(p, '.claude', 'skills', 'sanit'));
  assert.equal(run(['install', '--agent', 'claude-code', '--force'], { cwd: p }).code, 0);
  assert.equal(fs.readFileSync(path.join(elsewhere, 'keep.txt'), 'utf8'), 'keep');
  assert.ok(!fs.lstatSync(path.join(p, '.claude', 'skills', 'sanit')).isSymbolicLink());
});

test('--global installs under the home folder and needs --agent', () => {
  const home = tmp();
  assert.equal(run(['install', '--global'], { cwd: tmp(), home }).code, 2);
  assert.equal(run(['install', '--global', '--agent', 'claude-code'], { cwd: tmp(), home }).code, 0);
  assert.ok(fs.existsSync(path.join(home, '.claude', 'skills', 'sanit', 'SKILL.md')));
});

test('rejects unknown agents, commands and arguments', () => {
  assert.equal(run(['install', '--agent', 'nope'], { cwd: tmp() }).code, 2);
  assert.equal(run(['uninstall'], { cwd: tmp() }).code, 2);
  assert.equal(run(['install', '--bogus'], { cwd: tmp() }).code, 2);
  assert.equal(run(['install', '--dir'], { cwd: tmp() }).code, 2);
});

test('package, skill and changelog versions match', () => {
  const pkg = require('../package.json');
  const skill = fs.readFileSync(path.join(SKILL, 'SKILL.md'), 'utf8');
  assert.match(skill, new RegExp(`^  version: "${pkg.version.replace(/\./g, '\\.')}"$`, 'm'));
  assert.match(fs.readFileSync(path.join(ROOT, 'CHANGELOG.md'), 'utf8'), new RegExp(`^## ${pkg.version.replace(/\./g, '\\.')} `, 'm'));
  assert.equal(run(['--version']).out.trim(), pkg.version);
});
