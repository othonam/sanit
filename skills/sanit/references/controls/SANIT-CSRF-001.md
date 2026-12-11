# SANIT-CSRF-001 Verify browser request intent before mutation

For browser endpoints authenticated by cookies or other ambient credentials,
use the application's CSRF middleware or token mechanism before changing
state. Use the framework's session-bound token or another mechanism suited
to the actual credential and origin boundary. Handle missing and invalid
evidence before any mutation or downstream effect. Include sign-in,
sign-out, and account changes when they rely on browser state.

Use state-changing methods for mutations. Treat SameSite cookies as defense
in depth. Compare trusted origins exactly when origin validation is part of
the design. Use the configured application origin and the deployment's
trusted proxy rules. Exclude CSRF tokens from URLs and logs.

The method affects the risk. A browser sends a cross-origin `GET`, `HEAD`
or `POST`, the CORS-safelisted methods, without asking the server first.
A cross-origin `DELETE`, `PUT` or `PATCH`, or a request with a custom
header, triggers a CORS preflight that the server's CORS policy must
accept. For a route reachable only that way, check the CORS policy, any
method-override support and any `GET` or `POST` path to the same action
before calling a missing token a defect. With none of those, a token is
defense in depth: propose it rather than impose it on existing callers.

Test a legitimate request and requests with missing, wrong, and
other-session evidence. After denial, check both the response and
the state that would have changed. Map CWE-352 when the application
fails to establish request intent and a browser can attach the
authority needed for the action.

CWE: CWE-352.
