# Deserialize data at a trust boundary

Use a data-only format and validate it against the application's expected fields and types. Keep object-capable decoders within the trusted data boundary. Enforce size, depth and version limits before accepting decoded state.

## Verification

Verify a valid document and rejection of an unknown type, extra field or oversized document. Observe that rejection creates no application object or state change.

Map CWE-502 when the reviewed operation establishes this root cause. Treat a syntax match as a candidate until trust and configuration are traced.

CWE: CWE-502.
