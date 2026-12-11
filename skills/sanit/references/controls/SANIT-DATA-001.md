# Protect sensitive data stored at rest

Sensitive data that is written to a database, file, queue, cache, export or backup in readable form is exposed to anyone who can read that storage: a leaked backup, an over-broad database role, a copied volume or a debugging snapshot. Disk-level protection alone does not stop an actor who reaches the data through the application's own storage access.

Start by classifying each field the system keeps, such as government identifiers, payment card data, health data, credentials and personal contact details. For each sensitive field, first ask whether it needs to be stored at all. Drop it, keep only a truncated or derived form, or keep a token that stands for it. If it must be kept, protect it with a reviewed mechanism, such as authenticated encryption with keys held outside the data store, field-level protection with its own access control, and a rotation plan. Passwords are a separate case: store a salted, slow hash, never a reversible form.

Protection has to follow the copies. A field protected in its primary table but also placed in a cache, search index, report, analytics export, log extract or backup without equal protection is still stored in the clear. Apply the same classification to each, or leave the field out of them.

## Verification

List every location that holds each classified field: primary store, replicas, caches, exports and backups. Inspect the stored bytes of a test record in each and assert that the raw value is absent or protected. Confirm that the key is not stored beside the data it protects and that a restored backup is still protected.

Map CWE-312 when sensitive information is written to persistent or shared storage in readable form, including copies in caches, exports and backups. Do not use it for data sent over a network (CWE-319) or data written to a log (CWE-532).

CWE: CWE-312.
