# SANIT-QUERY-001 maintainer notes

Installed control: [SANIT-QUERY-001](../../skills/sanit/references/controls/SANIT-QUERY-001.md).

## Mapping

Reviewed 2026-12-10 against [MITRE CWE-90, edition 5.0](https://cwe.mitre.org/data/definitions/90.html).

Reviewed 2026-12-10 against [MITRE CWE-943, edition 5.0](https://cwe.mitre.org/data/definitions/943.html).

[CWE-90](<https://cwe.mitre.org/data/definitions/90.html>) [CWE-943](<https://cwe.mitre.org/data/definitions/943.html>)

## Review samples

Positive (JavaScript):

```javascript
const user = await users.findOne({
  name: req.body.name,
  password: req.body.password,
});
```

Positive because the body is used as parsed, so a JSON password of `{"$ne": null}` becomes an operator that matches any stored password.

Negative (Python):

```python
from ldap3.utils.conv import escape_filter_chars

flt = "(uid=" + escape_filter_chars(uid) + ")"
conn.search("ou=people,dc=example,dc=com", flt)
```

Negative because the value is escaped for the filter grammar before it is placed in a fixed filter shape, so parentheses and asterisks match as literal text.

Ambiguous (Python):

```python
import ldap3
from ldap3.utils.conv import escape_filter_chars

dn = "uid=" + escape_filter_chars(uid) + ",ou=people,dc=example,dc=com"
ldap3.Connection(server, user=dn, password=password).bind()
```

Ambiguous because filter escaping is applied to a distinguished name, which uses different special characters such as commas and plus signs that this escaping leaves intact, so safety depends on whether `uid` is restricted to a safe set elsewhere.
