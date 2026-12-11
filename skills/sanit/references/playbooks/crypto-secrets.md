# Handle credentials or add a cryptographic operation

Apply [cryptographic purpose](../controls/SANIT-CRYPTO-001.md),
[credential protection](../controls/SANIT-SECRET-001.md) and
[log evidence handling](../controls/SANIT-LOG-001.md). Classify the data
and the property the feature needs. Distinguish encryption, password
verification, signing, message authentication and random token issuance.

## Steps

1. Reuse the approved library, protocol or managed key service. Check
   the concrete implementation, version, key format, randomness and
   defaults. Require algorithms and key sizes that meet policy, a
   cryptographic random source for secrets, and no keys embedded in source.
2. Use authenticated encryption when confidentiality and integrity are
   both required. Handle nonce requirements through the library and
   protocol design.
3. Obtain credentials from the application's approved secret store.
   Scope access per service and environment.
4. Design rotation and migration with versioned data and explicit support
   for old keys where required. Keep values out of logs, examples and
   command lines.

## Cases

| Case | Expected |
| --- | --- |
| Permitted operation with the approved library and key | Succeeds |
| Weak algorithm, short key, predictable generator or embedded key | Rejected |
| Tampered ciphertext, signature or tag | Rejected; no protected output |
| Wrong key | Rejected; no protected output |
| Retired key | Follows the rotation policy |
| Missing secret configuration | Fails closed |
| Controlled rotation | Old data still readable where required; new data uses the new key |
| Diagnostics during any of the above | No secret value in logs, errors or command lines |

Report the observed result of each case.

[OWASP Cryptographic Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)
