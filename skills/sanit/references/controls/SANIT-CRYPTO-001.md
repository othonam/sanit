# Select an appropriate security digest

Select a digest or authentication primitive from the project's reviewed cryptographic policy. Choose a dedicated password-hashing construction for password storage and a keyed MAC or signature for authenticity. Establish whether the digest is used for a security decision before applying this control.

Key strength and algorithm choice are separate decisions. A sound algorithm still fails when its key, modulus or curve is too small for the protection the data needs. An adequate key still fails when the algorithm or mode is broken or risky.

Randomness for security values is a third decision. Session identifiers, tokens, reset codes, keys, nonces and salts need an operating-system cryptographic generator. A general-purpose generator lets an observer predict later outputs from earlier ones.

## Verification

Exercise compatible inputs and the protocol's rejection behavior. Check algorithm configuration and migration of existing stored values.

Map CWE-328 when the reviewed operation establishes this root cause. Treat a syntax match as a candidate until trust and configuration are traced.

Map CWE-328 when a weak, legacy or unsalted hash or checksum, in any language, protects a value that a trust, integrity or password decision relies on.

Map CWE-326 when the algorithm is acceptable but the key, modulus or curve is shorter than the reviewed policy requires for the data's protection lifetime.

Map CWE-327 when the cipher, mode, signature scheme or protocol itself is deprecated, broken or risky regardless of key size.

Map CWE-338 when a non-cryptographic pseudo-random generator produces a value an attacker must not predict, such as a token, key, nonce or salt.

CWE: CWE-328, CWE-326, CWE-327, CWE-338.
