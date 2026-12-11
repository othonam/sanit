# SANIT-BIZ-001 · Enforce business state transitions

Apply this business-logic control to operations that advance a lifecycle,
claim a limited entitlement, or initiate a protected effect. Obtain the
project's transition and entitlement rules if the answer changes what a
caller can do.

**Property.** Only actions whose prerequisites hold can advance a
resource. Values controlling money, entitlement, or fulfillment come from
the authoritative records for that operation.

- Write down the allowed actions, actors, source and target states,
  prerequisites, and effects. Resolve economics or entitlement from
  authoritative data and recheck any permitted client selection against it.
  Follow [SANIT-AUTHZ-001](SANIT-AUTHZ-001.md) for access to the resource.
- Apply the transition rule at every entry point, including requests,
  callbacks, workers, and administrative paths. A UI guard is a display
  decision. The service enforces the transition before writing state or
  issuing the effect.
- Keep prerequisites valid through commit using
  [SANIT-TXN-001](SANIT-TXN-001.md). Define how to handle duplicate, late,
  and out-of-order notifications. If current state cannot establish the
  right transition, defer and reconcile with an authoritative source.

**Verification.** Exercise the complete allowed path and a valid-looking
action with unmet prerequisites through each affected entry point. Verify
that rejected actions leave state and downstream effects unchanged.
Where work can arrive late or twice, verify that terminal state and
entitlements remain consistent.

Use CWE-841 when required workflow steps or their ordering can be bypassed and no more specific mapping fits the root cause. Consider independent authorization and concurrency checks based on evidence.

CWE: CWE-841.
