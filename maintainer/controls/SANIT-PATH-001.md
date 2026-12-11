# SANIT-PATH-001 maintainer notes

Installed control: [SANIT-PATH-001](../../skills/sanit/references/controls/SANIT-PATH-001.md).

## Mapping

Reviewed 2026-12-10 against [MITRE CWE-22, edition 5.0](https://cwe.mitre.org/data/definitions/22.html).

[CWE-22](<https://cwe.mitre.org/data/definitions/22.html>)

## Review samples

Positive (Python):

```python
def read_upload(base, name):
    return open(base + "/" + name, "rb").read()
```

Positive because the caller-supplied name is joined to the base with no containment check, so `../` segments or an absolute name escape it.

Negative (Go):

```go
func openUpload(base, name string) (*os.File, error) {
	root, err := os.OpenRoot(base)
	if err != nil {
		return nil, err
	}
	defer root.Close()
	return root.Open(name)
}
```

Negative on Go 1.24 or later (where `os.OpenRoot` exists), because the root handle resolves the name at the open operation and refuses to leave the opened directory, including through symlinks.

Ambiguous (Python):

```python
import os
def read_upload(base, name):
    p = os.path.realpath(os.path.join(base, name))
    if not p.startswith(base):
        raise ValueError("outside base")
    return open(p, "rb").read()
```

Ambiguous because the path is canonicalized first, but a plain prefix test still accepts a sibling such as `base2` and is only sound if `base` is itself canonical and ends with a separator, and the check and open are not atomic.
