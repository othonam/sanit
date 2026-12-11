# SANIT-DESER-001 maintainer notes

Installed control: [SANIT-DESER-001](../../skills/sanit/references/controls/SANIT-DESER-001.md).

## Mapping

[CWE-502](<https://cwe.mitre.org/data/definitions/502.html>)

## Review samples

Positive (Java):

```java
ObjectInputStream in = new ObjectInputStream(request.getInputStream());
Object value = in.readObject();
```

Positive because native object deserialization of request bytes lets the sender choose which classes are instantiated.

Negative (Go):

```go
var cfg Settings
dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20))
dec.DisallowUnknownFields()
err := dec.Decode(&cfg)
```

Negative because a data-only decoder fills a fixed type, rejects unknown fields and caps the body size.

Ambiguous (Java):

```java
ObjectInputStream in = new ObjectInputStream(new FileInputStream(cachePath));
Object value = in.readObject();
```

Ambiguous because the file may be written only by the same trusted process, but it is unsafe if anyone else can modify the cache location.
