# Upload or download a private file

Apply [file content handling](../controls/SANIT-FILE-001.md),
[resource limits](../controls/SANIT-LIMIT-001.md),
[object authorization](../controls/SANIT-AUTHZ-001.md), and
[storage boundaries](../controls/SANIT-PATH-001.md).

## Steps

1. Establish who can create and retrieve the attachment, whether access
   follows a parent object's policy, and whether it is served as a
   download or preview. Ask for the policy if it determines access and
   is missing. Identify the parsing, storage, and response boundaries.
2. Use the active stack's documented body and multipart limits before
   parsing. Preserve stricter limits set by the surrounding application.
   Establish file size and content rules. Reject invalid input without
   committing storage state. Apply the route's CSRF policy when
   authentication uses ambient browser credentials.
3. Persist the server-generated identifier alongside the authorization
   attributes. For object storage, hold new files privately until required
   validation finishes and arrange cleanup on partial failure. For
   filesystem storage, check containment at the actual open operation.
4. Authorize the active actor and tenant before retrieving bytes or
   issuing any download link. Send the appropriate media type,
   disposition, and cache policy. Treat any signed link as a credential
   with bounded scope, lifetime, and logging exposure.

## Cases

| Case | Expected |
| --- | --- |
| Accepted file | Stored; downloads for its owner |
| File at the documented size boundary | Handled per the documented limit |
| File over the limit | Rejected before parsing; no row persisted |
| Rejected format | Rejected; no row persisted |
| Another owner's download | No bytes returned |
| Another tenant's download (if tenants exist) | No bytes returned |
| Signed link after its lifetime (if links are issued) | Refused |

Verify ingress, storage quota, cleanup, and browser behavior when those
boundaries are part of the feature. Report the observed result of each case.

Verify the actual parser, storage, and response APIs against
[SANIT-FILE-001](../controls/SANIT-FILE-001.md).
