# `sanit review [scope]`

Evaluate whether a change preserves intended security behavior. Work read-only
with explicit files, `changed`, `staged` or explicit `all`, and optional exact
domain and CWE filters. Follow [detect's scope rules](detect.md) for snapshot
selection and report what was omitted.

1. Establish the affected entry points, actors, protected resources and policy
   from project evidence. Follow the [local security index](../index.md) to the
   applicable controls. Ask if missing policy changes who may access a resource.
2. Trace the active route and trusted state through enforcement and downstream
   effects. Examine the permitted path, denial and failure paths, and relevant
   regression tests. Compare the previous security behavior to the selected
   snapshot when the prior behavior is available. With staged scope, read each
   changed file with `git show :<path>`, even when the working copy looks
   identical. Identify surrounding context and its
   snapshot separately if it was needed.
3. Check for missing safeguards and changed assumptions even where an automated
   search has no rule. For example, a protected delete can preserve its HTTP
   status while mutating a row on the denied path. Evidence should establish
   both the response and stored state.
4. Prioritize supported concerns by impact. Report the relative location,
   security invariant, affected actor and effect, relevant control, and the
   behavioral test needed. Mark unresolved policy, scope or data-flow questions
   and state which checks were skipped. Give each concern a
   [finding status](#finding-status).

## Finding status

Give every concern exactly one status. A protected delete that returns 404
to another owner is the running example.

- **Confirmed**: a behavioural test observes the security property failing,
  for example another owner's delete returns 404 and the row is gone from
  storage. Name the test and its result.
- **Candidate**: the trace suggests a failure and no test has observed it,
  for example the delete query lacks an owner predicate but the route has
  not been exercised. Name the test that would settle it, such as "delete
  as another owner, then read the row through a separate connection".
- **Not a finding**: a behavioural test shows the property holding, or an
  extra safeguard is absent and an existing control already prevents the
  effect, for example a missing owner check in the
  handler when the database's row-level policy already rejects the delete.
  Offer it under [harden](harden.md), not as a defect.

A scanner match, a changed line, or a reviewer's reading is a candidate,
never a confirmed finding.
