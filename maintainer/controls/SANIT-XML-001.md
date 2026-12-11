# SANIT-XML-001 maintainer notes

Installed control: [SANIT-XML-001](../../skills/sanit/references/controls/SANIT-XML-001.md).

## Mapping

Reviewed 2026-12-10 against [MITRE CWE-611, edition 5.0](https://cwe.mitre.org/data/definitions/611.html).

Reviewed 2026-12-10 against [MITRE CWE-91, edition 5.0](https://cwe.mitre.org/data/definitions/91.html).

[CWE-611](<https://cwe.mitre.org/data/definitions/611.html>) [CWE-91](<https://cwe.mitre.org/data/definitions/91.html>)

## Review samples

Positive (Java):

```java
DocumentBuilder b = DocumentBuilderFactory.newInstance().newDocumentBuilder();
Document doc = b.parse(request.getInputStream());
```

Positive because the factory is used with its defaults on a request body, and a document that declares an external entity can have the parser read the file or URL it names.

Negative (Java):

```java
DocumentBuilderFactory f = DocumentBuilderFactory.newInstance();
f.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
Document doc = f.newDocumentBuilder().parse(request.getInputStream());
```

Negative because any document with a document type declaration is rejected, so no entity can be declared or expanded.

Ambiguous (Python):

```python
from xml.sax.saxutils import escape

def item_xml(note):
    return '<item note="%s"/>' % escape(note)
```

Ambiguous because `escape` handles `&`, `<` and `>` but not the double quote, so the value is safe as element text yet a quote still ends the attribute early, and it is exploitable wherever `note` can contain a quote and nothing else restricts it.
