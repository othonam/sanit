# SANIT-MEM-001 Preserve bounds and object lifetime

Before reading or writing through a pointer or view, establish the live
object, valid range, alignment, initialization and access permissions.
Check both the source and destination against their actual bounds before
forming an interior pointer. A count obtained from external input does
not establish an allocation's size.

Identify the owner and matching release API. Keep borrowed data within
its owner's lifetime. Transfer ownership explicitly or copy into owned
storage before handing it to a longer-lived callback. If a foreign call
retains a pointer or callback, honor its registration and teardown
protocol. Check aliasing and concurrent access across both languages.

Treat any pointer, handle or optional value that can be null or absent
as unusable until a check on that path proves otherwise. Make that check
at the boundary where the value enters, before the first dereference or
unwrap, and fail cleanly when it is missing.

Releasing the same allocation twice corrupts the allocator's bookkeeping,
so an error path and its caller must not both free a pointer; clear or
transfer ownership at the first release. A different failure is never
releasing memory at all: an allocation that is not freed on every exit,
including early returns and error branches, grows until the process or
host is starved.

Review the success and error branches. Exercise zero length, exact
capacity, one past capacity and cleanup on failure using valid allocations.
Run the project’s memory instrumentation where supported. An instrumented
pass covers the exercised paths and inputs.

Map CWE-125 when a read is demonstrated outside the object's bounds. Map CWE-787 when a write is demonstrated outside them. Map CWE-416 when memory is accessed after its release. For size or offset arithmetic, also apply [SANIT-INT-001](SANIT-INT-001.md). Map CWE-476 when a pointer or optional value that may be null is dereferenced without a prior check. Map CWE-415 when the same allocation is released twice, which is distinct from CWE-416, where released memory is used. Map CWE-401 when memory stays allocated after its last use because some path never releases it, which is distinct from CWE-772, where the lost resource is not memory.

CWE: CWE-125, CWE-787, CWE-416, CWE-476, CWE-415, CWE-401.
