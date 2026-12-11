# SANIT-TOOL-001 · Enforce agent tool permissions outside the model

Apply this AI and tool security control when model output can propose a
tool call or when retrieved data or tool results are returned to a model.
Ordinary calls outside an agent workflow still use the project's access
and input checks.

**Property.** Model text and retrieved content cannot grant permission.
Each tool effect stays within the verified actor's policy, approved
arguments, destination, and explicitly delegated authority.

- Expose purpose-specific tools with typed, bounded arguments. Restrict
  availability by configured server identity and capability, and enforce
  [object permissions](SANIT-AUTHZ-001.md) at invocation. Derive the
  principal from trusted runtime context. Give tools separate, minimal
  downstream credentials and enforce network and storage policy in the
  execution environment.
- Interpret model output as a proposed call. Validate it before execution.
  Where policy requires user confirmation, show the concrete action,
  resource, destination, and effect, and bind the decision to the normalized
  arguments and actor. A material change requires a fresh decision.
- Treat tool descriptions, annotations, retrieved instructions, and
  results as untrusted data. Validate structured outputs and bound all
  outputs before use. Prevent those values from changing tool availability,
  bypassing approval, or setting the next call's authority. Project only
  fields safe for the model, caller, and any external destination. Keep
  credentials and sensitive content out of telemetry.

**Verification.** Use a fake model or fixed proposed calls through the
real policy adapter, with stubbed tools. Exercise an allowed read and
denials for a mismatched actor, malformed arguments, or an unapproved
effect. Return inert data that claims additional authority and assert
that the next decision still follows policy. Check tool invocation counts,
scoped credentials, and redacted output.

Use CWE-250 when the application actually executes with privileges the operation does not require. Analyze tool authorization and credential handling as their own root causes. Tool-output trust and prompt injection do not get a general CWE mapping from this control.

CWE: CWE-250.
