# Fetch an external URL or accept a webhook

For “Preview a partner URL” or “Accept delivery events from a provider,”
identify each network direction. Apply [destination policy](../controls/SANIT-NET-001.md)
and [TLS identity](../controls/SANIT-TLS-001.md) to outbound connections.
Use [API event authentication](../controls/SANIT-API-001.md) and
[transaction integrity](../controls/SANIT-TXN-001.md) on inbound delivery.
Set [resource limits](../controls/SANIT-LIMIT-001.md) in both directions.

## Steps

1. Resolve the technology. For fetches, find the actual client, resolver,
   proxy and egress policy, and which component follows redirects and opens
   the connection. For deliveries, identify the provider, account, endpoint
   secret source, payload version, and middleware that can change the body.
   Stripe's webhook verifier expects original body bytes. For Stripe
   snapshot events, check the version that rendered the event's data
   independently of the current API client version. Use the installed SDK
   and matching provider documentation.
2. Prefer configured destinations. When dynamic URLs are required, enforce
   destination policy at the connection point. Keep outbound secrets scoped
   to the recipient.
3. For inbound delivery, verify the bounded raw body before scheduling work
   or accepting account and type claims. Enforce a timestamp window, record each delivery ID and
   refuse a repeat, and send
   or accept sensitive data only over encrypted transport.
4. Record a verified delivery durably before acknowledging success, then
   apply the business effect idempotently.

**Counterexample.** A URL preview checks only the first destination. A
receiver uses parsed JSON for a verifier that expects original bytes.

## Cases

Use a stub transport outbound and synthetic signed fixtures inbound.

| Case | Expected |
| --- | --- |
| Allowed outbound request | Succeeds; unrelated headers absent |
| Redirect to a disallowed destination | Next connection never attempted |
| Valid delivery for the intended account and event type | Exactly one job |
| Invalid signature, replayed delivery ID, or timestamp outside the window | No job |
| Cleartext or downgraded transport | Refused; nothing sensitive sent |
| Other account or event type | No job |
| Duplicate verified delivery | One completed effect |
| Failure to record the delivery durably | Retryable response per the provider's contract |

Report the observed result of each case.

For an outbound request, prefer a server-managed destination identifier, as
[SANIT-NET-001](../controls/SANIT-NET-001.md) describes.
