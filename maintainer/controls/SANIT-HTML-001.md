# SANIT-HTML-001 maintainer notes

Installed control: [SANIT-HTML-001](../../skills/sanit/references/controls/SANIT-HTML-001.md).

## Mapping

[CWE-79](<https://cwe.mitre.org/data/definitions/79.html>)

Reviewed 2026-12-09 against [MITRE CWE-79, edition 5.0](https://cwe.mitre.org/data/definitions/79.html).

## Review samples

Positive (JavaScript):

```js
const box = document.getElementById("msg");
box.innerHTML = new URLSearchParams(location.search).get("m");
```

Positive because a query-string value is parsed as markup in the page.

Negative (JavaScript):

```js
const box = document.getElementById("msg");
box.textContent = new URLSearchParams(location.search).get("m");
```

Negative because `textContent` inserts the value as text and never parses it as markup.

Ambiguous (PHP):

```php
$html = sanitize_comment($comment);
echo "<div class=\"c\">" . $html . "</div>";
```

Ambiguous because safety depends on whether the project's sanitizer allowlist suits this HTML context.
