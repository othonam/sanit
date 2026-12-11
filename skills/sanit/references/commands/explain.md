# `sanit explain [CWE or code]`

Explain the security property and mechanism for a specific CWE identifier or
the requested code. Read only the requested evidence and any bounded context
needed to establish the active entry point and policy.

1. Look up exact identifiers in the installed registry and follow the
   [local security index](../index.md) to the mapped controls and relevant
   trait and playbook guidance. State any missing mapping or version evidence.
2. Describe the input, actor, trusted state, boundary, and operation. Explain
   the conditions under which the mechanism matters and the possible impact
   in this code. Explain what the surrounding safeguards establish and what
   remains unverified.
3. Give a secure alternative using the applicable control and the confirmed
   APIs. Describe an observable verification using ordinary and security-
   sensitive cases and relevant side effects. Use local, synthetic examples
   suitable for validating defensive behavior. Keep repository changes outside
   this workflow.
