# SANIT-API-001 · Authenticate and scope incoming API events

Apply this API security control to signed or MAC-protected callbacks that
submit events or request work. Use the destination control for outgoing
deliveries and the application's authentication and authorization controls
for ordinary user requests.

**Property.** Only a verified event for the intended integration, account,
and event type can enter the workflow. Repeated delivery cannot repeat the
same protected effect.

- Bound the body before buffering. Preserve the exact representation
  required by the provider's verification API and verify before trusting
  any fields or scheduling work. Use keys from endpoint configuration and
  the provider's maintained verifier. Enforce the provider's freshness rule
  when its authenticated envelope includes a timestamp. Support the
  provider's bounded key overlap during rotation where configured.
- Validate the authenticated event's schema, expected environment, type,
  and provider account. Derive tenant association from a trusted mapping.
  A verified envelope makes its claims attributable to the provider.
  Business state still determines which effect is allowed.
- Use a durable delivery claim scoped to the provider and account. Accept
  for asynchronous processing only after the verified delivery is durably
  recorded. Commit the business effect idempotently using
  [SANIT-TXN-001](SANIT-TXN-001.md). A freshness window and a delivery ID
  solve different problems. Multiple distinct provider events can also
  refer to the same business effect.

**Verification.** Use synthetic provider fixtures and a controlled clock.
Exercise the valid form, invalid authenticator, stale signed timestamp
where supported, unexpected account or type, delivery duplicate, and
failure to record acceptance. Assert that denied deliveries create no job
or mutation and that a valid retried delivery has one business effect.

Capture-replay is a separate failure from a bad signature. A valid
delivery that an observer captured, or that was logged, can be sent again
and the receiver accepts it a second time, because nothing binds the
message to a freshness window or to single use. Verification passes, so
the signature checks do not catch it. Close it with the freshness rule
above together with the durable delivery claim.

Map CWE-294 when a captured, validly authenticated delivery or token is accepted again because it has no enforced timestamp window and no single-use claim. Use CWE-347 for a missing or incorrect cryptographic signature check. Use CWE-354 for a missing or incorrect integrity check value where that is the actual mechanism, such as a webhook MAC. A correctly verified event applied to the wrong state or account requires its own root-cause mapping.

CWE: CWE-347, CWE-354, CWE-294.
