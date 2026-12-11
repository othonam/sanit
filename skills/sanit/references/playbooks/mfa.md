# Add or change multi-factor authentication

Apply [authentication](../controls/SANIT-AUTHN-001.md),
[browser sessions](../controls/SANIT-SESSION-001.md), and
[browser request intent](../controls/SANIT-CSRF-001.md) where applicable.
Use the [recovery playbook](recovery.md) for lost factors.

## Steps

1. Identify who verifies factors and what assurance policy covers sign-in,
   step-up, factor binding and removal, and recovery. Resolve the installed
   identity provider or WebAuthn library and its supported configuration.
   Use a phishing-resistant method such as WebAuthn when policy requires
   phishing resistance.
2. Bind the pending challenge to the account, transaction, and operation.
   Require the policy's recent authentication or verified recovery before
   modifying factors. Verify control of a new factor before activating it.
3. For WebAuthn, enforce the expected challenge, origin, RP ID, and user
   verification policy with the library's complete validation procedure.
   For one-time codes, throttle attempts and reject a code already accepted
   during its validity window.
4. Create or elevate the session only after the required ceremony
   completes. Notify the subscriber of factor changes as required by policy.

## Cases

| Case | Expected |
| --- | --- |
| Enrollment | Factor active only after control is verified |
| Sign-in or step-up with the factor | Session created or elevated |
| Reused challenge or code | Rejected |
| Expired challenge, or one from another account or operation | Rejected |
| Incomplete factor sequence | No session or elevation |
| Unrelated origin or RP ID (WebAuthn only) | Rejected |
| Factor change without recent authentication | Refused; factors unchanged |
| Alternate sign-in and recovery routes (all enabled ones) | Enforce the same factor policy |

Every denial leaves factors and session assurance unchanged.

[W3C WebAuthn Level 2, relying party operations](https://www.w3.org/TR/webauthn-2/#sctn-rp-operations) · [NIST SP 800-63B-4 authenticator events](https://pages.nist.gov/800-63-4/sp800-63b/events/)
