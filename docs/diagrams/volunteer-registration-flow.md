# Volunteer Event Registration Flow

```mermaid
sequenceDiagram
    actor V as Volunteer
    participant FE as EventDetailsPage
    participant API as Registration Router
    participant DB as MongoDB (Event & Registration)

    V->>FE: Click "Register for Event"
    FE->>API: POST /api/registrations { eventId }
    API->>API: authenticate + authorizeRoles("volunteer")
    API->>DB: Check duplicate (event + volunteer)
    alt Already registered
        DB-->>API: Existing active record
        API-->>FE: 409 Conflict
    else Not registered
        API->>DB: Atomic increment if registrationCount < capacity
        alt Capacity available
            API->>DB: Create Registration (status: "pending")
            API-->>FE: 201 Created
            FE-->>V: Show "Registration submitted" toast
        else Event full
            API-->>FE: 409 Event at full capacity
        end
    end
```
