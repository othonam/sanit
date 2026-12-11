# SANIT-TOKEN-001 Validate credentials for their intended use

Apply this control wherever a service issues, consumes, refreshes, or
revokes API tokens. Each consumer must accept only a currently valid
credential from a trusted issuer for that consumer and purpose.

Select the expected token profile at the endpoint. For JWTs, validate with
a supported JOSE library and trusted configuration for issuers, keys and
permitted algorithms. Limit key selection to the expected issuer's trusted
key source. Require the claims defined by the profile and enforce their
values, including the expected audience and validity boundaries where
specified. Distinguish profiles so a credential for one purpose fails the
validation rules for every incompatible purpose. Claims from a decoder
must not influence identity or permissions until validation succeeds.
For opaque credentials, use the trusted token service or server-side state
to check activity and permitted use. Apply [SANIT-AUTHZ-001](SANIT-AUTHZ-001.md)
to the resulting principal and requested operation.

Protect credentials in transit and storage and keep them out of URLs and
telemetry. Set lifetimes and revocation propagation according to the project
policy. Account for stale key and introspection caches. For OAuth public
clients with refresh tokens, use sender-constrained refresh tokens or
rotation with reuse detection. If immediate access revocation is required,
check authoritative state or another mechanism that meets the required
revocation interval at every consumer.

Exercise intended use, wrong token profile, expiration, key rotation, and
required revocation behavior through the consumer. Use CWE-347 when a
required cryptographic signature is missing or incorrectly verified. Map
other failures according to the verified root cause.

CWE: CWE-347.
