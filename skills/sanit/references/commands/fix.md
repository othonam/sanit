# `sanit fix [finding or CWE]`

Fix a confirmed weakness under the user's existing task authority. Act only
on a finding whose [finding status](review.md#finding-status) is confirmed,
and begin by reproducing its failing test. Send a candidate to
[verify](verify.md) first.
Resolve the finding or exact CWE to the relevant code and applicable control
in the [local security index](../index.md). A CWE is a starting point for
identification. Confirm the affected behavior and authorized files before edits.

1. Check the observed code path and version against the finding. Identify the
   actor, operation, expected policy and root cause. If the candidate is a safe
   lookalike or ownership policy is unresolved, record that status and pause
   the dependent edit. Get the policy decision when it changes access.
2. State the security property to restore and required permitted behavior to
   preserve. Use the existing project policy and supported framework and driver
   APIs. Keep the fix and test edits within the authorized task.
3. Before changing any code, add a focused behavioral regression through
   the actual entry point or closest representative boundary. Exercise an
   ordinary permitted case and the rejected case or security-sensitive
   input. Assert the relevant side effect or absence of one. For example,
   test that an authorized owner can delete their row and that a request
   from a different owner leaves the row in storage. Run it with local
   synthetic data and observe it fail on the current code. If it cannot run
   safely, say so and ask before editing. A finding confirmed elsewhere
   still needs this run in the project.
4. Make the smallest root-cause change, preserve the established contract,
   and run the authorized regression and relevant existing tests. Follow
   [verify](verify.md) to report the actual test outcomes, any skipped cases,
   and remaining uncertainty. A matcher result or a changed line alone cannot
   demonstrate the regression.

Apply authorized project edits and verify them with the project's own
tests.
