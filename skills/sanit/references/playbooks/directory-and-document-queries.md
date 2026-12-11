# Query a document store or directory with request data

Apply [non-SQL query grammar](../controls/SANIT-QUERY-001.md) and
[object authorization](../controls/SANIT-AUTHZ-001.md). SQL has its own
playbook, [database search](database-search.md). Before editing, name the
query language and which positions in the query take request values.

## Steps

1. Build the query shape from fixed text. Let a request value fill only a
   scalar position, through the interface's bind mechanism where there is
   one.
2. Where no bind mechanism exists, escape for the exact grammar and
   position. A filter, a distinguished name and a path predicate each
   need different escaping.
3. Parse the body into a typed structure first and check the type. A
   string field must not accept an object, an array or an operator key.
4. Map field names, sort keys and operators from a closed list.
5. Add the principal's owner or tenant scope to the query itself, and
   check each returned record against the actor's rights.

## Cases

Compare result counts and read back the data the actor must not see.

| Case | Expected |
| --- | --- |
| Value with grammar metacharacters | Matches only as literal text; same count as a plain miss |
| Object holding an operator where a string belongs | Rejected before the query runs |
| Filter value that tries to add a clause or a wildcard | No widened result; other users' entries absent |
| Sort key or field name outside the list | Refused; default order used |
| Another owner's matching record | Absent from results |
| Another tenant's matching record | Absent from results |

Report the actual result of each case and any grammar position left
unverified.
