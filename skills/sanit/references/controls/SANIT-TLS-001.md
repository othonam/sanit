# Verify the remote TLS identity

Keep chain and hostname verification active on outgoing connections. Some low-level TLS APIs verify the certificate chain but not the peer identity unless the expected host name or IP address is configured; set it, and test that a certificate for a different name is rejected. Configure trusted certificate authorities explicitly for private services. Send credentials and other sensitive data only over an encrypted channel: use a secure scheme and fail closed rather than downgrading to plain transport. Apply exceptions to the configured test transport and keep them out of production configuration.

## Verification

Use controlled test certificates to show the intended host succeeds and an untrusted or mismatched endpoint is rejected.

Map CWE-295 when the reviewed operation establishes this root cause. Treat a syntax match as a candidate until trust and configuration are traced.

Map CWE-295 when certificate or hostname verification is disabled, or replaced by a check that accepts any peer, on a connection that carries credentials or data in any language.

Map CWE-319 when sensitive data, such as credentials, tokens or personal data, is sent over a channel without transport encryption, for example a plain-text scheme or a downgrade fallback.

CWE: CWE-295, CWE-319.
