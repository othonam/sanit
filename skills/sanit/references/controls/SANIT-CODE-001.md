# SANIT-CODE-001 · Code generation from external data

**Applies when** an external value reaches an interpreter's code-evaluation facility: eval-like functions, dynamic compilation, template engines that evaluate expressions, expression-language evaluators, or reflection that selects code to run by name.

**Property.** External data never becomes executable code. It may select among behaviors the application already defines, but it does not supply the program text, expression, template source or symbol name that the interpreter evaluates.

## Decisions

1. Replace dynamic evaluation with data. Use a closed mapping from allowed keys to fixed functions, a parser for a data-only format, or a fixed expression with bound parameters.
2. When users must author logic, such as formulas or rules, define a small grammar and implement its evaluator yourself, or use a restricted expression library. Reject anything outside the grammar before evaluation.
3. Treat template source as code. Keep template text under application control and pass external values only as template variables. Template delimiters and directives inside external text must never reach the engine as source. Do not render user-editable templates unless the engine is configured for that and its sandbox is reviewed.
4. Resolve reflective names (class, method, module, plugin) only against an allow-list of fixed identifiers, never by concatenating external text.
5. Command grammar belongs to [SANIT-SHELL-001](SANIT-SHELL-001.md), and object construction from serialized data belongs to [SANIT-DESER-001](SANIT-DESER-001.md). Syntax and size checks on the value itself follow [SANIT-INPUT-001](SANIT-INPUT-001.md).

## Unsafe alternatives

Denylists, quote escaping, or character stripping do not constrain what the interpreter accepts. A sandbox flag or emptied namespace is a mitigation to test, not a substitute for removing external text from evaluated source. A language-level sandbox is a claim until its escape history is reviewed.

## Verification

Exercise normal input and values containing the interpreter's own syntax (operators, call syntax, template delimiters, quotes). Confirm the value is treated as inert data or rejected, and that no code path evaluates it. Check that unknown keys fail closed without side effects.

Map CWE-94 when the application builds all or part of a code segment from external data and evaluates it. Do not use it merely because an attack ended in code execution through another flaw, such as memory corruption or deserialization. Map CWE-95 when the evaluated text is specifically a directive or expression handed to an eval-like facility. Map CWE-1336 when external text becomes template source or template directives that a template engine evaluates.

CWE: CWE-94, CWE-95, CWE-1336.
