# Render external data in a browser

Apply [contextual output handling](../controls/SANIT-HTML-001.md) and
[boundary validation](../controls/SANIT-INPUT-001.md). Identify the
template engine or client renderer, actual DOM sink, and whether the
feature needs plain text, structured attributes, URLs or constrained HTML.

## Steps

1. Use the framework's text binding or assign text through a text-only
   DOM property. Check whether serialization crosses an HTML script
   boundary. Keep untrusted values out of executable code and style
   grammar.
2. Validate URL schemes and destinations according to the feature and
   then use the supported URL/attribute API.
3. For required rich text, use an approved sanitizer with an explicit
   policy and preserve its guarantees downstream. Inspect both server
   output and any hydration or later client render.
4. Do not mark externally supplied values as trusted: that can bypass
   framework encoding. Confirm the exact version's escape hatch and
   default. A content security policy can reduce impact alongside sink
   protections, not replace them.

## Cases

| Case | Expected |
| --- | --- |
| Ordinary text | Renders as text |
| Text containing markup or quote characters | Renders as text; no element or attribute created |
| Disallowed URL scheme or destination | Rejected or removed per policy |
| Disallowed markup in rich text (if rich text is allowed) | Removed by the sanitizer |
| Hydration or a later client render | Value stays text, as in server output |

Confirm the final DOM or browser behavior, not only the template source.

[OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
