# SANIT-SQL-001 maintainer notes

Installed control: [SANIT-SQL-001](../../skills/sanit/references/controls/SANIT-SQL-001.md).

## Mapping

Source reviewed 2026-12-04 against [MITRE CWE-89, edition 5.0](https://cwe.mitre.org/data/definitions/89.html).

Reviewed 2026-12-09 against [MITRE CWE-89, edition 5.0](https://cwe.mitre.org/data/definitions/89.html).

## Review samples

Positive (Java):

```java
String q = "SELECT * FROM docs WHERE title = '" + title + "'";
ResultSet rs = conn.createStatement().executeQuery(q);
```

Positive because the request value is concatenated into the statement text.

Negative (Go):

```go
rows, err := db.QueryContext(ctx,
    "SELECT id FROM docs WHERE title = $1 AND owner = $2", title, ownerID)
```

Negative because the statement is a fixed literal and the driver binds both values separately.

Ambiguous (Python):

```python
col = request.args["sort"]
cur.execute(f"SELECT id FROM docs ORDER BY {col}")
```

Ambiguous because a column name cannot be bound, so safety depends on whether `col` is checked against a closed mapping before this call.
