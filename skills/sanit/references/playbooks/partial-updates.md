# Update a record from a request body or merge objects

Apply [writable field limits](../controls/SANIT-BIND-001.md),
[object authorization](../controls/SANIT-AUTHZ-001.md) and
[input validation](../controls/SANIT-INPUT-001.md). Before editing, list
which fields of the record the caller may change and which the server
owns.

## Steps

1. Write an explicit allow-list of fields for this operation. Copy only
   those from the body. Keep separate input shapes for create and update.
2. Take server-owned fields, such as owner, tenant, role, price and
   verified flags, from the session, route or stored record, never from
   the body.
3. Check that the actor may change this record, and that each changed
   field is one the actor may change. Rights to the record do not imply
   rights to every field.
4. When merging, skip keys that name an object's prototype or
   constructor, check keys are own properties before descending, and
   prefer targets without a prototype or a map type.
5. Validate type, range and length of each accepted field, and reject
   unknown fields or ignore them by documented policy.

## Cases

Read back the stored record after every case.

| Case | Expected |
| --- | --- |
| Body with only permitted fields | Those fields change; others stay |
| Body that adds a server-owned field | That field unchanged |
| Body with an unknown field | Rejected or ignored by policy; not stored |
| Merge input with prototype-naming keys, nested | A fresh empty object gains no attributes |
| Another owner's record | Denied; record unchanged |
| Field the actor may not change, on their own record | Denied; field unchanged |

Report the actual result of each case and any merge path left unverified.
