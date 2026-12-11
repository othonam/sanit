# Sanit

The security vocabulary for coding agents. Sanit is one Agent Skill with
playbooks for ordinary feature work, eight commands for focused follow-up,
and local detection.

Version 0.1.0, the first public release. See the [changelog](CHANGELOG.md).

## Try it on a feature

Sanit is a directory of Markdown and data. It needs no build step and no
runtime. From the target project, copy the skill for your agent.

```sh
# Codex
mkdir -p .agents/skills && cp -R /path/to/sanit/skills/sanit .agents/skills/

# Claude Code
mkdir -p .claude/skills && cp -R /path/to/sanit/skills/sanit .claude/skills/
```

Sanit follows the Agent Skills format, so other agents that load skills
from a directory can use the same folder. Only `skills/sanit/` is installed;
`maintainer/` holds sources, review samples and schemas for contributors.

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

Installation and command presentation were inspired
by [Impeccable](https://github.com/pbakaus/impeccable).

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) and the
[code of conduct](CODE_OF_CONDUCT.md). Report vulnerabilities privately as
described in [SECURITY.md](SECURITY.md).

## License

Sanit is licensed under the [Apache License 2.0](LICENSE).
