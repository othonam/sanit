# Protected deletion

For a request such as “Let a user delete a saved search,” load
[object authorization](../controls/SANIT-AUTHZ-001.md). Ask about
ownership, delegation or tenant policy when the answer changes who may
delete.

## Steps

1. Identify the trusted principal, the permitted action, the target and
   the transaction. State the specific denied case before coding.
2. Take the principal from authenticated server context, never from the
   request.
3. Delete with a scoped mutation that carries the owner and tenant, or
   use a transaction that keeps the policy decision valid through commit.
4. Treat a zero-row result as a failed match. Follow the service's
   existing policy for denial and for absent records.
5. Emit a success event only on successful commit. Preserve existing CSRF
   controls on cookie-authenticated endpoints.

## Cases

Use fresh data for each case. Read back protected state after every denial.

| Case | Expected |
| --- | --- |
| Permitted actor deletes their own row | Deleted; unrelated rows survive |
| Signed-out caller | Denied; nothing deleted |
| Another owner in the same tenant | Denied per the service's denial policy; nothing deleted |
| Another tenant (if tenants exist) | Denied per the service's denial policy; nothing deleted |
| Actor whose role lacks delete permission (if roles exist) | Denied per policy; nothing deleted |
| Any denial, when the feature emits events | No success event |

Report the actual result of each case and any transaction behavior left
unverified.
