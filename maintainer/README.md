# Maintainer material

This folder is for people who change Sanit. It is not part of the installed
skill: users copy only `skills/sanit/`, and nothing here is read by an agent
at run time.

## What lives here

- `controls/SANIT-*.md`: one note per control in
  `skills/sanit/references/controls/`. Each note holds the control's mapping
  provenance (MITRE review dates, other dated sources and source links) and its `## Review samples`: one positive, one negative
  and one ambiguous code sample, each with the sentence that explains it.
- `schemas/`: the JSON Schemas that validate `skills/sanit/assets/registry.json`
  and findings.

## Rules

- When you change a control, update its note in the same change. A new
  control gets a new note.
- A rule change gives its positive, negative and ambiguous samples in the
  note of the rule's control.
- Keep review dates, source links and samples here, not in the installed
  control. The installed control keeps its guidance, `## Verification`, its
  `Map CWE-n when …` conditions (an agent needs them to choose the CWE) and a
  final `CWE:` line that matches the control's `cwes` in the registry.

## Support repository

Evaluations, the metrics scorecard, design records and project history live
in the support repository, `sanit-skill-project`. It is private.
