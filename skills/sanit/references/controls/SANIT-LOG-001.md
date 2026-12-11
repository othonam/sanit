# SANIT-LOG-001 Record bounded events without sensitive input

Define a schema for each security event. Record the operation, outcome and
a trusted correlation identifier. Separate actor and object references
according to the project's data classification. Keep session handles,
secrets, raw request bodies and sensitive values out of all sinks, including
reverse proxies, error reporting, asynchronous handlers and development
logging.

Build the record from explicit fields. Validate field shape and size and
use the logger's structured encoder for the actual transport. Check final
event framing and how downstream sinks render or parse the record. Restrict
log access, retention and export according to data policy.

Check a permitted and denied operation through the configured sink.
Verify the expected fields, one event boundary, and absence of sensitive
markers. Map CWE-532 to sensitive data in logs and CWE-117 when external
data can affect how logs are interpreted.

CWE: CWE-117, CWE-532.
