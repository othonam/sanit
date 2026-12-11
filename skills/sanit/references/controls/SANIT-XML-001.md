# Parse XML safely and build it with a serializer

XML from outside the trust boundary can declare entities and document type definitions. A parser that resolves them lets the document read local files, reach internal network addresses, or consume memory through nested expansion. Output built by joining text lets a value open or close markup of its own.

For input, configure the parser before the first byte is read. Disable document type definitions where the format does not need them. When it does, disable external entity and external subset resolution, block network access during parsing, and bound entity expansion, depth and total size. Treat a parser default as unsafe until the library's current documentation says otherwise, and set the options explicitly. Do the same for every secondary consumer, such as transforms, schema validators and office or vector-image formats that embed XML.

For output, create documents with a serializer or builder that escapes text and attribute values for the context where they land. Do not assemble markup by joining strings. Escaping that is correct for element text is not automatically correct for an attribute, a comment, or a CDATA section.

## Verification

Parse a harmless document that declares an internal entity, one that declares an external entity pointing at a local test file, and one with deeply nested entities. Assert that the first two are rejected or left unexpanded and that the third stops at the configured bound. For output, pass values containing angle brackets, quotes and ampersands and assert that the parsed result has the expected element and attribute count.

Map CWE-611 when XML from an actor is parsed with a configuration that resolves external entities or external subsets, so the parser can fetch a file or network resource the document names.

Map CWE-91 when external text is placed into XML output by string assembly or incomplete escaping and the value can add or change elements, attributes or comments. Do not use CWE-91 for entity resolution on input (CWE-611) or for HTML output (CWE-79).

CWE: CWE-611, CWE-91.
