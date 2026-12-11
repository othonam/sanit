# SANIT-CODE-001 maintainer notes

Installed control: [SANIT-CODE-001](../../skills/sanit/references/controls/SANIT-CODE-001.md).

## Mapping

Reviewed 2026-12-09 against [MITRE CWE-94, edition 5.0](https://cwe.mitre.org/data/definitions/94.html) and [MITRE CWE-95, edition 5.0](https://cwe.mitre.org/data/definitions/95.html), and 2026-12-10 against [MITRE CWE-1336, edition 5.0](https://cwe.mitre.org/data/definitions/1336.html).

## Review samples

Rule SANIT-RULE-CODE-001 is a manual review. Treat each sample as a prompt for tracing trust.

Positive:

```python
def apply_discount(request, price):
    formula = request.args["formula"]
    return eval(formula, {"price": price})
```

The request value is evaluated as Python source, and restricting the namespace does not stop attribute and call syntax.

Negative:

```javascript
const OPERATIONS = { double: (n) => n * 2, half: (n) => n / 2 };
function apply(name, n) {
  const fn = Object.hasOwn(OPERATIONS, name) ? OPERATIONS[name] : null;
  if (!fn) throw new Error("unknown operation");
  return fn(n);
}
```

The external name only selects an entry from a fixed table of application functions, and no external text is evaluated.

Ambiguous:

```python
def page(user_name):
    template = open(config["template_path"]).read()
    return render_string(template, name=user_name)
```

The name only fills a variable of a template file, so risk depends on who can write `template_path`, making it CWE-1336.
