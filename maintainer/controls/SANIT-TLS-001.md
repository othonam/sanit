# SANIT-TLS-001 maintainer notes

Installed control: [SANIT-TLS-001](../../skills/sanit/references/controls/SANIT-TLS-001.md).

## Mapping

[CWE-295](<https://cwe.mitre.org/data/definitions/295.html>)
[CWE-319](<https://cwe.mitre.org/data/definitions/319.html>)

Reviewed 2026-12-10 against [MITRE CWE-295, edition 5.0](https://cwe.mitre.org/data/definitions/295.html).

Reviewed 2026-12-10 against [MITRE CWE-319, edition 5.0](https://cwe.mitre.org/data/definitions/319.html).

## Review samples

Positive (Python):

```python
import requests
r = requests.get("https://api.example.com/v1/orders",
                 headers=auth, verify=False)
```

Positive because certificate verification is switched off on a request that carries credentials.

Negative (Go):

```go
client := &http.Client{Timeout: 10 * time.Second}
resp, err := client.Get("https://api.example.com/v1/orders")
```

Negative because the default transport verifies the certificate chain and hostname against the platform trust store.

Ambiguous (JavaScript):

```javascript
const agent = new https.Agent({
  rejectUnauthorized: !config.allowSelfSigned,
});
```

Ambiguous because verification stays on only while `config.allowSelfSigned` is false, so safety depends on who can set it and its production value.

Positive (Java), plain transport:

```java
URL u = new URL("http://api.example.com/login?token=" + token);
u.openConnection().getInputStream();
```

Positive because the token travels over a plain-text scheme, so anyone on the path can read it; this is CWE-319 even though certificate checks never come into play.
