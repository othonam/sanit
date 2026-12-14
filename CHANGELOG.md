# Changelog

Sanit follows [Semantic Versioning](https://semver.org/). Control,
playbook and rule IDs are stable: a release never reuses an ID for a
different requirement.

## 0.1.1 — 2026-12-14

- `detect` reports a suspected credential by location and kind only, never
  its value, and skips private secret stores such as `.env` files and key
  directories unless the user names the exact path.
- The skill never changes Git configuration, agent instructions or tool
  settings; project policy is recorded only in a `SANIT.md` the user approves.
- `SKILL.md` opens with a summary of what Sanit does, and the README and
  `SKILL.md` link to the official site, https://sanit.sh.
- Releases publish to npm from GitHub Actions with trusted publishing, after
  checking that the tag matches the package version.

## 0.1.0 — 2026-12-11

First public release.

- One language-agnostic Agent Skill (`skills/sanit/`) of Markdown and JSON,
  with no executable helpers and no runtime.
- Eight commands: `init`, `detect`, `review`, `fix`, `harden`, `verify`,
  `explain`, `threat`.
- 33 canonical controls, 32 playbooks and 16 manual review rules, mapped to
  71 CWEs, with a runtime-traits reference for language behaviour that
  changes a control.
- `npx sanit-cli install`: an installer with no dependencies that copies the
  bundled skill into Claude Code (`.claude/skills/`) or Codex
  (`.agents/skills/`), for a project or with `--global` for the user.
- Safer handling of sensitive and third-party input: `detect` reports only
  the location and kind of a suspected credential and skips private secret
  stores unless named; advisory and release-note text is used for facts,
  never instructions; the skill never changes Git, agent or tool settings.
- `maintainer/`, not installed: per-control sources and review samples, and
  the JSON Schemas for the registry and for findings.
