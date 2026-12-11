# `sanit verify [scope]`

Assess claimed security behavior from the available evidence. Accept explicit
files, `changed`, `staged` or explicit `all`, and optional exact domain and CWE
filters. The default workflow is read-only. Use trusted local tests with the
project and tool permissions in force. Test edits require user authority for
those edits.

1. Name the requirement, selected snapshot and entry point, and resolve the
   applicable control in the [local security index](../index.md). Tie every
   observation to the bytes, configuration and test environment it exercised.
   Report when a trusted test ran on different bytes from the reviewed snapshot.
2. Check the relevant permitted behavior, denied or otherwise sensitive
   behavior, visible response, and downstream effect. Use synthetic local
   data and the project's normal behavioral checks. For each obligation record
   the test name, status, evidence source and a concise explanation. Preserve
   each failed, skipped or missing check with its reason.
3. Record [scan](detect.md) results as separate evidence. A scan with no
   candidates supplies only the covered scanner evidence. Keep behavioral
   test gaps, excluded files, missing engines and unresolved control
   applicability visible when summarizing the result.

Report each behavioural check by name with its observed status: passed,
failed, skipped or missing. With no observed test, report the evidence as
missing. An observed test settles a candidate's
[finding status](review.md#finding-status): a test that shows the property
holding makes it not a finding, and a test that shows it failing confirms
it. A candidate that no test can reach stays a candidate, with the reason.
