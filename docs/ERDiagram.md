# ER Diagram

```mermaid
erDiagram
  Tenant ||--o{ User : owns
  Tenant ||--o{ TenantSubscription : subscribes
  Tenant ||--o{ Invoice : receives
  Tenant ||--o{ Payment : records
  Tenant ||--o{ Invitation : sends
  Tenant ||--|| OrganizationSettings : configures
  Tenant ||--o{ AuditLog : records
  Tenant ||--o{ Notification : emits
  Tenant ||--o{ ActivityLog : tracks

  User ||--o{ UserRole : assigned
  Role ||--o{ UserRole : grants
  Role ||--o{ RolePermission : includes
  Permission ||--o{ RolePermission : maps

  Plan ||--o{ TenantSubscription : selected
  TenantSubscription ||--o{ Invoice : bills
  Invoice ||--o{ InvoiceItem : contains
  Invoice ||--o{ Payment : paid_by

  User ||--o{ RefreshToken : owns
  User ||--o{ Invitation : invites
  User ||--o{ AuditLog : acts
  User ||--o{ Notification : receives
  User ||--o{ ActivityLog : performs
```

The schema keeps RBAC, subscription, invoicing, payment, and operational logging concerns normalized while preserving tenant-scoped query paths.
