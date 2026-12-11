# SANIT-TXN-001 · Preserve invariants across concurrency and retries

Apply this concurrency and transaction control to competing updates,
retried requests, and operations that publish messages or call another
service. [SANIT-BIZ-001](SANIT-BIZ-001.md) defines which state transitions
are allowed.

**Property.** The invariant holds at every commit. Concurrent requests
cannot both claim an exclusive operation, and recovery preserves a single
logical effect for an operation that must be idempotent.

- Locate all writers, including workers and administrative paths. Protect
  the check and update with one atomic operation when possible, such as
  a conditional mutation or unique constraint. For multi-record invariants,
  choose locking or isolation that covers the predicate through commit.
  A process-local mutex can protect memory shared in that process. A
  multi-replica database invariant needs enforcement across replicas.
- Use a durable operation identity, scoped to the principal or tenant
  where appropriate, and bind it to immutable request semantics. A caller
  supplying the same key with different semantics must receive a conflict.
  Reauthorize access to an existing result before returning it.
- Retry an aborted transaction from the start with bounded attempts. Keep
  irreversible work outside retried database transactions. When a change
  must publish an event, commit the event to an outbox with the change
  and deduplicate on delivery. For external side effects, preserve a
  stable provider operation key where supported. Reconcile ambiguous
  outcomes before making a fresh attempt. The database rollback covers
  only effects inside its transaction.

**Verification.** Run allowed competing requests through independent
connections and coordinate their timing at the check/write boundary.
Assert the committed invariant, return values, and durable effects. Test
rollback, bounded retries, and lost acknowledgement after a commit. Use
the actual datastore and isolation settings to verify its guarantees.

Map CWE-367 when a checked condition can change before the protected use. MITRE allows the broader CWE-362 class only with careful review. Inspect its children when the weakness involves a different synchronization failure. Idempotency problems without a competing access need a separate root-cause analysis.

Map CWE-362 when concurrent executions share a resource without adequate synchronization and the failure is not a check-then-use gap (CWE-367) or a more specific child of CWE-362.

CWE: CWE-367, CWE-362.
