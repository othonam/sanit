# Issue or accept a JWT

Apply [token validation and lifecycle](../controls/SANIT-TOKEN-001.md) and
[resource authorization](../controls/SANIT-AUTHZ-001.md) when the token is
used to access a protected resource.

## Steps

1. Identify the token profile, issuer, consumer, and versioned JOSE
   library actually in use. Check which library operation verifies JOSE
   protection, which claims it validates, and which required claims need
   explicit configuration. If the token is an OAuth access token using
   RFC 9068, apply that profile including its `typ` check. Use
   [OAuth and OIDC](oauth-oidc.md) for ID tokens in federated login.
2. Configure the consumer's trusted key source and its algorithm, issuer,
   audience, lifetime, and required-claim policy. Reject a token intended
   for another consumer or purpose.
3. For signed and encrypted nested tokens when required by the profile,
   verify all required cryptographic operations. Account for retired keys
   and verifier caches during rotation.
4. Resolve the level of revocation the application needs before choosing
   a locally validated token for it.

## Cases

Use issuer-controlled test keys and a fixed clock.

| Case | Expected |
| --- | --- |
| Valid token | Accepted |
| Bad signature | Rejected |
| Missing required claim | Rejected |
| Wrong issuer or audience | Rejected |
| Valid token of a different profile or purpose | Rejected |
| Expired or not-yet-valid token | Rejected at the configured boundary |
| Key rollover | Follows the rotation policy for new and retired keys |
| Revoked token (if a revocation interval is committed) | Rejected within that interval |

A rejected credential never produces trusted identity or protected effects.

[RFC 8725, section 3](https://www.rfc-editor.org/rfc/rfc8725.html#section-3) · [RFC 9068, section 4](https://www.rfc-editor.org/rfc/rfc9068.html#section-4)

For verification, see [SANIT-TOKEN-001](../controls/SANIT-TOKEN-001.md).
