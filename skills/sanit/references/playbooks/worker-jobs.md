# Process jobs and retries

For “Generate a report in the background,” apply
[object authorization](../controls/SANIT-AUTHZ-001.md),
[bounded decoding](../controls/SANIT-DESER-001.md),
[transaction integrity](../controls/SANIT-TXN-001.md), and
[resource limits](../controls/SANIT-LIMIT-001.md). Identify the producer
and the worker principal, and establish the policy that lets the worker
act after the request ends. Ask when the project has no policy for a
requester's access changing before execution.

## Steps

1. Resolve the technology: broker version, client, queue or topic
   permissions, payload schema, acknowledgement mode, redelivery, retry
   and dead-letter settings. In RabbitMQ 4.2 with AMQP 0-9-1, publisher
   confirms cover broker acceptance and consumer acknowledgements cover
   handling. A confirm can arrive for an unroutable publish; verify
   returned-message handling if queue delivery is required. An
   unacknowledged delivery can return after the worker loses its channel.
   [RabbitMQ confirmations](https://www.rabbitmq.com/docs/4.2/confirms) · [RabbitMQ access control](https://www.rabbitmq.com/docs/4.2/access-control)
2. Accept a versioned payload with a known job kind, durable operation ID,
   and resource reference.
3. Re-establish the tenant and authorization from trusted state or explicit
   bounded delegation. Scope broker and worker permissions to the operation.
4. Commit the effect or durable handoff before acknowledging success.
5. Set bounded retries, backoff, concurrency, per-job deadlines, and a place
   to investigate permanent failures with minimal retained data. Apply the
   same authorization and idempotency checks to an operator replay.

**Counterexample.** A worker treats a tenant field in the message as
proof of access and acknowledges before committing output.

## Cases

Run each case through the worker entry point.

| Case | Expected |
| --- | --- |
| Authorized job | Only the permitted resource changed or exported |
| Invalid schema | Terminal disposition; no retry loop |
| Job outside the delegated scope | Nothing changed |
| Failure before commit, then redelivery | One durable effect |
| Failure after commit, before acknowledgement, then redelivery | One durable effect |
| Requester's access revoked before execution | Follows the stated policy |

Exercise acknowledgement timing on the actual broker when available.

## Order of operations

```text
validate the payload
re-establish authorization from trusted state
skip if the operation identity already committed
commit the effect
acknowledge
```
