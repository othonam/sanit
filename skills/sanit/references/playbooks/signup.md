# Enroll or invite a new account

Apply [authentication](../controls/SANIT-AUTHN-001.md), [authorization](../controls/SANIT-AUTHZ-001.md),
and [browser request intent](../controls/SANIT-CSRF-001.md) where applicable.

## Steps

1. Find the system that owns enrollment and the versions of its credential
   and invitation facilities. Identify whether sign-up is public or invited,
   what must be verified before activation, and which roles and memberships
   an enrollment may grant. Ask when any of those decisions change access
   and the project policy is missing.
2. Use the identity system's password rules and verifier if passwords are
   in scope, storing them only as slow, salted password hashes. Assign roles and membership from verified server-side policy.
3. Persist pending enrollment separately from the grant of protected access.
   Bind verification or invitation proof to the intended record and purpose.
   Verify and consume it with the activation or membership update.
4. Enforce identifier uniqueness at the persistence boundary, including
   under concurrent enrollment. Do not treat contact verification as
   identity proofing or silently link to an existing account on contact
   alone.

## Cases

| Case | Expected |
| --- | --- |
| Permitted enrollment | Activates only the intended account and membership |
| Stored password | Slow, salted password hash; no plain or fast digest |
| Pending enrollment | No protected access |
| Expired or already used proof | Rejected; existing accounts and privileges unchanged |
| Proof substituted for another record | Rejected; existing accounts and privileges unchanged |
| Caller-supplied role or tenant | Ignored or rejected; granted access follows server policy |
| Concurrent duplicate submissions | One account |
| Signup with contact details of an existing account | Not silently linked; public response reveals no more than policy allows |

Report the observed result of each case.
