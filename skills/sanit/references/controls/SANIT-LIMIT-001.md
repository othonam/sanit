# SANIT-LIMIT-001 Bound work before accepting or expanding input

Choose limits based on the actual operation and deployment capacity.
Apply request-body and part-count limits before invoking the parser.
Enforce limits on bytes read when consuming individual files or streams.
Include decoded size, nesting, expansion, processing time, temporary
storage, concurrent work and per-actor usage where they apply.

Treat declared lengths as hints to enforce alongside observed bytes.
Check the limits at the ingress and application layers that can allocate
the resource. Handle a rejected or interrupted operation before publishing
an object or committing application state. Clean up temporary state on
failure. For HTTP body size rejection, return the project's documented
413 response.

Bound each loop and retry by something that must change. A loop whose
exit depends on input that never arrives, a cursor that does not advance
or a condition that cannot become false runs forever, so give it an
iteration or time budget and a guaranteed progress step.

Pattern matching on external text can exhaust processing time without a
large input. A regular expression with nested or overlapping repetition
backtracks exponentially on a crafted string, so prefer a linear-time
matcher or bound the input length and match time.

Test the exact accepted limit and the next rejected value. Confirm that rejection keeps existing state and avoids publishing a partial result. Check the configured gateway and application server when either can buffer, transform, or read the body before the application. Map CWE-770 where allocation lacks limits or throttling at the relevant boundary. Map CWE-835 when a loop's exit condition cannot be reached for reviewed inputs or states, which differs from CWE-770 because no resource is allocated without a limit. Map CWE-1333 when a regular expression's worst-case matching time grows super-linearly on external input.

CWE: CWE-770, CWE-835, CWE-1333.
