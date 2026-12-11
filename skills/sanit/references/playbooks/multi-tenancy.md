# Add or change a tenant-scoped operation

Apply [object authorization](../controls/SANIT-AUTHZ-001.md). Tenant
membership and the operation's resource policy must both allow access.

## Steps

1. Identify the trusted principal and how a request or job selects the
   active tenant. Trace membership and roles to their authoritative store.
2. Determine the actions allowed within one tenant and any explicitly
   authorized cross-tenant roles. Confirm that policy before changing access.
   Resolve the deployed framework, persistence and cache variants before
   relying on database policies or middleware for enforcement.
3. Resolve caller-provided tenant identifiers against current membership and
   use the resulting tenant context at each data boundary. Scope reads,
   writes and relationships to that context.
4. Carry the tenant context into cache keys, exports, search indexes and
   queued work where those paths are affected. Check the current
   authorization policy when deferred work runs.
5. If the service also uses database row policies, verify them with its real
   database role and connection-pool behavior.

## Cases

Use separate fixtures in two tenants. Check lookups, lists, writes, and any
affected caches or asynchronous effects.

| Case | Expected |
| --- | --- |
| Member performs an allowed action in their tenant | Succeeds within that tenant only |
| Caller without membership | Denied; no data returned or changed |
| Member lacking the action permission | Denied; no data changed |
| Same visible identifier in both tenants (if identifiers are tenant-local) | Resolves to the caller's tenant only |
| Revoked member | Refused within the policy's interval |
| Cache, export, index or queued work (where affected) | Carries and enforces the tenant context |

Report the observed result of each case.
