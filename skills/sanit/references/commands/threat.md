# `sanit threat [feature]`

Describe the security assumptions and defensive priorities of the named
feature. Consider its relevant callers, boundaries and downstream effects.
Work read-only unless the user requests a documentation edit in a specific
scope.

1. Identify protected assets, data classes, actors and privileges, entry points,
   services, stores and trust boundaries. Mark policy and deployment assertions
   with their evidence or list them as open assumptions.
2. Describe realistic undesired outcomes as violated properties. For example,
   a request has effects on a resource outside the caller's allowed scope, or
   a dependency failure exposes data in errors. Identify preconditions and
   impact at the level needed to select defenses.
3. Map the most important outcomes to controls in the [local security
   index](../index.md). Prioritize required protections by impact and affected
   assets, and identify optional defense-in-depth separately. Ask for missing
   policy when the answer would change who has resource access.
4. Propose focused checks for permitted behavior, denials or dependency
   failure, and downstream effects. Record unresolved assumptions and the
   consequences for confidence in the model.
