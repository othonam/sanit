# Add or change sign-in

Apply [authentication](../controls/SANIT-AUTHN-001.md), [browser sessions](../controls/SANIT-SESSION-001.md),
and [browser request intent](../controls/SANIT-CSRF-001.md) where applicable.
Route delegated identity changes through [OAuth and OIDC](oauth-oidc.md)
and "return to" targets through [redirects](redirects.md).

## Steps

1. Find the actual entry points, including API and alternate sign-in routes.
   Identify the credential verifier, account status rules, required factors,
   and where the authenticated context is created. Verify the installed
   framework's credential and session APIs before using them.
2. Use the verifier's supported credential checks. Ensure account status
   and all required factors succeed before issuing an authenticated session
   or API credential. Verify stored passwords against a slow, salted password
   hash. Keep any pending MFA state scoped to the sign-in
   transaction.
3. Apply verifier-side attempt limits and use a generic public failure
   across invalid credentials and ineligible accounts.
4. Replace any pre-authentication credential on successful sign-in.

## Cases

Run every case through the same entry point.

| Case | Expected |
| --- | --- |
| Eligible account signs in | Authenticated; any pre-authentication credential replaced |
| Stored password verifier | Slow, salted password hash; no plain or fast digest |
| Wrong credential | Generic failure; no authenticated session |
| Unknown account | Same public failure as a wrong credential; no session |
| Inactive or ineligible account | Generic failure; no session |
| Incomplete MFA (if factors are required) | No authenticated session |
| Attempts past the configured boundary | Refused by the verifier-side limit; no session |

Record which routes and limiter instances the test exercised.

For logout and session invalidation, see
[SANIT-SESSION-001](../controls/SANIT-SESSION-001.md). For sign-in,
enrollment and recovery, see [SANIT-AUTHN-001](../controls/SANIT-AUTHN-001.md).
