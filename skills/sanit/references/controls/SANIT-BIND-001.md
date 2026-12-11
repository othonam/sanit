# Limit which fields a request body can set

Copying a request body into a model, record or configuration object, or merging it into an existing object, lets the sender choose which attributes change. Fields the sender was never meant to set, such as role, owner, price, verified flag or tenant, change along with the intended ones. The same happens when a field name from the request is used to look up or assign an attribute.

Name the writable fields in an explicit allow-list for each operation. Copy only those, and take server-owned fields from the session, the route or the stored record, never from the body. Keep separate input shapes for create and update, so a field that is set once is not writable later. Prefer a typed input structure that has only the permitted fields over one that mirrors the stored model. A deny-list of sensitive names fails when a new field is added.

Merging deserves its own check. A recursive merge or deep copy walks keys from the input. If a key can name the prototype of an object or a constructor, the merge writes to a structure shared by the whole process rather than to the target. Skip those keys, create targets without a prototype or use a map type, and check that keys are own properties before descending.

## Verification

Send an update that includes a server-owned field and an unknown field, and assert the stored record is unchanged for both. Send merge input with prototype-naming keys, including nested forms, and assert that a freshly created empty object has no new attributes afterward.

Map CWE-915 when a request body or other external structure is bound to an object and the sender can set attributes the operation did not intend to expose. Do not use it when the field is intended to be writable but the actor lacks the right to write it (CWE-862 or CWE-863).

Map CWE-1321 when external keys in a merge, copy or assignment can reach the prototype of an object and so change attributes shared by other objects. Use CWE-915 instead when only the target object itself is modified.

CWE: CWE-915, CWE-1321.
