# SANIT-DATA-001 maintainer notes

Installed control: [SANIT-DATA-001](../../skills/sanit/references/controls/SANIT-DATA-001.md).

## Mapping

Reviewed 2026-12-10 against [MITRE CWE-312, edition 5.0](https://cwe.mitre.org/data/definitions/312.html).

[CWE-312](<https://cwe.mitre.org/data/definitions/312.html>)

## Review samples

Positive (Python):

```python
def save_customer(db, email, national_id):
    db.execute(
        "INSERT INTO customers (email, national_id) VALUES (?, ?)",
        (email, national_id),
    )
```

Positive because the government identifier is written to the column as supplied, so anyone who reads the table or a backup of it reads the identifier.

Negative (Python):

```python
def save_card(db, vault, email, card_number):
    token = vault.tokenize(card_number)
    db.execute(
        "INSERT INTO cards (email, token, last4) VALUES (?, ?, ?)",
        (email, token, card_number[-4:]),
    )
```

Negative because the full number is never stored: the table holds a token issued by a separate vault and the last four digits.

Ambiguous (Python):

```python
def save_customer(db, cache, keys, email, national_id):
    sealed = keys.encrypt(national_id.encode())
    db.execute(
        "INSERT INTO customers (email, national_id) VALUES (?, ?)",
        (email, sealed),
    )
    cache.set("customer:" + email, national_id)
```

Ambiguous because the column is encrypted, but the same identifier is copied into the cache in readable form, so it is exposed unless the cache is itself protected to the same standard.
