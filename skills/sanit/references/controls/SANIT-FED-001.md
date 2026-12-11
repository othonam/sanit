# SANIT-FED-001 Bind delegated authorization and federated identity to the initiating transaction

Apply this control to OAuth 2.0 clients or authorization servers and to
OpenID Connect (OIDC) relying parties or providers using browser redirects.
Only the intended issuer's response for the initiating client transaction
may grant delegated access or establish a local identity.

Use authorization code flow with S256 PKCE for new redirect-based clients.
Register exact callback URLs. Authorization servers apply exact matching,
with the native loopback port exception specified by RFC 9700. Bind the
flow to the initiating browser with transaction-specific state or the
applicable protocol mechanism. Store expected issuer, redirect URI, PKCE
verifier, and any OIDC nonce in trusted transaction context. Consume that
context once. For clients using multiple authorization servers, verify the
issuer identity in the authorization response or use distinct redirect URIs
where the issuer identification mechanism is unavailable. Use trusted
issuer metadata and endpoints both before and after the redirect.

For OIDC, use [SANIT-TOKEN-001](SANIT-TOKEN-001.md) and the ID token profile
to validate the issuer, audience, signature, expiration and any nonce sent
in the request. Apply the profile's additional checks for `azp` and
`auth_time` when applicable. Resolve identity by (`iss`, `sub`) and apply
the local account-linking policy. OAuth access tokens are for resource
servers. Establish an OIDC login from the verified ID token.

Verify that a valid flow reaches only its configured callback and that a response unrelated to the initiating transaction fails before session issuance or account linking. Map CWE-352 when cross-site request forgery is the root cause. Map CWE-346 when the code accepts a message, callback or response on the claim of its origin without verifying that origin against the expected issuer or registered source, and no more specific entry fits.

CWE: CWE-352, CWE-346.
