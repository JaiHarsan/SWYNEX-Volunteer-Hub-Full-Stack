# Authentication Flow

```mermaid
sequenceDiagram
    actor U as User
    participant FE as React Frontend
    participant API as Express Auth Router
    participant Auth as authController / authService
    participant DB as MongoDB User Collection

    U->>FE: Enter email & password
    FE->>API: POST /api/auth/login
    API->>Auth: Validate input & find user
    Auth->>DB: User.findOne({ email }).select("+password")
    DB-->>Auth: User record (hashed password)
    Auth->>Auth: bcrypt.compare(password, hash)
    alt Valid credentials & active account
        Auth->>Auth: Sign JWT token
        Auth-->>FE: 200 OK + HttpOnly Cookie (vh_token)
        FE-->>U: Redirect to role dashboard
    else Invalid credentials or suspended
        Auth-->>FE: 401 Unauthorized / 403 Forbidden
        FE-->>U: Display error alert
    end
```
