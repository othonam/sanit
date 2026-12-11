# SANIT-ERR-001 Preserve state and redact external error details

At each application boundary, distinguish invalid input, denial,
conflict, a transient dependency failure and unexpected failure as the
protocol and application policy require. Enforce consistent public
details when revealing existence or identity would disclose protected data.
Use stable error codes and a trusted correlation identifier. Keep
internals, credentials, protected records and upstream diagnostics out
of public messages.

Propagate failed operations to the transaction or resource owner so it
can roll back or compensate. Retry only when the operation's effect and
idempotency rules permit it. Use the approved diagnostic sink with
[SANIT-LOG-001](SANIT-LOG-001.md) for bounded internal evidence.

Install a top-level handler at each entry point. An exception that no
code catches reaches the runtime's default handler, which may print a
stack trace, abort a worker mid-transaction or skip a security check and
continue, so the failure either leaks or fails open. Convert it to a
generic denial and release held state.

Exercise the documented errors through the real entry point. Check the response, persisted state and downstream effects. Use CWE-209 when an error exposes sensitive information. Map CWE-248 when an exception that no code handles escapes to the default handler and the reviewed effect is a crash, a skipped check or an abandoned operation, rather than the disclosed content that CWE-209 covers.

CWE: CWE-209, CWE-248.
