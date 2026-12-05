# Database Entity-Relationship Diagram

```mermaid
erDiagram
    USER ||--o| ORGANIZATION : "owns"
    USER ||--o{ REGISTRATION : "submits"
    USER ||--o{ REPORT : "files"
    ORGANIZATION ||--o{ EVENT : "hosts"
    EVENT ||--o{ REGISTRATION : "receives"

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        string role
        boolean isActive
        date createdAt
    }

    ORGANIZATION {
        ObjectId _id PK
        ObjectId user FK
        string organizationName
        string email
        string address
        string verificationStatus
        date createdAt
    }

    EVENT {
        ObjectId _id PK
        ObjectId organization FK
        string title
        string category
        string location
        date startDate
        date endDate
        number capacity
        number registrationCount
        string status
    }

    REGISTRATION {
        ObjectId _id PK
        ObjectId event FK
        ObjectId volunteer FK
        string status
        string attendanceStatus
        date registeredAt
    }

    REPORT {
        ObjectId _id PK
        ObjectId reportedBy FK
        string targetType
        ObjectId targetId
        string reason
        string status
    }
```
