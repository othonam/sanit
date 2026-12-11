# SANIT-BIND-001 maintainer notes

Installed control: [SANIT-BIND-001](../../skills/sanit/references/controls/SANIT-BIND-001.md).

## Mapping

Reviewed 2026-12-10 against [MITRE CWE-915, edition 5.0](https://cwe.mitre.org/data/definitions/915.html).

Reviewed 2026-12-10 against [MITRE CWE-1321, edition 5.0](https://cwe.mitre.org/data/definitions/1321.html).

[CWE-915](<https://cwe.mitre.org/data/definitions/915.html>) [CWE-1321](<https://cwe.mitre.org/data/definitions/1321.html>)

## Review samples

Positive (JavaScript):

```javascript
app.patch("/me", async (req, res) => {
  const user = await User.findById(req.session.userId);
  Object.assign(user, req.body);
  await user.save();
  res.sendStatus(204);
});
```

Positive because every key in the body is copied onto the user record, so a body of `{"role": "admin"}` changes a field the endpoint never meant to expose.

Negative (Python):

```python
WRITABLE = ("display_name", "bio", "locale")

def update_profile(user, body):
    for field in WRITABLE:
        if field in body:
            setattr(user, field, body[field])
    return user
```

Negative because only the three named fields are copied, so `role`, `owner_id` and any unknown key in the body are ignored.

Ambiguous (JavaScript):

```javascript
function merge(target, source) {
  for (const key of Object.keys(source)) {
    if (key === "__proto__") continue;
    if (typeof source[key] === "object" && source[key] !== null) {
      target[key] = merge(target[key] ?? {}, source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}
```

Ambiguous because `__proto__` is skipped, but a body of `{"constructor": {"prototype": {"admin": true}}}` still reaches the shared prototype through `constructor`, so it is exploitable unless that key is also rejected or the target has no prototype.
