# Sanit

[![skills.sh](https://skills.sh/b/othonam/sanit)](https://skills.sh/othonam/sanit)

The security vocabulary for coding agents. Sanit is one Agent Skill with
playbooks for ordinary feature work, eight commands for focused follow-up,
and local detection.

Official site: [sanit.sh](https://sanit.sh)

Version 0.1.0, the first public release. See the [changelog](CHANGELOG.md).

## Install

Run one of these from the target project.

```sh
# From skills.sh
npx skills add othonam/sanit

# With the Sanit installer
npx sanit-cli install
```

The installer finds the agents in the project (`.claude/` or `CLAUDE.md` for
Claude Code; `.agents/`, `.codex/` or `AGENTS.md` for Codex) and copies the
skill it ships with, so the version you install is the package version.
It needs Node.js 18.17 or later, uses no network and runs nothing from your
project.

```sh
npx sanit-cli install --dry-run              # show what it would write
npx sanit-cli install --agent claude-code    # choose the agent
npx sanit-cli install --agent codex --global # install for your user
npx sanit-cli install --force                # replace an older copy
```

Sanit is a directory of Markdown and data. It needs no build step and no
runtime, so you can also copy it by hand:

```sh
# Codex
mkdir -p .agents/skills && cp -R /path/to/sanit/skills/sanit .agents/skills/

# Claude Code
mkdir -p .claude/skills && cp -R /path/to/sanit/skills/sanit .claude/skills/
```

Sanit follows the Agent Skills format, so other agents that load skills
from a directory can use the same folder. Only `skills/sanit/` is installed;
`maintainer/` holds sources, review samples and schemas for contributors.

## Try it on a feature

Start a session in the target project and give the skill a normal request.

- Codex: `$sanit Add a search for my documents by exact title.`
- Claude Code: `/sanit Add a search for my documents by exact title.`

## What changes in the implementation

Before edits, Sanit identifies the entry point, the relevant security
property, and a test that can observe it. It uses project policy and
the controls and playbooks that apply, whatever the language or framework.
Where policy determines who can access a resource, the feature plan needs
that policy before proceeding.

The skill is language-agnostic. Its offline
[controls and playbooks](skills/sanit/references/index.md) state required
behaviour and cases to test. A single file of
[runtime traits](skills/sanit/references/runtime-traits.md) covers the
language properties that change a control, such as manual memory management
or types that are not enforced at runtime.

## Commands

Give the command and its target after the skill name. A plain feature
request follows the default implementation workflow.

| Command | Use | Authority |
| --- | --- | --- |
| `init` | Propose project context for `SANIT.md` | Preview before writing |
| `detect changed` | Find candidates in working changes | Read-only |
| `review staged` | Review security properties in the staged change | Read-only |
| `fix` | Correct a confirmed finding and verify the affected behavior | Scoped edits |
| `harden` | Apply a scoped defensive improvement | Scoped edits |
| `verify` | Evaluate security test evidence and report missing checks | Separately authorized tests |
| `explain` | Explain a control or a finding | Read-only |
| `threat` | Trace trust boundaries for a feature | Read-only |

After implementing a feature, run `detect changed`, investigate candidates
in context, `fix` a confirmed finding, then `verify` its regression.

### Examples

The examples use Claude Code's `/sanit`; in Codex, write `$sanit` instead.
A scope is `changed`, `staged`, explicit `all`, or one or more paths, and a
CWE narrows it to one weakness.

```text
/sanit init                                   # propose SANIT.md, write only after approval
/sanit detect changed                         # candidates in your working changes
/sanit detect staged CWE-89                   # staged change, SQL injection only
/sanit detect all                             # whole project, only when asked explicitly
/sanit review src/documents/                  # does this code keep its security behaviour?
/sanit threat document sharing                # trust boundaries of a feature
/sanit explain CWE-639                        # the mechanism behind a weakness
/sanit explain src/documents/search           # the security properties of this code
/sanit verify changed                         # which security tests exist, which are missing
/sanit fix CWE-89 in src/documents/search     # fix a confirmed finding, test first
/sanit harden staged                          # a scoped defensive improvement
```

A typical round after a feature:

```text
/sanit detect changed
/sanit verify the candidate in src/documents/search
/sanit fix the confirmed finding in src/documents/search
/sanit verify changed
```

## Local detection

`detect` selects a change with plain Git commands and reads it against the
rule descriptions and controls shipped with the skill. It honours staged
index bytes, working changes, explicit files, and explicit `all`, and keeps
inspected project code inert. Every result is a candidate until
a behavioural test settles it.
[Detection workflow](skills/sanit/references/commands/detect.md)

## What Sanit is not

- Not a scanner. Detection is an agent reading the change against the
  shipped rule descriptions; every result is a candidate until a test
  settles it, and it can miss issues.
- Not a substitute for security review, penetration testing or a
  dedicated static analysis tool.
- Guidance, not enforcement. Results depend on the agent and model
  following it; Sanit cannot stop an agent that ignores it.

## Project context and evidence

Use the optional `SANIT.md` context to record decisions such as tenant
membership, roles, and required security tests. Use `init` to propose it.
The installed Markdown works without project hooks.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) and the
[code of conduct](CODE_OF_CONDUCT.md). Report vulnerabilities privately as
described in [SECURITY.md](SECURITY.md).

## License

Sanit is licensed under the [Apache License 2.0](LICENSE).
