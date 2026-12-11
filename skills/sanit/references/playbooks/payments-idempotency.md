# Payments and idempotency

For “Let a buyer retry checkout after losing the response,” apply
[business transitions](../controls/SANIT-BIZ-001.md),
[transaction integrity](../controls/SANIT-TXN-001.md),
[object authorization](../controls/SANIT-AUTHZ-001.md), and
[API event authentication](../controls/SANIT-API-001.md) when payments
are confirmed asynchronously. A retry must preserve one charge and
one fulfillment for the same authorized logical purchase.

## Steps

1. Resolve the technology: provider account, API generation and release,
   SDK, webhook format, datastore constraints, and ledger or order state.
   Confirm which operations accept an idempotency key, what counts as the
   same request, and when the provider can forget the key. For Stripe API
   v1, the [2025-09-30.clover reference](https://docs.stripe.com/api/idempotent_requests?api-version=2025-09-30.clover)
   documents reused results (including execution errors), parameter
   comparison, and key pruning after at least 24 hours. Check the API the
   integration actually uses.
2. Resolve amount, currency, order, and merchant account from trusted records.
3. Persist a scoped operation identity and the normalized request's immutable
   semantics before contacting the provider. Reuse the stored provider key
   across retries of that operation.
4. Bind fulfillment to a verified provider outcome for that order and
   account. Apply the same transition check for a callback or reconciliation.
5. If payment status is unknown or the provider key may have expired,
   reconcile the stored attempt before permitting a new one.

**Counterexample.** Checkout creates a fresh provider key on every retry
and marks the order paid when the browser returns from checkout.

## Cases

Use an isolated datastore and a provider double.

| Case | Expected |
| --- | --- |
| Two concurrent matching calls | One charge, one fulfillment |
| Retry after a lost response | Stored outcome or pending state |
| Same key with changed input | Conflict; no effect |
| Wrong account or order | No effect |
| Out-of-order notification | Order stays in a valid state |
| Response lost near key expiry | Reconciled before any new attempt |

Record what the double simulates and which provider guarantees remain
unverified.

## Order of operations

```text
persist operation identity and request semantics
call provider with the stored key
on verified outcome, check and apply the transition
fulfil once
```
