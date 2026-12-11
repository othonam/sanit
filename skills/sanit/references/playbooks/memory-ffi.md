# Change a buffer, native parser, or foreign function boundary

Apply [bounded access and object lifetime](../controls/SANIT-MEM-001.md)
and [checked integer arithmetic](../controls/SANIT-INT-001.md). Before
editing, identify the native entry point and state how the caller and
callee will establish accessible capacity and ownership.

## Steps

1. Locate the actual native declaration and called implementation. Match
   the ABI, type widths, signedness, length units, error values and
   alignment. Resolve wrapper and library versions in the active build.
2. Identify who creates, initializes, mutates and frees each allocation,
   released exactly once on every path, with no leak or double free.
   Treat foreign lengths and return codes according to the API contract.
   Translate permitted empty input into an empty value before forming
   a view if the source uses a null pointer for that case.
3. Check represented lengths and resource limits before computing ranges
   or constructing pointers or slices. Expose a safe API over owned or
   correctly borrowed data when the foreign contract supports it.

## Cases

| Case | Expected |
| --- | --- |
| Ordinary input | Transferred intact |
| Empty input, including a null pointer where the source uses one | Empty value; no invalid view formed |
| Input at exactly the capacity | Accepted |
| Input one past the capacity | Rejected; nothing written |
| Length arithmetic that would overflow or underflow | Rejected before any range is computed |
| Failure partway through | State valid; resources released once, none leaked |
| Shutdown during a retained callback or asynchronous use (where applicable) | Completes in order; no use after free |

Report untested ABI, target and thread assumptions.

See [manual memory management](../runtime-traits.md#manual-memory-management)
and [fixed-width integers](../runtime-traits.md#fixed-width-integers). Keep any
compiler instrumentation separate from the required bounds and lifetime checks.
