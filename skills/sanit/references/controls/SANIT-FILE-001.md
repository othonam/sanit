# SANIT-FILE-001 Keep uploaded content private and inert

Define the file formats and processing the feature actually needs. Validate
the bytes with the format checks or constrained decoder appropriate to that
use. Treat submitted filenames and media types as presentation hints. If the
application accepts only text, validate the character encoding and serve it
as text rather than rendering it into a page.

Generate the storage identifier on the server. Keep the stored object
private. When original names are needed for display, keep them separate
from paths, object keys, and response header construction. Use
[SANIT-PATH-001](SANIT-PATH-001.md) for filesystem operations and apply
[SANIT-AUTHZ-001](SANIT-AUTHZ-001.md) to every retrieval or replacement.

For an attachment download, set a trusted media type and safe disposition.
Use a controlled filename and keep private responses out of shared caches.
If inline preview is required, treat it as a separate rendering boundary
and choose a safe rendition or isolation appropriate to the format.

Exercise the allowed format, a rejected format, and retrieval using the
same identifier under another actor and tenant. Verify storage and
published objects after rejection or interrupted processing. Use
[SANIT-LIMIT-001](SANIT-LIMIT-001.md) for parser and storage limits. Map
CWE-434 when the application permits an uploaded type that becomes
dangerous through the actual storage, processing, or service behavior.

CWE: CWE-434.
