# SANIT-INT-001 Check counts before conversion and arithmetic

Trace units and integer types from the input through parsing, allocation,
indexing and the receiving API. Reject negative counts before converting
them to an unsigned type. Verify that values fit the destination type
before narrowing. Set a workload limit independent of the machine limit.

For an unsigned range, first establish `offset <= capacity`, then require
`length <= capacity - offset`. For a size product, handle a zero factor
and establish that the other factor fits within the maximum divided by
the nonzero factor before multiplying. Use language-provided checked
operations where available. Handle rejected arithmetic before allocation,
pointer formation or copying.

Subtraction and decrement need their own check: an unsigned or
fixed-width result that falls below its minimum wraps to a very large
value, so `length - header` or `count - 1` must be preceded by a
comparison, not followed by one. This is distinct from overflow past the
maximum.

Exercise zero, exact limits and the next rejected value. Check output and state after each rejected request. Map an established wraparound or overflow past the maximum to CWE-190. Map CWE-191 when a subtraction or decrement result wraps below the minimum of its type. Apply [SANIT-MEM-001](SANIT-MEM-001.md) when an arithmetic result controls memory access.

CWE: CWE-190, CWE-191.
