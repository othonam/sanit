# SANIT-SECRET-001 maintainer notes

Installed control: [SANIT-SECRET-001](../../skills/sanit/references/controls/SANIT-SECRET-001.md).

## Mapping

[CWE-798](<https://cwe.mitre.org/data/definitions/798.html>)
[CWE-321](<https://cwe.mitre.org/data/definitions/321.html>)

Reviewed 2026-12-10 against [MITRE CWE-798, edition 5.0](https://cwe.mitre.org/data/definitions/798.html).

Reviewed 2026-12-10 against [MITRE CWE-321, edition 5.0](https://cwe.mitre.org/data/definitions/321.html).

## Review samples

Positive (Python):

```python
DB_PASSWORD = "Pr0d-Winter-2026!"
conn = connect(host="db.internal", user="app", password=DB_PASSWORD)
```

Positive because a working-looking database password is committed in source and shipped to every copy of the code.

Negative (JavaScript):

```javascript
const key = process.env.PAYMENT_API_KEY;
if (!key) {
  throw new Error("PAYMENT_API_KEY is not set");
}
const client = new PaymentClient(key);
```

Negative because the value is read from the environment at runtime and the program fails closed when it is absent.

Ambiguous (Go):

```go
const apiKey = "test-key-123"
client := NewClient(apiKey)
```

Ambiguous because the literal may be a harmless placeholder in a test, or a real key that the client accepts in production.

Positive (Python), embedded signing key:

```python
SIGNING_KEY = bytes.fromhex("9f2c61d0a7b3485e8c1f0d2e6a4b7c93")
token = hmac.new(SIGNING_KEY, payload, "sha256").hexdigest()
```

Positive because the key that signs tokens is committed in source, so anyone with the code can forge them and rotation needs a code release; this is CWE-321.
