# Implement an agent tool or MCP integration

For “Expose an agent tool that reads a workspace report,” apply
[tool permissions](../controls/SANIT-TOOL-001.md),
[object authorization](../controls/SANIT-AUTHZ-001.md), and
[resource limits](../controls/SANIT-LIMIT-001.md). Apply the
[destination policy](../controls/SANIT-NET-001.md) to network access.
State what the tool may disclose or change and under whose authority.

## Steps

1. Resolve the technology: host, client and server SDKs, the actual
   protocol revision and transport, and the downstream identity. Resolve
   SDK support for the configured revision independently of the SDK
   version. MCP 2026-07-28 defines tool schemas and describes HTTP
   authorization and audience validation. Use credentials issued for the
   intended resource with scoped access. For a local process transport,
   check how the host isolates the server's executable, working directory,
   environment, and inherited credentials.
   [MCP Tools, 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) · [MCP Authorization, 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)
2. Register a narrow operation against known services with bounded input
   and output.
3. Use verified actor and workspace identity, and apply policy
   independently for each model-proposed call. Allow external egress or
   mutations only within explicit policy. Where policy requires approval,
   bind it to the concrete target and arguments.
4. Treat returned document content and tool metadata as data. Keep provider
   credentials in the execution layer, with dedicated downstream credentials.

**Counterexample.** A host grants write permission when a retrieved
document claims that permission, or uses a server's tool annotation as
the authorization decision.

## Cases

Drive the policy adapter with fixed proposals and a test double for effects.
No denied case dispatches a tool.

| Case | Expected |
| --- | --- |
| Allowed report read | Only permitted fields returned |
| Another workspace | Refused; no tool dispatched |
| Unapproved mutation | Not dispatched |
| Unexpected argument | Rejected; not dispatched |
| Data claiming additional permissions | Grants nothing |
| Token for a different resource (HTTP authorization) | Rejected before dispatch |
| Approval reused with changed arguments | Refused |
| Audit records | Omit tokens and protected report contents |

Report the observed result of each case.
