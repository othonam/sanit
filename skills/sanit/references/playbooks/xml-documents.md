# Accept, parse or produce XML

Apply [XML parsing and building](../controls/SANIT-XML-001.md),
[resource limits](../controls/SANIT-LIMIT-001.md) and
[file content handling](../controls/SANIT-FILE-001.md). Before editing,
identify every parser and every place that builds XML text.

## Steps

1. Configure each parser before it reads input. Disable document type
   definitions where the format does not need them. Where it does, turn
   off external entity and external subset resolution and network access
   during parsing.
2. Bound the document: total size, nesting depth and entity expansion,
   with a timeout. Stop the parse when a bound is reached.
3. Check the content type and the real format before parsing. Treat XML
   based containers such as office documents and archives of XML parts as
   untrusted, including the size of what they expand to.
4. Build output with a serializer that escapes text and attribute values
   for their context. Never join strings into markup.
5. Fail closed with a generic error. Do not return parser messages that
   quote file contents or internal addresses.

## Cases

Use harmless local fixtures and a listener you control.

| Case | Expected |
| --- | --- |
| Document with an external entity naming a local test file | Not resolved; file contents absent from the result |
| Document with an external entity naming a listener address | No connection made |
| Deeply nested entity expansion | Stopped at the configured bound |
| Oversized document | Rejected at the size cap |
| Value containing angle brackets and quotes in output | Escaped; no element or attribute added |
| Container whose parts expand far beyond the cap | Rejected; nothing extracted |

Report the actual result of each case and any parser setting left
unverified.
