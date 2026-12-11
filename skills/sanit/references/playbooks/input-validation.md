# Validate input at a new or changed boundary

Apply [decoded input rules](../controls/SANIT-INPUT-001.md),
[resource limits](../controls/SANIT-LIMIT-001.md) and
[safe errors](../controls/SANIT-ERR-001.md).

## Steps

1. Trace the request, parser, runtime type, and receiving operation.
   Identify the exact parser version, defaults, coercions, and
   duplicate-field behavior. Bound regular-expression cost and loop exits
   on external input.
2. Parse once using the existing boundary adapter. Reject fields or values
   outside the use case before executing it.
3. Use explicit field mapping when creating a model. Check identity and
   authority separately from data shape.
4. Use the receiving SQL, HTML, filesystem, or command API's
   context-specific defense.

## Cases

Test the real parser and serializer configuration.

| Case | Expected |
| --- | --- |
| Ordinary request | Accepted |
| Value at the exact limit | Accepted |
| Value one past the limit | Rejected; protected state unchanged |
| Wrong runtime type | Rejected; protected state unchanged |
| Ambiguous input, such as a duplicate field or repeated parameter | Rejected; protected state unchanged |
| Input built for worst-case matching or a non-terminating loop | Completes within the time bound or is rejected |
| Unexpected field | Rejected or ignored per the use case; never mapped onto the model |

Report the response and stored state observed for each case.

For request shapes, see
[types not enforced at runtime](../runtime-traits.md#types-not-enforced-at-runtime).
