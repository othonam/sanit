# Changelog

Sanit follows [Semantic Versioning](https://semver.org/). Control,
playbook and rule IDs are stable: a release never reuses an ID for a
different requirement.

## 0.1.0 — 2026-12-11

First public release.

- One language-agnostic Agent Skill (`skills/sanit/`) of Markdown and JSON,
  with no executable helpers and no runtime.
- Eight commands: `init`, `detect`, `review`, `fix`, `harden`, `verify`,
  `explain`, `threat`.
- 33 canonical controls, 32 playbooks and 16 manual review rules, mapped to
  71 CWEs, with a runtime-traits reference for language behaviour that
  changes a control.
- `maintainer/`, not installed: per-control sources and review samples, and
  the JSON Schemas for the registry and for findings.
