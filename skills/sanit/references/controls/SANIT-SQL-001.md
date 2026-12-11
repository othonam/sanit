# SANIT-SQL-001 · Bind values in database searches

Apply this SQL control when external data supplies predicate values for
relational queries, including ORM raw-query interfaces.

**Property.** A search value can change the values compared, while the
application retains control of the SQL statement structure.

Choose a fixed query shape and pass the values separately through the actual
driver's binding interface, or use a reviewed ORM value-expression API.
Manual quoting, concatenation, and formatting request values into SQL lose
the separation at the call boundary. Placeholders bind values. For columns,
operators, and sort directions use a closed mapping to fixed expressions.
For exact titles use equality. When a feature explicitly requires pattern
matching, define its wildcard semantics and use the driver's escaping
conventions for literal matches. Bound input size and page size according to
project conventions. Optional hardening includes least-privilege database
roles. Non-SQL query languages require their own operators and API review.

Inspect the call and exercise the actual driver with normal text, an
apostrophe, and an absent value. Assert exact results and visibility for
two principals sharing a title. Check invalid inputs before query execution.
Error responses must avoid exposing SQL and private fields.

Map CWE-89 when external input can alter SQL structure. An unscoped query with properly bound values instead needs an authorization review.

Map CWE-89 when text assembled from variable parts, in any language, reaches a database query interface and the value is not bound through the driver or restricted to a closed mapping.

CWE: CWE-89.
