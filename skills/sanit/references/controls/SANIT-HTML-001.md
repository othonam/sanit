# Preserve browser output encoding

Use framework encoding appropriate to the response context. Keep plain text in auto-escaped or text-only rendering paths. Where rich HTML is part of the feature, use the application's reviewed allowlist sanitizer for that context.

## Verification

Observe that expected formatting renders and that markup-like user input remains text unless allowed by policy. Verify browser context and response content type.

Map CWE-79 when the reviewed operation establishes this root cause. Treat a syntax match as a candidate until trust and configuration are traced.

Map CWE-79 when a nonliteral value is placed into markup output, in any language, through a path that skips the renderer's context-aware encoding.

CWE: CWE-79.
