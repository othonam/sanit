# SANIT-NET-001 · Constrain server-side destinations

Apply this network control when an external value can influence an outbound
URL, including a stored callback, redirect target, or discovery URL. Use
[SANIT-TLS-001](SANIT-TLS-001.md) for the peer's TLS identity.

**Property.** Each connection made for the operation reaches a destination
approved for that operation. Credentials and sensitive fields go only to
recipients authorized to receive them.

- Prefer a server-managed destination identifier with a fixed scheme, host,
  and port. If the feature requires public URLs, use a single consistent URL
  parser and have the component opening the connection enforce policy on the
  parsed destination and actual network peer. Reject unsupported schemes,
  ports, embedded credentials, unapproved domains, and addresses outside
  policy. In a public-only integration, deny non-public and
  infrastructure-reserved destinations, including across IP families.
- Check address policy as part of connecting. An application that checks an
  address separately and then lets the client resolve the name has lost
  that guarantee. When using a proxy, confirm which component resolves
  and connects. Disable automatic redirects unless required. Where
  required, reapply destination policy at every hop and construct headers
  for that hop from trusted configuration.
- Enforce [request budgets](SANIT-LIMIT-001.md) for redirects, connection and
  total time, and bytes returned. Apply an independent egress restriction
  where the deployment supports it. Keep inbound cookies and authorization
  headers out of unrelated outbound requests.

**Verification.** With a fake resolver and transport, exercise an approved
destination and policy-denied classifications, including a denied redirect
and a changed resolution result. Assert that the transport opens no
connection to a denied peer and record which component enforced the rule.
Verify accepted requests carry only permitted headers and that timeout or
size limits terminate the operation. A fake transport leaves deployed proxy
and firewall policy unverified.

Use CWE-918 when a server-side request can reach a destination outside its intended policy. Transport identity failures have their own control.

CWE: CWE-918.
