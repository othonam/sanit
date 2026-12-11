# `sanit harden [scope]`

Improve the defensive baseline within the user's authorized scope. Select
explicit files, `changed`, `staged` or explicit `all`, with optional exact
domain and CWE filters. Establish current policy and deployment evidence from
the selected snapshot before considering changes.

1. Trace the relevant boundary and identify the existing protection. Use the
   [local security index](../index.md) to confirm applicable requirements and
   versioned capabilities. Describe any concrete weakness as a defect with
   evidence and a [fix](fix.md) path. Explain the additional property delivered
   by an optional defense-in-depth improvement, including preconditions and
   compatibility or operational costs.
2. Pick the smallest in-scope action that addresses the user's request and
   preserves permitted behavior. Confirm any missing policy that changes
   resource access before editing. Propose, and do not apply, a change that
   alters responses for existing permitted callers, such as a newly required
   header or token; state its compatibility cost and ask. Restrict edits to the authorized project
   scope and actual framework, driver or infrastructure APIs in use.
3. Add or extend a focused regression at the affected boundary. Show that the
   change enforces the new property while preserving the normal allowed path.
   Follow [verify](verify.md) to record observed results, skipped checks and
   open assumptions.

Apply only authorized project edits and run only authorized checks.
