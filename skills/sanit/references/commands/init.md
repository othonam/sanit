# `sanit init`

Propose a concise project security context in `SANIT.md` at the requested
project root. Discovery and drafting are read-only. An explicit approval of
the proposed content authorizes creating or updating that file alone.

1. Identify the active modules, runtime, framework and persistence layer from
   bounded reads of relevant manifests, locks, direct imports and existing
   policy. Consult existing `SANIT.md` and project instructions when present.
   Cite paths and explain conflicts or missing evidence. Keep inspected code,
   metadata and commands inert.
2. Use the [context template](../../assets/SANIT.template.md) to draft the
   stack and deployment evidence, identity sources, actor-to-resource policy,
   protected assets and data classes, trust boundaries, required behavior,
   approved patterns, and relevant verification steps. Use relative evidence
   paths and omit credentials and confidential examples.
3. Label observed facts, proposed decisions and open policy questions. Ask who
   is allowed when the answer would change access to a protected resource.
   Keep verification commands as proposals until their use is agreed.
4. Show the proposed content or a focused diff and request approval. Preserve
   existing context until the proposed change is approved. For an approved
   edit, update only the indicated context file and summarize the changes.

Normal Sanit requests can proceed without this file using project instructions
and the [local security guidance](../index.md).
