# Change browser session issuance or logout

Apply [server-side session lifecycle](../controls/SANIT-SESSION-001.md)
and [browser request intent](../controls/SANIT-CSRF-001.md).

## Steps

1. Trace how the application verifies identity and where it issues the
   browser credential. Determine which authentication events require
   replacement, which operations require reauthentication, and the
   applicable timeout and revocation policy.
2. Use the framework's supported session and CSRF facilities where
   they meet the policy. Check cookie scope and transport, credential
   storage, and whether all instances enforce the same server-side
   lifetime and revocation state.
3. Protect sign-in and sign-out mutations with the existing CSRF
   mechanism where applicable. Replace the credential after verified
   sign-in. On logout, invalidate the relevant server-side record
   before clearing the cookie. Keep object authorization where the
   authenticated request accesses protected data.

## Cases

| Case | Expected |
| --- | --- |
| Fresh session | Authorizes requests |
| Verified sign-in | Credential replaced |
| Retired credential | No longer authorizes requests |
| Session reaches the configured expiry | Terminated by the server |
| Denied logout, such as a failed CSRF check | Session intact |
| Successful logout | Honours the current-session or all-sessions policy |

Report the observed result of each case.

For a browser session, see [SANIT-SESSION-001](../controls/SANIT-SESSION-001.md).
Treat delegated identity, password validation, and API tokens as
separate boundaries. Consult the actual identity provider and
token lifecycle when the request changes either.
