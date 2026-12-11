# Change failure handling for a service operation

Apply [safe external errors](../controls/SANIT-ERR-001.md) and
[log evidence handling](../controls/SANIT-LOG-001.md).

## Steps

1. Locate the application error mapper, transaction boundary, downstream
   effects and retry policy. Resolve the framework exception types and
   error defaults.
2. Map known failures to the application's public contract. Return minimal
   stable details and an approved correlation identifier. Handle
   unexpected exceptions at each entry point and fail closed, with a generic
   denial, so none reaches the default handler mid-operation.
3. Stop before success events or callbacks when authorization, validation,
   persistence, or integrity fails. Keep retryability tied to observed and
   expected effects.
4. Use a bounded, redacted internal diagnostic for triage.

## Cases

| Case | Expected |
| --- | --- |
| Success path | Public contract returned |
| Expected failure | Minimal stable details and a correlation identifier |
| Failure after partial work | Rolled back or compensated; no premature side effects |
| Unhandled exception mid-operation | Mapped failure; no skipped check or abandoned state |
| Missing or disabled diagnostic sink | Access policy unchanged |

Report the public details and stored state observed for each case.
