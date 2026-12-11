# SANIT-AUTHN-001 Verify account control before granting authentication

Apply this control to local authentication, enrollment, recovery, and
authenticator changes. When an identity provider owns an operation, apply
this control at that boundary and use [SANIT-FED-001](SANIT-FED-001.md) at
the relying party. A protected action must see an active account at the
assurance level and freshness required by policy.

Verify credential evidence with the configured identity system. Maintain
pending authentication state on the server until all required checks pass.
Apply the same policy through alternate routes and fallback methods.
Throttle failed attempts at the verifier across application instances,
including enrollment and recovery challenges where guessing is possible.
Avoid revealing account status through public responses, including materially
different timing or behavior. Keep credentials out of telemetry.

Use a supported salted, deliberately slow password hashing and
verification API for locally stored passwords, never a fast general-purpose
digest. Preserve its work-factor and migration settings, and rehash on
login when the stored cost is below policy. When
SP 800-63B-4 applies, use its password length and blocklist requirements
for the verifier's authentication mode. Bind enrollment and recovery
proofs to one account and operation, expire them,
and consume successful proofs atomically with their state change. Confirm
new credentials or recovery channels before activating them. Require the
policy's authenticated or recovery proof before binding or replacing an
authenticator. Apply [SANIT-SESSION-001](SANIT-SESSION-001.md) when an event
issues or changes a browser session.

Verify success as well as unknown accounts, invalid or incomplete proof,
expired and used challenges, alternative entry points, and attempt limits.
Confirm that failed operations leave credentials, privileges, and sessions
unchanged. Record any identity-provider settings or infrastructure behavior
that the test did not exercise.

Map CWE-306 when a critical function lacks authentication and CWE-288 when
an alternate path skips an authentication control enforced elsewhere. Use
CWE-307 for an ineffective limit on authentication attempts. Map CWE-640
when a forgotten-password recovery flow lets someone other than the account
holder reset or take over the account. Review it as recovery-specific. Map
CWE-916 when stored password verifiers use a hash whose computational
effort is too low, such as a fast digest or a work factor below policy.

CWE: CWE-306, CWE-307, CWE-288, CWE-640, CWE-916.
