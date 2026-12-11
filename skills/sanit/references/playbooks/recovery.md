# Recover access or reset a forgotten password

Apply [authentication](../controls/SANIT-AUTHN-001.md),
[browser sessions](../controls/SANIT-SESSION-001.md),
[API credential lifecycle](../controls/SANIT-TOKEN-001.md), and
[browser request intent](../controls/SANIT-CSRF-001.md) where applicable.

## Steps

1. Identify whether the application or identity provider verifies recovery
   and revokes credentials. Confirm which methods satisfy the account's
   required assurance, which sessions or tokens must be retired, and which
   account changes require independent notification. Use supported recovery
   facilities for the installed version when they meet those requirements.
2. Rate-limit initiation and verification and use the same public initiation
   response across account states. Deliver proof only through an approved,
   previously verified route or use an approved identity verification method.
   Use a random, short-lived, single-use proof bound to the account and
   recovery purpose. Protect proof in storage and exclude it from telemetry
   and referrers. If a link delivers proof, use a configured HTTPS origin and
   defer credential changes until the user confirms the action.
3. Commit the credential change and proof consumption together. Apply the
   required session and token revocations and notify the subscriber through
   the applicable notification channel. Avoid activating a full session by
   default. Follow the normal sign-in policy after a password reset. Store the new
   password as a slow, salted password hash.

## Cases

| Case | Expected |
| --- | --- |
| Valid recovery | Credential changed and stored as a slow salted hash; required sessions and tokens stop working within the interval |
| Expired proof | Rejected; credentials unchanged |
| Proof already used | Rejected; credentials unchanged |
| Proof for another account or purpose | Rejected; credentials unchanged |
| Simultaneous submissions of one proof | Exactly one succeeds |
| Initiation for an existing and an unknown account | Same public response |

Record notification and provider behavior separately if they were outside
the test boundary.
