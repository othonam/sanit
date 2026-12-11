# Run an external program with request data

Apply [command arguments](../controls/SANIT-SHELL-001.md),
[filesystem containment](../controls/SANIT-PATH-001.md),
[resource limits](../controls/SANIT-LIMIT-001.md) and
[security logging](../controls/SANIT-LOG-001.md). Before editing, state
which part of the command each request value is allowed to supply.

## Steps

1. Look for a library that does the job in process. If a child program
   is unavoidable, fix the executable and its working directory in code
   or trusted configuration.
2. Pass each request value as its own argument in an argument list. Never
   join values into one command string or hand a string to a shell. Put an
   end-of-options marker before values, and map free-form option names to
   a closed list.
3. When a value names a file, resolve it against the trusted base and
   check containment at open time before it reaches the child.
4. Bound the child with a timeout, an output size limit, a memory or
   process limit and a minimal environment. Kill and reap it on timeout.
5. Log the program, the exit status and a request identifier. Keep raw
   argument values and the child's output out of the log.

## Cases

Use harmless fixtures. Check which program ran and with what arguments.

| Case | Expected |
| --- | --- |
| Value with spaces and shell punctuation | Arrives as one literal argument; one child runs |
| Value that starts with a dash | Treated as data after the marker, not as an option |
| Filename that climbs out of the base | Refused before the child starts |
| Child that never exits | Stopped at the timeout; no orphan process remains |
| Child that prints far more than the cap | Output truncated at the cap; caller gets a bounded error |
| Failed run | Log holds status and request identifier, not the raw value |

Report the actual result of each case and any limit left unverified.
