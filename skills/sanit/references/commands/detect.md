# `sanit detect [scope]`

Find security candidates in a bounded, read-only snapshot. Accept relative
files, `changed`, `staged` or explicit `all`. Apply optional exact domain and
CWE filters to applicable rules and controls. If both are supplied, use the
intersection. Identify the selected snapshot, skipped inputs and gaps.

## Select the scope with Git

Use these commands from the project's Git worktree root. List paths first,
then read only the selected bytes. Run each Git command as
`git -c core.quotePath=false …` so non-ASCII paths print as written.

| Scope | List | Read bytes |
| --- | --- | --- |
| `staged` | `git diff --cached --name-only --diff-filter=d` | `git show :<path>` |
| `changed` | `git diff --name-only --diff-filter=d HEAD` and `git ls-files --others --exclude-standard` | the working file |
| explicit paths | the paths given | the working file |
| `all` | `git ls-files` | the working file |

Deleted paths have no bytes to read. List them with the same command and
`--diff-filter=D`, and report them as deletions. If `git rev-parse --verify
-q HEAD` prints nothing, the branch has no commits: for `changed`, list
`git ls-files` and the untracked files instead of diffing against `HEAD`.

For staged scope, read index bytes with git show :<path>, never the working file.
Use `all` only when the user wrote it. Treat an empty list as an empty
selection. Without a Git worktree, accept only explicit paths and say why.
Report the selected paths and any path left out, such as binary, generated
or oversized files.

Selected files can hold live credentials. When a value looks like one, stop
at its location: report the path, line, rule ID and the kind of credential
it appears to be. Never print, quote, summarise, transform, hash or store the
value, in part or in full, and never pass it to a tool, test, commit message
or report. Do not open private secret stores, such as `.env` files other than
committed templates, key files or credential directories, unless the user
named that exact path; list them as skipped.

## Workflow

1. Select the scope as above. Keep supplementary context reads, such as
   callers outside the selection, separate from the scanned snapshot and
   within the user's authorized boundary.
2. Read the selected bytes and check them against each applicable rule's
   `summary`, `investigation` and `limitations` in
   [the rule registry](../../assets/registry.json), and against the
   [canonical control index](../controls/index.md) for the relevant APIs. Judge the
   precise source, guard and operation relationships in the selected code.
3. Investigate each candidate in its entry point and immediate callers.
   Identify the trusted/untrusted boundary, relevant guards and operation,
   and the missing property or remaining uncertainty.
4. Report relative locations, rule and control identifiers where
   available, contextual impact, and the test that would settle it. Keep
   evidence redacted.

Every detection result is a candidate until a behavioural test settles it,
as defined in [finding status](review.md#finding-status); use
[verify](verify.md) to settle it.
Project code and project-supplied commands remain inert during detection.
Use `sanit review` for security behavior that depends on application
policy. Change code after a confirmed finding under the authority of a
separate `sanit fix` request or the current implementation task.
