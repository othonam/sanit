# Add OAuth delegation or OpenID Connect sign-in

Apply [federated transactions](../controls/SANIT-FED-001.md) and
[token validation](../controls/SANIT-TOKEN-001.md). When a verified response
creates a browser session, apply [session lifecycle](../controls/SANIT-SESSION-001.md).
Apply [authorization](../controls/SANIT-AUTHZ-001.md) when granting local
access based on the verified identity or delegated scope.

## Steps

1. Identify the OAuth client, authorization server and resource server.
   For OIDC sign-in, identify the relying party and identity provider.
   Determine the client type and deployed provider and library versions.
   Check supported discovery, redirect, PKCE, issuer and nonce options for
   that configuration. Use a supported protocol adapter to handle the
   redirect, exchange, and token validation.
2. Trace the initiating request, callback, code exchange, and grant of
   local access. Apply the required transaction binding and validate token
   purpose at each consumer. Limit requested scopes and audiences to what
   the operation needs. Validate any "return to" target per
   [redirects](redirects.md).
3. Check issuer configuration and any optional UserInfo lookup. Require
   its subject to match the verified ID token.
4. Confirm how existing accounts may be linked before enabling the feature.
   Do not link by email alone or use an access token as proof of OIDC login.

## Cases

Use a local test provider or the project's approved integration environment.

| Case | Expected |
| --- | --- |
| Successful redirect and callback | Intended local access granted |
| Expired or missing transaction state | Rejected |
| Mismatched issuer | Rejected |
| Mismatched nonce (OIDC) | Rejected |
| Grant for a different audience | Rejected |
| Different permitted identity with the same email | Not linked to the existing account |

A denied callback creates no local account link, session, or grant. Record
which provider configuration and key rotation behavior were exercised.
