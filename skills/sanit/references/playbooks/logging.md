# Add or change security logging

Apply [log evidence handling](../controls/SANIT-LOG-001.md) and
[safe error disclosure](../controls/SANIT-ERR-001.md).

## Steps

1. Locate the logger, serialization format, queue and final sink in the
   active module. Identify their versions and the project's data
   classification and retention policy.
2. Define allowed events and fields.
3. Emit the result from the component that knows whether the transaction
   committed. Pass approved fields to the existing logger. Avoid recording
   full request, session or exception objects.
4. Verify the final formatter and sink instead of inspecting only the
   logging call.

## Cases

Check each case at the final sink.

| Case | Expected |
| --- | --- |
| Accepted event | Exactly one record with only allowed fields |
| Denied event | One record with its outcome; no sensitive value |
| Invalid input to the projection | Rejected; nothing written |
| Value containing line breaks | Cannot forge a second record |
| Any event | No secret, token, or full request, session or exception object |

Report the observed result of each case.

## Python projection example

For a JSON-lines sink that accepts one already serialized record, the
following Python standard-library projection accepts a correlation ID
assigned by trusted middleware and a fixed operation outcome.

```python
import json
from uuid import UUID


def audit_line(request_id, outcome):
    if not isinstance(request_id, str) or len(request_id) != 36:
        raise ValueError("Invalid correlation identifier.")
    if outcome not in ("committed", "denied", "failed"):
        raise ValueError("Invalid operation outcome.")
    return json.dumps({
        "event": "document_update",
        "outcome": outcome,
        "request_id": str(UUID(request_id)),
    }, separators=(",", ":"))
```

The example test exercises the projection. Integrate it with the
service's transport, storage, and retention controls.
