# Admin Organization Verification Flow

```mermaid
sequenceDiagram
    actor A as Administrator
    participant FE as Admin Verification Page
    participant API as Admin Router
    participant DB as MongoDB Organization Collection

    A->>FE: Review pending organization details
    A->>FE: Click "Approve" or "Reject"
    FE->>API: PATCH /api/admin/organizations/:id/verify
    API->>API: authenticate + authorizeRoles("admin")
    API->>DB: Update verificationStatus ("verified" or "rejected")
    DB-->>API: Updated organization document
    API-->>FE: 200 OK
    FE-->>A: Update status badge & show confirmation toast
```
