# Add or change protected create, read, update, or delete

Apply [object authorization](../controls/SANIT-AUTHZ-001.md) and
[browser request intent](../controls/SANIT-CSRF-001.md) for applicable
cookie-authenticated mutations. Use the [multi-tenancy playbook](multi-tenancy.md)
when tenant membership affects the decision.

## Steps

1. Identify each action, its protected object and fields, and the actor who
   may perform it. Include list, lookup, bulk, and background variants that
   the change reaches.
2. Resolve the framework's authentication context and the persistence
   adapter, and check which layer enforces each policy rule.
3. Scope list and detail queries by authorized subjects and project policy.
4. Set ownership and tenant fields from verified context at creation and
   explicitly select user-editable fields. Check protected fields, parent
   references and policy transitions when updating records. For partial updates, see
   [partial updates](partial-updates.md).
5. Keep scope and permissions valid through mutation commit. For
   deletion-specific behavior, see [protected deletion](protected-delete.md).

## Cases

Exercise collection filters, direct lookup and bulk operations. Check
response fields, stored state and emitted effects after each denial.

| Case | Expected |
| --- | --- |
| Permitted create, read and update | Succeed; only permitted fields returned |
| Anonymous caller | Denied; stored state unchanged |
| Another owner | Denied; record neither returned nor changed |
| Another tenant (if tenants exist) | Denied; record neither returned nor changed |
| Caller-supplied owner, tenant or protected field | Ignored or rejected; stored value unchanged |
| Bulk operation mixing permitted and denied targets | Follows the stated policy; denied targets unchanged |
| Ownership or policy changed concurrently (if the mutation depends on an earlier decision) | Outcome follows the policy at commit |

Report the observed result of each case.

Apply [SANIT-SQL-001](../controls/SANIT-SQL-001.md) where the operation
reaches a database.
