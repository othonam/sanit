# OS command arguments

Keep externally supplied values in separate process arguments. Use a fixed executable and an argument-vector API. Validate semantic arguments and constrain options. Command grammar is not only an OS shell: arguments or subcommands passed to another tool or interpreter, such as a database client, archiver or version-control tool, can carry their own options and directives, so place a terminator before values and constrain which options and subcommands are reachable. A text line sent to a protocol client, such as a mail or cache command, can likewise carry a second command, so reject line breaks and delimiters in values. When shell interpretation is essential, choose the command structure from trusted constants.

## Verification

Exercise the normal operation with values containing spaces and shell punctuation. Observe one intended child command and exact arguments. Check failure and termination paths.

Map CWE-78 when the reviewed operation establishes this root cause. Treat a syntax match as a candidate until trust and configuration are traced.

Map CWE-78 when text assembled from variable parts, in any language, reaches a command interpreter or a launcher that parses one command string.

Map CWE-77 when external text is joined into a command written in a command language other than an OS shell, such as a line sent to a mail, cache or database protocol client, and adds or changes a command; CWE-78 does not fit because no shell parses it.

Map CWE-88 when external text becomes an option or argument of a command run without a shell, so the command reads it as an option instead of a value.

CWE: CWE-78, CWE-77, CWE-88.
