# SANIT-AUTHZ-001 · Authorize the operation on the resource

Apply this authorization control when a request can view, change, or delete
protected records. Public data still needs a verified decision about which
rows and fields are public. Authentication mechanisms themselves are outside
this control.

**Property.** Only a principal allowed by project policy can perform the
requested action on this resource in the active context. Denial leaves
protected state and associated effects untouched.

Derive the principal from authenticated server context. Use the existing
action and resource policy and validated tenant membership. A caller-supplied
owner or tenant ID is an input requiring verification. Constrain reads and
mutations at the persistence boundary where possible. If policy and mutation
are separate operations, preserve their consistency across concurrent changes
with a suitable transaction or conditional update. End processing on denial
or policy failure. Emit success events only for a committed, authorized change.
Optional defense in depth includes database policy enforcement with tests for
the connection identity actually used by the application.

A check that exists can still evaluate the wrong subject, action, resource
or scope: it compares against the wrong owner, tests read permission for a
write, or stops at a parent when the child differs. Role and privilege
assignment is itself an operation: a caller may grant, invite or elevate
only up to the authority the caller holds, and a request field naming the
role is an input requiring verification.

A logged-in check alone leaves object permissions unresolved. Reusing a
broad list query for a protected lookup can expose another owner's record.
Exercise allowed access, unauthenticated access, another principal in the
same tenant, and a principal outside the tenant where these boundaries
apply. Assert response visibility, persisted rows and downstream effects.

Map CWE-862 when the required authorization check is absent. Map CWE-639 when the system lets a user reach another user's record by changing the key that identifies it. Map CWE-863 when a check is present and the reviewed code shows it evaluating the wrong subject, action, resource or scope; CWE-862 does not fit because a check runs. Map CWE-266 when the system assigns a role or privilege beyond the assigning actor's own authority. Authorization depends on business policy and requires manual interpretation.

CWE: CWE-862, CWE-639, CWE-863, CWE-266.
