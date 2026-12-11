# Redirect after sign-in or an action

Apply [redirect destinations](../controls/SANIT-REDIRECT-001.md) and
[federated sign-in](../controls/SANIT-FED-001.md). Before editing, list
every place that redirects and where each target value comes from.

## Steps

1. Prefer an opaque key that the server maps to a destination from
   trusted configuration. Use a free-form target only when unavoidable.
2. For a free-form target, parse it with the parser the redirect uses.
   Accept a same-origin relative path, or a scheme, host and port that
   match an allow-list held in configuration. Compare parsed parts, never
   raw text.
3. Refuse scheme-relative forms, backslash variants, embedded
   credentials, control characters and encoded forms that decode into
   them. Fall back to a fixed default and never echo the rejected value.
4. Apply the same rule to post-login, logout, error and language-switch
   flows, and check the target again at the point of redirect.
5. For a provider callback, register exact callback URLs and compare them
   exactly. Bind state and the expected issuer to the transaction that
   started the flow, keep them in trusted server context, and consume
   that context once. Fail before issuing a session or linking an account.

## Cases

Read the location the response sends the browser to in every case.

| Case | Expected |
| --- | --- |
| Absolute address on another host, or two slashes or a backslash | Refused; default destination used |
| Allowed host with credentials or a lookalike suffix | Refused; default destination used |
| Encoded form that decodes to an off-site address | Refused; default destination used |
| Target kept in state across the provider round trip | Checked again on return; off-site value refused |
| Callback for a URL that is not registered, or differs in path or case | Refused; no session issued |
| Callback with a missing, foreign or reused state | Refused; no session issued; context already consumed |
| Response from a different issuer than the one started | Refused; no account linked |

Report the actual result of each case and any flow left unreviewed.
