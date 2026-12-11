# Find guidance for this change

| Developer request | Playbook | Required controls |
| --- | --- | --- |
| Delete a protected resource | [Protected deletion](playbooks/protected-delete.md) | [Object authorization](controls/SANIT-AUTHZ-001.md) |
| Search a database by title or another value | [Database search](playbooks/database-search.md) | [SQL value binding](controls/SANIT-SQL-001.md) and [visibility policy](controls/SANIT-AUTHZ-001.md) |
| Change native buffers, a parser, or an FFI boundary | [Memory and FFI](playbooks/memory-ffi.md) | [Bounds and lifetime](controls/SANIT-MEM-001.md) and [checked counts](controls/SANIT-INT-001.md) |
| Upload or download an attachment | [File transfer](playbooks/file-transfer.md) | [File content handling](controls/SANIT-FILE-001.md), [resource limits](controls/SANIT-LIMIT-001.md), [object authorization](controls/SANIT-AUTHZ-001.md), and [storage boundaries](controls/SANIT-PATH-001.md) |
| Issue or revoke a browser session | [Session lifecycle](playbooks/session-lifecycle.md) | [Server-side lifecycle](controls/SANIT-SESSION-001.md) and [browser request intent](controls/SANIT-CSRF-001.md) |
| Record security events or diagnostics | [Security logging](playbooks/logging.md) | [SANIT-LOG-001](controls/SANIT-LOG-001.md), [SANIT-ERR-001](controls/SANIT-ERR-001.md) |
| Add, upgrade, or replace a package | [Dependency changes](playbooks/dependency-changes.md) | [SANIT-DEP-001](controls/SANIT-DEP-001.md) |
| Display external data in a browser | [Browser rendering](playbooks/browser-rendering.md) | [SANIT-HTML-001](controls/SANIT-HTML-001.md), [SANIT-INPUT-001](controls/SANIT-INPUT-001.md) |
| Handle a credential or cryptographic operation | [Cryptography and secrets](playbooks/crypto-secrets.md) | [SANIT-CRYPTO-001](controls/SANIT-CRYPTO-001.md), [SANIT-SECRET-001](controls/SANIT-SECRET-001.md), [SANIT-LOG-001](controls/SANIT-LOG-001.md) |
| Accept a new request shape or runtime field | [Input validation](playbooks/input-validation.md) | [SANIT-INPUT-001](controls/SANIT-INPUT-001.md), [SANIT-LIMIT-001](controls/SANIT-LIMIT-001.md), [SANIT-ERR-001](controls/SANIT-ERR-001.md) |
| Change failure responses or retries | [Error handling](playbooks/error-handling.md) | [SANIT-ERR-001](controls/SANIT-ERR-001.md), [SANIT-LOG-001](controls/SANIT-LOG-001.md) |
| Add or change sign-in | [Sign-in](playbooks/login.md) | [SANIT-AUTHN-001](controls/SANIT-AUTHN-001.md), [SANIT-SESSION-001](controls/SANIT-SESSION-001.md), [SANIT-CSRF-001](controls/SANIT-CSRF-001.md) |
| Create an account | [Signup](playbooks/signup.md) | [SANIT-AUTHN-001](controls/SANIT-AUTHN-001.md), [SANIT-AUTHZ-001](controls/SANIT-AUTHZ-001.md), [SANIT-CSRF-001](controls/SANIT-CSRF-001.md) |
| Restore account access | [Account recovery](playbooks/recovery.md) | [SANIT-AUTHN-001](controls/SANIT-AUTHN-001.md), [SANIT-SESSION-001](controls/SANIT-SESSION-001.md), [SANIT-TOKEN-001](controls/SANIT-TOKEN-001.md), [SANIT-CSRF-001](controls/SANIT-CSRF-001.md) |
| Enroll or verify an additional factor | [MFA](playbooks/mfa.md) | [SANIT-AUTHN-001](controls/SANIT-AUTHN-001.md), [SANIT-SESSION-001](controls/SANIT-SESSION-001.md), [SANIT-CSRF-001](controls/SANIT-CSRF-001.md) |
| Connect an identity provider | [OAuth and OpenID Connect](playbooks/oauth-oidc.md) | [SANIT-FED-001](controls/SANIT-FED-001.md), [SANIT-TOKEN-001](controls/SANIT-TOKEN-001.md), [SANIT-SESSION-001](controls/SANIT-SESSION-001.md), [SANIT-AUTHZ-001](controls/SANIT-AUTHZ-001.md) |
| Verify or issue a signed access token | [JWT](playbooks/jwt.md) | [SANIT-TOKEN-001](controls/SANIT-TOKEN-001.md), [SANIT-AUTHZ-001](controls/SANIT-AUTHZ-001.md) |
| Create, read, or update a protected record | [Protected CRUD](playbooks/protected-crud.md) | [SANIT-AUTHZ-001](controls/SANIT-AUTHZ-001.md), [SANIT-CSRF-001](controls/SANIT-CSRF-001.md), [SANIT-SQL-001](controls/SANIT-SQL-001.md) |
| Scope data or actions to an active tenant | [Multi-tenancy](playbooks/multi-tenancy.md) | [SANIT-AUTHZ-001](controls/SANIT-AUTHZ-001.md) |
| Send a request to an external URL or handle a webhook | [External URLs and webhooks](playbooks/external-url-webhook.md) | [SANIT-NET-001](controls/SANIT-NET-001.md), [SANIT-TLS-001](controls/SANIT-TLS-001.md), [SANIT-API-001](controls/SANIT-API-001.md), [SANIT-TXN-001](controls/SANIT-TXN-001.md), [SANIT-LIMIT-001](controls/SANIT-LIMIT-001.md) |
| Change checkout, refunds, or payment retries | [Payments and idempotency](playbooks/payments-idempotency.md) | [SANIT-BIZ-001](controls/SANIT-BIZ-001.md), [SANIT-TXN-001](controls/SANIT-TXN-001.md), [SANIT-AUTHZ-001](controls/SANIT-AUTHZ-001.md), [SANIT-API-001](controls/SANIT-API-001.md) |
| Add a background or scheduled job | [Worker jobs](playbooks/worker-jobs.md) | [SANIT-AUTHZ-001](controls/SANIT-AUTHZ-001.md), [SANIT-DESER-001](controls/SANIT-DESER-001.md), [SANIT-TXN-001](controls/SANIT-TXN-001.md), [SANIT-LIMIT-001](controls/SANIT-LIMIT-001.md) |
| Change a shared operation that can run concurrently | [Concurrency](playbooks/concurrency.md) | [SANIT-TXN-001](controls/SANIT-TXN-001.md), [SANIT-BIZ-001](controls/SANIT-BIZ-001.md), [SANIT-AUTHZ-001](controls/SANIT-AUTHZ-001.md) |
| Add or change a tool used by an agent | [Agent and MCP tools](playbooks/agent-mcp-tools.md) | [SANIT-TOOL-001](controls/SANIT-TOOL-001.md), [SANIT-AUTHZ-001](controls/SANIT-AUTHZ-001.md), [SANIT-LIMIT-001](controls/SANIT-LIMIT-001.md), [SANIT-NET-001](controls/SANIT-NET-001.md) |
| Run an external program or command with request data | [External commands](playbooks/external-commands.md) | [SANIT-SHELL-001](controls/SANIT-SHELL-001.md), [SANIT-PATH-001](controls/SANIT-PATH-001.md), [SANIT-LIMIT-001](controls/SANIT-LIMIT-001.md), [SANIT-LOG-001](controls/SANIT-LOG-001.md) |
| Evaluate expressions, render user-authored templates, or load code by name | [Dynamic code and templates](playbooks/dynamic-code-templates.md) | [SANIT-CODE-001](controls/SANIT-CODE-001.md), [SANIT-HTML-001](controls/SANIT-HTML-001.md), [SANIT-INPUT-001](controls/SANIT-INPUT-001.md) |
| Redirect after sign-in or an action, or follow a "next" or "return" URL | [Redirects](playbooks/redirects.md) | [SANIT-REDIRECT-001](controls/SANIT-REDIRECT-001.md), [SANIT-FED-001](controls/SANIT-FED-001.md) |
| Accept, parse or produce XML or XML-based documents | [XML documents](playbooks/xml-documents.md) | [SANIT-XML-001](controls/SANIT-XML-001.md), [SANIT-LIMIT-001](controls/SANIT-LIMIT-001.md), [SANIT-FILE-001](controls/SANIT-FILE-001.md) |
| Query a document store, directory (LDAP) or other non-SQL query language with request data | [Non-SQL queries](playbooks/directory-and-document-queries.md) | [SANIT-QUERY-001](controls/SANIT-QUERY-001.md), [SANIT-AUTHZ-001](controls/SANIT-AUTHZ-001.md) |
| Grant, change or revoke a role, or add an admin action | [Roles and permissions](playbooks/roles-and-permissions.md) | [SANIT-AUTHZ-001](controls/SANIT-AUTHZ-001.md), [SANIT-SESSION-001](controls/SANIT-SESSION-001.md), [SANIT-LOG-001](controls/SANIT-LOG-001.md), [SANIT-CSRF-001](controls/SANIT-CSRF-001.md) |
| Update a record from a request body (PATCH or profile edit), or merge objects | [Partial updates](playbooks/partial-updates.md) | [SANIT-BIND-001](controls/SANIT-BIND-001.md), [SANIT-AUTHZ-001](controls/SANIT-AUTHZ-001.md), [SANIT-INPUT-001](controls/SANIT-INPUT-001.md) |
| Store personal, financial or secret data | [Sensitive data storage](playbooks/sensitive-data-storage.md) | [SANIT-DATA-001](controls/SANIT-DATA-001.md), [SANIT-CRYPTO-001](controls/SANIT-CRYPTO-001.md), [SANIT-SECRET-001](controls/SANIT-SECRET-001.md), [SANIT-LOG-001](controls/SANIT-LOG-001.md) |

Each playbook ends with cases to test. They state required behaviour in any
language; no framework version stands behind them. Report a case that does
not apply to the project, or that you could not observe, as such and never
as passed.

Read the sections of [runtime traits](runtime-traits.md) that match the
module's language and say which traits you could not determine. Confirm
the local driver interface before writing SQL.

Use the [canonical control index](controls/index.md) to look up a domain,
an implementation pattern, or a candidate CWE.
