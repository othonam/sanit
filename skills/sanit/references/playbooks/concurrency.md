# Make a shared-state operation safe under concurrency

For “Reserve the last available appointment,” use
[transaction integrity](../controls/SANIT-TXN-001.md) to keep the
[business invariant](../controls/SANIT-BIZ-001.md) and
[object permissions](../controls/SANIT-AUTHZ-001.md) valid through the
change. Define who can win, how a losing caller sees the outcome, and
which durable effect represents a successful reservation.

## Steps

1. Resolve the technology. Trace all writers and decide whether the
   shared state lives in process memory, a datastore, or multiple services.
   Resolve the datastore version, driver transaction boundary, actual
   isolation level, and framework retry behavior. Identify what protects
   an absent row or a multi-row predicate if the invariant depends on it.
   For PostgreSQL 18, use the documented transaction isolation guarantees
   and retry whole transactions on serialization failure within the
   operation's retry budget.
   [PostgreSQL transaction isolation](https://www.postgresql.org/docs/18/transaction-iso.html) · [PostgreSQL serialization failure handling](https://www.postgresql.org/docs/18/mvcc-serialization-failure-handling.html)
2. Use a conditional update, unique constraint, or isolation and locking
   appropriate to the invariant. Handle a failed conditional update
   explicitly.
3. Keep the critical section short and publish success from committed state.
4. Carry a stable operation identity across retries if effects must be
   idempotent.

**Counterexample.** Two replicas both read the same availability and each
uses a local lock before writing its reservation.

## Cases

Use two independent connections and a barrier so both requests attempt the
same reservation. Read persisted state after each case.

| Case | Expected |
| --- | --- |
| Two simultaneous attempts | One winner |
| The losing request | Sees the defined outcome |
| Success events | Exactly one |
| Rollback | No reservation persisted |
| Retryable conflict | Retried within the budget |
| Permission changed concurrently (where it can change) | Outcome follows the project's ordering and authorization policy |

Report the observed result of each case.

## Order of operations

```text
begin
conditionally claim the resource
if nothing was claimed, roll back, report the loss and stop
commit
publish success from committed state
```
