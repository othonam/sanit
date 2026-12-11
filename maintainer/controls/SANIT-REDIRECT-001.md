# SANIT-REDIRECT-001 maintainer notes

Installed control: [SANIT-REDIRECT-001](../../skills/sanit/references/controls/SANIT-REDIRECT-001.md).

## Mapping

Reviewed 2026-12-10 against [MITRE CWE-601, edition 5.0](https://cwe.mitre.org/data/definitions/601.html).

[CWE-601](<https://cwe.mitre.org/data/definitions/601.html>)

## Review samples

Positive (Python):

```python
def after_login(request):
    return redirect(request.args.get("next", "/"))
```

Positive because the `next` value from the request is passed straight to the redirect, so `next=https://evil.example` sends the user off site.

Negative (Python):

```python
from urllib.parse import urlsplit

ALLOWED_HOSTS = {"app.example.com"}

def after_login(request):
    target = request.args.get("next", "/")
    parts = urlsplit(target)
    if "\\" in target or parts.scheme not in ("", "https") or (
        parts.netloc and parts.netloc not in ALLOWED_HOSTS
    ):
        target = "/"
    elif not parts.netloc and not target.startswith("/"):
        target = "/"
    return redirect(target)
```

Negative because the target is parsed, backslashes are rejected, a host must be on the configured allow-list, and every other form falls back to `/`.

Ambiguous (Python):

```python
def after_login(request):
    target = request.args.get("next", "/")
    if target.startswith("/"):
        return redirect(target)
    return redirect("/")
```

Ambiguous because the leading-slash test accepts `//evil.example` and `/\evil.example`, which browsers read as other hosts, so it is exploitable unless the redirect layer or a front proxy rejects those forms first.
