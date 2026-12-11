# Evaluate expressions, render templates or load code by name

Apply [code generation from external data](../controls/SANIT-CODE-001.md),
[browser output encoding](../controls/SANIT-HTML-001.md) and
[input validation](../controls/SANIT-INPUT-001.md). Before editing, state
what the caller may choose and what stays fixed program text.

## Steps

1. Prefer data over code. Replace evaluation with a closed mapping from
   allowed keys to functions the application already defines.
2. When users must author formulas or rules, define a small grammar and
   reject anything outside it before evaluation. Do not hand request text
   to a general evaluator.
3. Keep template source under application control and pass request
   values only as variables. Delimiters and directives inside a value
   must stay literal text. For user-authored templates, review the
   engine's restrictions first.
4. Resolve a module, class or method name only against a fixed allow-list
   of identifiers, never by joining request text.
5. Encode rendered output for the context where it lands, and check
   length and type of each value before it is used.

## Cases

Use harmless markers, never destructive payloads.

| Case | Expected |
| --- | --- |
| Value holding template delimiters and an arithmetic marker | Rendered as literal text; the marker is not computed |
| Formula outside the grammar | Rejected before evaluation; nothing executed |
| Name not on the allow-list | Refused; nothing is loaded |
| Name that differs from an allowed one by case or a path prefix | Refused; no near match is loaded |
| Value with markup in rendered output | Encoded for its context; shown, not executed |
| Overlong or wrong-type value | Rejected by validation before it reaches the engine |

Report the actual result of each case and any engine setting left
unverified.
