# SANIT-CRYPTO-001 maintainer notes

Installed control: [SANIT-CRYPTO-001](../../skills/sanit/references/controls/SANIT-CRYPTO-001.md).

## Mapping

[CWE-328](<https://cwe.mitre.org/data/definitions/328.html>)
[CWE-326](<https://cwe.mitre.org/data/definitions/326.html>)
[CWE-327](<https://cwe.mitre.org/data/definitions/327.html>)
[CWE-338](<https://cwe.mitre.org/data/definitions/338.html>)

Reviewed 2026-12-10 against [MITRE CWE-328, edition 5.0](https://cwe.mitre.org/data/definitions/328.html).

Reviewed 2026-12-10 against [MITRE CWE-326, edition 5.0](https://cwe.mitre.org/data/definitions/326.html).

Reviewed 2026-12-10 against [MITRE CWE-327, edition 5.0](https://cwe.mitre.org/data/definitions/327.html).

Reviewed 2026-12-10 against [MITRE CWE-338, edition 5.0](https://cwe.mitre.org/data/definitions/338.html).

## Review samples

Positive (Java):

```java
MessageDigest md = MessageDigest.getInstance("MD5");
byte[] tag = md.digest((secret + body).getBytes(StandardCharsets.UTF_8));
boolean ok = Arrays.equals(tag, received);
```

Positive because a broken hash is the only integrity check on the message and the secret is merely prepended.

Negative (Go):

```go
mac := hmac.New(sha256.New, key)
mac.Write(msg)
tag := mac.Sum(nil)
ok := hmac.Equal(tag, received)
```

Negative because it uses the standard library's keyed HMAC over SHA-256 for authenticity and a constant-time comparison.

Ambiguous (Python):

```python
import hashlib
etag = hashlib.md5(body).hexdigest()
cache[etag] = body
```

Ambiguous because MD5 is harmless as a cache identifier, but unsafe if anything treats equal digests as proof the content is the same or trusted.

Positive (Python), CWE-338:

```python
import random
token = "".join(random.choices(ALPHABET, k=24))
```

Positive because the module's default generator is not cryptographically secure, so enough observed tokens reveal the state, so later ones are predictable.

Positive (Java), CWE-327:

```java
Cipher c = Cipher.getInstance("AES/ECB/PKCS5Padding");
c.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(key256, "AES"));
```

Positive because ECB mode maps equal plaintext blocks to equal ciphertext blocks, so the risky mode reveals patterns even though the 256-bit AES key is not undersized.

Positive (Java), CWE-326:

```java
KeyPairGenerator g = KeyPairGenerator.getInstance("RSA");
g.initialize(1024);
```

Positive because RSA is an acceptable algorithm but a 1024-bit modulus is below current strength guidance, so the key is within reach of factoring.
