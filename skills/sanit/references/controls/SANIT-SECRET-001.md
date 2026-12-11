# Keep reusable credentials out of code

Retrieve reusable credentials from the application's approved secret provider at runtime. This includes embedded encryption and signing keys: load them from the key store, so that rotating one needs no code change. Keep them out of source, logs, diagnostics and exception details. Follow the existing rotation procedure if a real credential was exposed.

## Verification

Exercise startup with an injected test credential and with the credential absent. Inspect logs and reports for redaction. Use synthetic values in tests.

Map CWE-798 when the reviewed operation establishes this root cause. Treat a syntax match as a candidate until trust and configuration are traced.

Map CWE-798 when a literal credential, key or token, in any language or configuration format, is embedded in source or committed files and grants access beyond a test or placeholder.

Map CWE-321 when a literal key used for encryption, decryption, signing or MAC verification is embedded in source or committed files, as opposed to a login credential.

CWE: CWE-798, CWE-321.
