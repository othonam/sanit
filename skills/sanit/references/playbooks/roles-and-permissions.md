# Grant, change or revoke a role, or add an admin action

Apply [object authorization](../controls/SANIT-AUTHZ-001.md),
[server-side session lifecycle](../controls/SANIT-SESSION-001.md),
[security logging](../controls/SANIT-LOG-001.md) and
[browser request intent](../controls/SANIT-CSRF-001.md). Before editing,
state who may grant which role to whom, and which actions need it.

## Steps

1. Take the acting principal from authenticated server context. Check
   that the actor may perform this grant, on this target, in this tenant.
   Do not let an actor grant a role above their own or change their own.
2. Take the role from a closed list on the server. Never accept a
   free-form role or permission name from the body.
3. Put the check on the admin action itself, not only on the page or menu
   that links to it. Deny by default when no policy applies.
4. After a grant, change or revoke, apply it to existing sessions and
   tokens of the target: end them or reload their rights at the next use.
5. Require the browser request-intent check on the endpoint. Log who,
   what, target and outcome, including denials, without secrets.

## Cases

Read back the target's role and rights after each denial.

| Case | Expected |
| --- | --- |
| Permitted admin grants a listed role | Applied; event logged |
| Ordinary user calls the admin action directly | Denied; nothing changed |
| Actor grants a role above their own, or themselves | Denied; role unchanged |
| Role name not in the list | Rejected; nothing changed |
| Admin of another tenant | Denied; target unchanged |
| Revoked user's existing session | Loses the right at next use |
| Cross-site request without the intent proof | Rejected; nothing changed |

Report the actual result of each case and any cache left unverified.
