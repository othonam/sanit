# Contributing to Sanit

Sanit is a language-agnostic Agent Skill. Everything installed lives under
`skills/sanit/` and is Markdown or JSON; it contains no executable helpers.
Material for maintainers lives in `maintainer/`, which users do not install.
The npm package `sanit-cli` (`package.json`, `bin/sanit.js`, tests in
`test/`) only copies `skills/sanit/` into a project; it has no dependencies.
Evaluations, the metrics scorecard and design history live in the support
repository, `sanit-skill-project`, which is private.

## What to change where

- **Controls** (`references/controls/`) hold one security requirement each:
  guidance, `## Verification`, its `Map CWE-n when …` conditions and a final
  `CWE:` line. Reuse a stable ID when
  an existing control owns the requirement, and state when it applies.
- **Maintainer notes** (`maintainer/controls/<id>.md`, outside the skill) hold
  each control's dated MITRE and other primary sources and its review
  samples. Update the note in the same change as the control.
- **Playbooks** (`references/playbooks/`) turn a task into numbered steps and
  a table of cases that state required behaviour in any language.
- **Runtime traits** (`references/runtime-traits.md`) hold pitfalls that
  follow from a language's runtime behaviour. Write them as traits an agent
  can recognise, not as per-language sections.
- **Rules** (`assets/registry.json`) are manual review rules for any
  language. Each needs a positive, a safe and an ambiguous code sample under
  `## Review samples` in its control's maintainer note.
- **Schemas** (`maintainer/schemas/`) validate the registry and findings.

Keep framework and library names out of the skill's instructions. Map a CWE
only when MITRE permits it and the control states its root cause.

## Before you open a pull request

Participation follows the [code of conduct](CODE_OF_CONDUCT.md). Add an entry
to [CHANGELOG.md](CHANGELOG.md) for any change users would notice. Never
reuse a control, playbook or rule ID for a different requirement.

Run these from the repository root; each must print nothing. The `checks`
workflow runs the same checks, and `npm test`, on every pull request.

```sh
( cd skills/sanit && grep -rnoE '\]\(([^)#: ]+)(#[^)]*)?\)' --include='*.md' . |
  while IFS=: read -r f l m; do t=${m#']('}; t=${t%%')'*}; t=${t%%'#'*};
  [ -e "$(dirname "$f")/$t" ] || echo "BROKEN $f:$l $t"; done )
for f in skills/sanit/assets/registry.json maintainer/schemas/*.json; do jq empty "$f"; done
for id in $(jq -r '.controls[].id' skills/sanit/assets/registry.json); do [ -f "maintainer/controls/$id.md" ] || echo "NO NOTE $id"; done
jq -r '.rules[] | select((.languages==["any"]) or (.id=="SANIT-RULE-SECRET-002") | not) | .id' skills/sanit/assets/registry.json
find skills/sanit -name '*.py'
git diff --check
```

Describe the security property your change preserves, what you checked, and
anything you could not verify. Report vulnerabilities through
[SECURITY.md](SECURITY.md), not in a pull request.

## Releasing

1. Set the same version in `package.json`, in `metadata.version` of
   `skills/sanit/SKILL.md` and in a new `CHANGELOG.md` heading; `npm test`
   fails if they differ.
2. Commit, then tag `vX.Y.Z` and push the tag. The `publish` workflow checks
   that the tag matches `package.json`, runs the tests and publishes
   `sanit-cli` to npm through trusted publishing. skills.sh installs read the
   default branch, so they update when `main` does.
