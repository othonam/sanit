# SANIT-INPUT-001 Validate decoded input against the operation contract

Identify the raw bytes and parser reaching the operation. Bound decoding
before accepting a typed value. Check shape, presence, type, size, range
and business constraints at the boundary. Define how the caller can
distinguish omitted, null and empty values. Reject ambiguous duplicate or
unexpected fields where they can change the interpretation, including
fields that affect identity, ownership, or privileges.

Define normalization once and use the same canonical value in validation
and consumption. Bind fields explicitly to the use case. Review runtime
types even when the implementation has static types. Apply contextual
protection at the sink, including parameter binding or output encoding.

Verify ordinary input, each boundary value, and malformed or ambiguous input. Assert that rejection changes no protected state. Use [SANIT-LIMIT-001](SANIT-LIMIT-001.md) for resource bounds. Map a specific root cause when supported by the observed behavior. Map CWE-1287 when a value of an unexpected runtime type is accepted and consumed as the expected type. Map CWE-1286 when input is accepted without confirming that its structure is well formed for the format the consumer expects. Do not map CWE-20, which MITRE discourages.

CWE: CWE-1287, CWE-1286.
