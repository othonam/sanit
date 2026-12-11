# Find a canonical security control

Use the domain or the implementation pattern to find the relevant control.
Use a CWE as a lookup hint and verify its mapping conditions in the control.

| Domain | Implementation pattern to review | Candidate CWE | Control |
| --- | --- | --- | --- |
| ai-tool-security | Tool execution has unnecessary privileges or treats model-selected authority as policy. | CWE-250 | [SANIT-TOOL-001](SANIT-TOOL-001.md) |
| api-security | A delivery reaches protected processing before its authority and integrity are established. | CWE-347, CWE-354, CWE-294 | [SANIT-API-001](SANIT-API-001.md) |
| authentication | Credentials, alternative sign-in paths, or account recovery can bypass the intended identity assurance. | CWE-306, CWE-307, CWE-288, CWE-640, CWE-916 | [SANIT-AUTHN-001](SANIT-AUTHN-001.md) |
| authorization | A request can access an object after only a login check. | CWE-862, CWE-639, CWE-863, CWE-266 | [SANIT-AUTHZ-001](SANIT-AUTHZ-001.md) |
| business-logic | A protected effect proceeds before its workflow prerequisites hold. | CWE-841 | [SANIT-BIZ-001](SANIT-BIZ-001.md) |
| code-injection | An external value is evaluated as code, an expression or template source. | CWE-94, CWE-95, CWE-1336 | [SANIT-CODE-001](SANIT-CODE-001.md) |
| concurrency | A shared-state prerequisite can change between check and commit, or concurrent executions share a resource without synchronization. | CWE-367, CWE-362 | [SANIT-TXN-001](SANIT-TXN-001.md) |
| cryptography | A digest, cipher mode, key size or random source used for a security decision is too weak. | CWE-328, CWE-326, CWE-327, CWE-338 | [SANIT-CRYPTO-001](SANIT-CRYPTO-001.md) |
| csrf | A browser mutation relies on ambient authority without verifying request intent. | CWE-352 | [SANIT-CSRF-001](SANIT-CSRF-001.md) |
| data-protection | Sensitive data is stored at rest, or copied to caches, exports or backups, in readable form. | CWE-312 | [SANIT-DATA-001](SANIT-DATA-001.md) |
| deserialization | A decoder can construct unrestricted objects from external input. | CWE-502 | [SANIT-DESER-001](SANIT-DESER-001.md) |
| error-handling | A failure response discloses sensitive diagnostics, or an uncaught exception escapes mid-operation. | CWE-209, CWE-248 | [SANIT-ERR-001](SANIT-ERR-001.md) |
| federation | A federated callback can be accepted outside the expected transaction or identity-provider boundary. | CWE-352, CWE-346 | [SANIT-FED-001](SANIT-FED-001.md) |
| file-handling | The opened file can escape the authorized storage location. | CWE-22 | [SANIT-PATH-001](SANIT-PATH-001.md) |
| file-handling | Uploaded content can reach an unsafe storage, processing, or serving path. | CWE-434 | [SANIT-FILE-001](SANIT-FILE-001.md) |
| input-validation | A parsed value reaches an operation with the wrong type, shape, or interpretation. | CWE-1287, CWE-1286 | [SANIT-INPUT-001](SANIT-INPUT-001.md) |
| integer-safety | A size or offset is used before range or overflow checks. | CWE-190, CWE-191 | [SANIT-INT-001](SANIT-INT-001.md) |
| memory-safety | A read or write crosses object bounds, outlives its allocation, uses a reference that may be null, is freed twice, or leaks. | CWE-125, CWE-787, CWE-416, CWE-476, CWE-415, CWE-401 | [SANIT-MEM-001](SANIT-MEM-001.md) |
| network | Outbound destination policy can diverge from the peer actually reached. | CWE-918 | [SANIT-NET-001](SANIT-NET-001.md) |
| object-binding | A request body is copied or merged into an object, letting the sender set fields or prototype attributes it should not. | CWE-915, CWE-1321 | [SANIT-BIND-001](SANIT-BIND-001.md) |
| output-encoding | User-provided values are marked safe before rendering. | CWE-79 | [SANIT-HTML-001](SANIT-HTML-001.md) |
| query-injection | External values reach a non-SQL query language, such as document-store operators, directory filters or path queries. | CWE-943, CWE-90 | [SANIT-QUERY-001](SANIT-QUERY-001.md) |
| redirects | A redirect or return-to target comes from the request. | CWE-601 | [SANIT-REDIRECT-001](SANIT-REDIRECT-001.md) |
| resource-exhaustion | Input or derived work can allocate resources, loop, or backtrack in a pattern without a relevant limit. | CWE-770, CWE-835, CWE-1333 | [SANIT-LIMIT-001](SANIT-LIMIT-001.md) |
| secrets | A reusable credential is embedded in source or configuration. | CWE-798, CWE-321 | [SANIT-SECRET-001](SANIT-SECRET-001.md) |
| sensitive-data-logging | Logs can expose sensitive fields or let external data alter event framing. | CWE-117, CWE-532 | [SANIT-LOG-001](SANIT-LOG-001.md) |
| session-lifecycle | A timeout exceeds policy, invalidation leaves a credential active, an externally influenced identifier survives sign-in, or a session cookie lacks HttpOnly or Secure. | CWE-1463, CWE-1464, CWE-384, CWE-1004, CWE-614 | [SANIT-SESSION-001](SANIT-SESSION-001.md) |
| shell | An external value becomes part of command grammar, or an option or argument of a command. | CWE-78, CWE-77, CWE-88 | [SANIT-SHELL-001](SANIT-SHELL-001.md) |
| sql | An external value becomes part of query grammar. | CWE-89 | [SANIT-SQL-001](SANIT-SQL-001.md) |
| supply-chain | Acquired code can execute without the required identity or integrity check, or a project depends on a vulnerable or unmaintained component. | CWE-494, CWE-1395, CWE-1104 | [SANIT-DEP-001](SANIT-DEP-001.md) |
| tls | The client accepts a remote endpoint without verifying its certificate, or sends sensitive data in cleartext. | CWE-295, CWE-319 | [SANIT-TLS-001](SANIT-TLS-001.md) |
| token-lifecycle | A credential is accepted without enforcing signature, key, or token-profile requirements. | CWE-347 | [SANIT-TOKEN-001](SANIT-TOKEN-001.md) |
| xml-processing | XML from outside the trust boundary is parsed, or XML output is assembled from external text. | CWE-611, CWE-91 | [SANIT-XML-001](SANIT-XML-001.md) |

Dated sources and review samples for each control are kept in the repository's `maintainer/` folder, which is not installed.
