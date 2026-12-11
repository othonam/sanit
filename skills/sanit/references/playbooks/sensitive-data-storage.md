# Store personal, financial or secret data

Apply [protected data at rest](../controls/SANIT-DATA-001.md),
[cryptographic choices](../controls/SANIT-CRYPTO-001.md),
[secret handling](../controls/SANIT-SECRET-001.md) and
[security logging](../controls/SANIT-LOG-001.md). Before editing, classify
each field and list every place that will hold it.

## Steps

1. Ask whether each sensitive field must be stored. Drop it, keep a
   truncated or derived form, or keep a token that stands for it.
2. Protect what remains with a reviewed mechanism for authenticated
   encryption, current algorithms and sufficient key strength. Use a
   one-way hash with a cost factor for values that are only compared.
3. Keep keys out of the code, the repository and the data store they
   protect. Load them from the secret mechanism the service already uses
   and plan rotation.
4. Follow every copy: replicas, caches, search indexes, exports, reports
   and backups get the same protection, or leave the field out.
5. Keep raw values out of logs and error messages. Record access and
   changes with identifiers only.

## Cases

Inspect stored bytes, not the application's own view.

| Case | Expected |
| --- | --- |
| Stored bytes of a test record in the primary store | Raw value absent |
| Same record in cache, export and backup | Raw value absent or protected equally |
| Repository and configuration scan | No key or secret value present |
| Key rotation, then reading an older record | Old record still readable; new writes use the new key |
| Tampered stored value | Rejected on read; no partial plaintext |
| Failed save | Log and error hold identifiers, not the raw value |

Report the actual result of each case and any storage location left
unreviewed.
