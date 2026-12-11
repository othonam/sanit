# Database search

For “Find a saved search by title,” apply
[SQL value binding](../controls/SANIT-SQL-001.md) and establish which rows and
fields the [visibility policy](../controls/SANIT-AUTHZ-001.md) allows.

## Steps

1. Trace request decoding to the database call. Confirm exact versus
   pattern semantics, the actual driver or query builder, its parameter
   interface, visibility scope and existing pagination limits.
2. Preview how the title will reach the query and what distinguishes a
   visible match.
3. Bind the title and any scope values as separate parameters.
4. Apply row visibility before pagination and project only permitted
   fields.
5. Validate shape and size at the request boundary. Keep user-facing
   errors free of raw SQL and values.

## Cases

Run the handler with an isolated database containing ordinary titles, an
apostrophe, and equal titles belonging to distinct principals.

| Case | Expected |
| --- | --- |
| Title containing an apostrophe | Exactly its visible row |
| Title with no match | Empty result |
| Title shared by rows of different principals | Only the caller's visible rows |
| Actor whose role may not read (if roles exist) | Empty or denied per policy; no rows |
| Signed-out caller | Denied; no rows |
| Inspect the database call | Title and scope travel as separate bound values |

Record the driver and the actual test result, and identify any fixture
using doubles.
