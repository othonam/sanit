# SANIT-SESSION-001 Enforce the browser session lifecycle at the server

Issue a fresh session credential only after a verified authentication event.
Replace the credential after authentication or privilege changes. Invalidate
its predecessor so each request can rely on the current authentication state.
Generate opaque handles with a cryptographic random source and protect them
as bearer credentials. Exclude them from URLs, logs, and response bodies.

Set appropriate Secure, HttpOnly, SameSite, and cookie scope attributes.
Send the session cookie with Secure on every response served over HTTPS and
with HttpOnly so page scripts cannot read it.
Choose absolute and inactivity limits according to the authentication policy
and enforce them at the server. A cookie expiry only guides the browser.
On logout and other required revocation events, invalidate server-side
state and clear the browser cookie. For self-contained credentials, design
revocation and cache behavior around the actual invalidation requirement.

Verify issuance after successful authentication, a fresh credential after
rotation, expiry at the precise boundary, and rejection after server-side
revocation. Exercise two independent sessions when logout should revoke
only the current one. Apply [SANIT-CSRF-001](SANIT-CSRF-001.md) to
cookie-authenticated mutations. For protected resources, apply
[SANIT-AUTHZ-001](SANIT-AUTHZ-001.md) after establishing identity.

Map CWE-1463 when the timeout value is unsuitable for the required
session lifetime. Map CWE-1464 when an expected invalidation event fails
to retire a session. Map CWE-384 where an externally influenced
pre-authentication identifier persists into the authenticated session.

Map CWE-1004 when a cookie carrying a session credential is issued without the HttpOnly attribute. Map CWE-614 when such a cookie is issued in an HTTPS session without the Secure attribute.

CWE: CWE-1463, CWE-1464, CWE-384, CWE-1004, CWE-614.
