# Runtime traits

Identify which traits your language and runtime have. A project can have
several. When unsure whether a trait applies, read its section. Each adds
pitfalls its linked controls do not state; apply those controls too.

Reviewed against sources for language references current on 2026-12-10.

## Identify your traits

- Check the deployed runtime version; a pin states intent. Confirm what
  the installed library, driver and parser do before relying on a default.
- A project package environment isolates versions, not privileges:
  install and build code runs with the user's permissions.

## Manual memory management

Applies when code frees memory itself, holds raw pointers or views, or
crosses an unsafe or foreign-function boundary. Examples: C, C++.

- Track initialized length separately from capacity.
- Grow a buffer through a temporary, so a failed reallocation keeps the
  original.
- Keep untrusted text as length-bounded bytes until its encoding and
  terminator are checked.
- Decode external bytes field by field; never reinterpret them as a
  native record.
- Pass only constant format strings. Check bounded formatting for both
  error and truncation.
- Treat views, iterators and raw pointers as borrows. Container changes
  can invalidate them. A closure must not use borrows after
  their owner returns.
- Shared ownership keeps an object alive; it does not synchronize access.
- Keep unsafe code in a small boundary documenting the caller's
  invariants: ABI, layout, initialization, lifetime, aliasing, allocator.
- Stop exceptions and panics at a foreign boundary unless its ABI
  supports unwinding.
- Confirm the headers and libraries the build selects match the assumed ABI.

Controls: [SANIT-MEM-001](controls/SANIT-MEM-001.md) ·
[SANIT-INT-001](controls/SANIT-INT-001.md)

## Fixed-width integers

Applies when integers have a fixed width, so arithmetic can wrap or trap,
and signed, unsigned or narrower conversions may be implicit. Examples: C,
C++, Java.

- Check the range before the operation. Signed overflow in C is undefined,
  so a compiler may delete a check that tests the result.
- Some toolchains trap on overflow in debug builds and wrap in release.

Controls: [SANIT-INT-001](controls/SANIT-INT-001.md) ·
[C11 draft N1570, 6.5](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf) ·
[Rust reference, overflow](https://doc.rust-lang.org/reference/expressions/operator-expr.html#overflow)

## Explicit resource release

Applies when files, connections, statements, response bodies or handles
stay open until code releases them, garbage collector or not.

- Release each handle on every path, including errors and cancellation,
  with a scoped construct: destructor, `using`, `with`, `defer`, `ensure`.
- Give each allocation or handle one owner, with the matching release,
  before work that can fail.
- Some constructs commit or roll back but leave the connection open.
  Check committed state from another connection.
- Close response bodies and abandoned streams. A request timeout may stop
  at the headers; bound the body read's time and bytes.

Controls: [SANIT-MEM-001](controls/SANIT-MEM-001.md) ·
[SANIT-LIMIT-001](controls/SANIT-LIMIT-001.md)

## Error values and panics

Applies when failures arrive as ignorable return codes or error values,
or a shortcut aborts on bad input. Examples: C, Go, result types.

- Check every result before using output; conventions for failure differ.
  A failed cryptographic call stops the work.
- A read or write can move fewer bytes than asked. Loop or fail.
- Check errors from commit, row iteration, upload handling and close.
- An update or delete that matched no rows did not happen. Read the count.
- On request data, avoid unwrap shortcuts, unchecked indexing and
  unbounded recursion. Return an error.

Controls: [SANIT-ERR-001](controls/SANIT-ERR-001.md)

## Types not enforced at runtime

Applies when annotations, generics or nullability markers go unchecked at
runtime. Examples: type hints, erased generics, compile-to-untyped languages.

- Receive external data as an unknown value. Narrow it with a runtime
  schema or a guard over the full shape; derive static types from it.
- Casts and type or non-null assertions validate nothing. Keep an absent
  principal, claim or interop value nullable until checked.
- An erased generic cast checks only the container. Validate each element.
- A narrower static type keeps every runtime property. Project fields
  before serializing or logging.
- Brands and static-only checks are conventions; authorization and
  runtime validation still apply.
- Narrow a caught value before reading its properties.
- Type stripping runs ill-typed code. Run the strict type checker with the
  runtime's module resolution. The untyped runtime's sections apply too.

Controls: [SANIT-INPUT-001](controls/SANIT-INPUT-001.md)

## Implicit type coercion

Applies when values convert implicitly between strings, numbers, arrays
and null, or the parser builds arrays from parameter names. Examples:
loose equality.

- A parameter, form field or environment value expected as a string can
  arrive as an array, object or number. Treat each as external input and
  reject the wrong shape before casting.
- Compare with strict equality after validation.
- Check decoded values' runtime type before a binding API or an
  authorization decision.
- Read each value from its intended source. Merged collections let a
  query, body or cookie value override another.

Controls: [SANIT-INPUT-001](controls/SANIT-INPUT-001.md)

## Open objects and lenient decoders

Applies when objects are open maps keyed by data, share a prototype, or
are filled by name from a request.

- Copy allowed fields into a fresh record. Keep actor, tenant and
  server-owned fields in an immutable object request data cannot fill.
- Use a map or a prototype-free dictionary for arbitrary keys.
- Never merge external keys recursively into an object, even an empty one.
- A decoder may ignore unknown fields, match names case-insensitively or
  stop before trailing data. Set a policy and check for end of input.
- Store the principal in request state under a key only trusted code
  can write.

Controls: [SANIT-INPUT-001](controls/SANIT-INPUT-001.md) ·
[SANIT-BIND-001](controls/SANIT-BIND-001.md) ·
[SANIT-QUERY-001](controls/SANIT-QUERY-001.md) ·
[partial updates](playbooks/partial-updates.md)

## Native object serialization

Applies when a format can rebuild arbitrary objects. Examples: object
streams, pickling, tagged YAML, type names in JSON.

- A class filter on an object stream is a legacy restriction, not a fix.
- A format's safe-load mode still needs permitted types and aliases set.
- Accept polymorphic type information only for a closed set of types.
- XML parsers can fetch external entities and expand definitions. Disable
  external resources and set expansion limits on each factory used.

Controls: [SANIT-DESER-001](controls/SANIT-DESER-001.md)

## Runtime code evaluation

Applies when text can run as code, a file can load as code at runtime, or
a method can be called by a computed name.

- Keep include, require and import targets server-owned.

Controls: [SANIT-CODE-001](controls/SANIT-CODE-001.md)

## APIs that can invoke a shell

Applies when a process API can run a command line through a shell, or a
general open function accepts URLs, stream wrappers or command pipes.

- Learn each process API's default; some use a shell.
- On Windows a batch file runs through the command interpreter even from
  an argument-vector API. Use the documented path for batch files.
- Open local files with the explicit file API. Keep user-selected URLs and
  stream wrappers out of path arguments.

Controls: [SANIT-SHELL-001](controls/SANIT-SHELL-001.md) ·
[SANIT-PATH-001](controls/SANIT-PATH-001.md) ·
[Python subprocess](https://docs.python.org/3/library/subprocess.html#security-considerations)

## Randomness and cryptographic choices

Applies when code makes secrets or uses cryptography. A general-purpose
random function is usually not cryptographic.

- Make tokens, keys, nonces and reset codes with the cryptographic random
  source. Check that the call succeeded before using its output.
- Use a maintained cryptographic library and the project's approved
  algorithm for every primitive, not only digests.

Controls: [SANIT-CRYPTO-001](controls/SANIT-CRYPTO-001.md) ·
[SANIT-SECRET-001](controls/SANIT-SECRET-001.md)

## Generated object representations

Applies when records get automatic string, debug or serialized output, or
errors carry nested causes. Examples: data classes, derived debug output.

- Exclude secret fields from generated output, or use a redacting type.
- Project response fields explicitly. A default serializer emits all.
- Keep request objects, headers, dumps and exception context out of
  public errors and telemetry. Nested causes can carry credentials.

Controls: [SANIT-SECRET-001](controls/SANIT-SECRET-001.md) ·
[SANIT-LOG-001](controls/SANIT-LOG-001.md)

## Cancellation and async cleanup

Applies when the runtime has async functions, coroutines, tasks,
cancellation tokens or interruption.

- Pass the request's cancellation and deadline to owned tasks and calls.
- Rethrow a cancellation exception from broad catches and result wrappers
  after cleanup. Restore an interrupt flag you catch.
- Cancelling a task leaves a blocking call running. Set driver timeouts.
- Run blocking calls on a worker, not the event loop.
- Await operations whose failure affects the outcome. Handle stream errors.
- State can change across an await. Use a datastore transaction.
- Run work that outlives the request on a bounded worker with explicitly
  delegated authority, coordinated with its owner.
- Recheck invariants after cancellation and retry.

Controls: [SANIT-TXN-001](controls/SANIT-TXN-001.md)

## Shared-memory threads

Applies when threads, callbacks or tasks run in parallel over shared memory.

- Keep request state and identity in request-scoped storage.
- Synchronize shared mutable state, including maps.
- Match locks or atomics to the whole invariant, through a scoped guard.
  `volatile` does not synchronize threads.
- Keep thread-affine connections, statements and database contexts out of
  parallel work.
- Release a request-held lock, such as a session lock, before slow I/O.
- Run the race detector or thread sanitizer on concurrent paths.

Controls: [SANIT-TXN-001](controls/SANIT-TXN-001.md)

## Framework request handling

Applies when a server platform supplies the request pipeline, sessions,
uploads or queries.

- Authentication and authorization run in an ordered middleware or filter
  chain. Confirm the enforcing step precedes the handler on every route
  and internal dispatch, such as internal redirects and error pages.
- Configure the session store to reject identifiers it did not issue.
- Moving an upload can overwrite an existing file. Store it under a fresh
  server-generated name and refuse to replace.
- Inspect the query an object mapper generates for a scoped lookup;
  check that the tenant and owner predicates survive.

Controls: [SANIT-AUTHN-001](controls/SANIT-AUTHN-001.md) ·
[SANIT-SESSION-001](controls/SANIT-SESSION-001.md) ·
[SANIT-FILE-001](controls/SANIT-FILE-001.md)

## Browser script context

Applies when code runs in a web page.

- Any script in the origin can read web storage and cookies without
  HttpOnly. Keep credentials out of both.

Controls: [SANIT-SESSION-001](controls/SANIT-SESSION-001.md)
