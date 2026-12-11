# Constrain filesystem operations to the authorized location

Resolve an opaque resource identifier through the application's trusted storage mapping when possible. When accepting path components, validate them and enforce containment at the open operation. Account for absolute paths, symlinks and concurrent replacements using supported filesystem APIs.

## Verification

Exercise an allowed file, an unauthorized location and symlink handling with harmless fixtures. Check the opened file rather than comparing path text alone.

Map CWE-22 when an externally supplied path component, such as `..` segments, an absolute name or a symlink, lets the opened file leave the intended directory.

CWE: CWE-22.
