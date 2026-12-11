# Restrict redirect destinations to trusted locations

A redirect or "return to" target that comes from the request, such as a query parameter, form field, header or stored preference, lets an actor send a signed-in user to a site the actor controls. The link starts on the trusted origin, so the user has no visible cue.

Prefer an opaque key that the server maps to a destination from trusted configuration. When a free-form target is unavoidable, accept only a relative path on the same origin, or a destination whose scheme, host and port match an allow-list held in configuration. Parse the target with the same parser the redirect uses, then compare the parsed parts. Do not test the raw text.

Reject every form that a browser reads as an absolute location:

- scheme-relative targets that start with two slashes;
- backslash variants, which many browsers normalize to slashes;
- embedded credentials, control characters, tabs and newlines;
- encoded forms that decode into any of the above, and unexpected schemes.

Apply the same rule wherever the value is used again, including post-login, logout, error and language-switch flows. Fall back to a fixed default destination when validation fails. Never echo the rejected value.

## Verification

Request the redirect with a same-site path, an absolute external URL, a scheme-relative URL, a backslash form, an encoded form and an allow-listed host with a look-alike suffix. Assert that only the first, and the allow-listed host, produce the intended location, and that the others land on the default.

Map CWE-601 when a redirect destination is built from a value an actor controls and the response can send the user to a host outside the intended allow-list. Do not use it when the target is fixed in server configuration, or when the sole problem is that the redirect is cached or logged.

CWE: CWE-601.
