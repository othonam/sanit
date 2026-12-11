# Keep external values out of non-SQL query grammar

Document stores, directory services and path-based XML queries each have their own query grammar. A value that reaches one of them can change its meaning: an object holding an operator where a string was expected, a filter that gains an extra clause, or a path expression whose predicate is rewritten. SQL has its own control; this one covers every other query language.

Pass values through the interface's parameter or bind mechanism where it has one. Where it has none, escape for the exact grammar and the exact position, because a filter, a distinguished name and a path predicate each need different escaping. Build the query shape from fixed text and let the value fill only a scalar position.

Validate the type before the query. Where a scalar is expected, reject an object, an array or a string that carries an operator or a grammar metacharacter the field never legitimately holds. Parse a request body into a typed structure first, so a nested object cannot arrive in a string field. Keep field names, sort keys and operators out of caller control, or map them from a closed list.

## Verification

Submit a legitimate value, a value with each grammar metacharacter, and for document stores an object carrying an operator key. Assert that metacharacters match only as literal text, the operator form is rejected before the query runs, and the result count equals that of the legitimate value.

Map CWE-90 when external text reaches a directory service filter or distinguished name without escaping for that grammar, so it can add, widen or end a clause.

Map CWE-943 when external values reach a data query in a language that is not SQL or LDAP, such as document-store operators or path queries, and no more specific query-language CWE applies, such as 89, 90 or CWE-643 for XPath.

CWE: CWE-943, CWE-90.
