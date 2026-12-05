# System Architecture Diagram

```mermaid
flowchart LR
    User["User Browser (Volunteer / Organization / Admin)"] --> Client["React + Vite + Tailwind Frontend (client/)"]
    Client -->|"REST JSON + Credentials (Axios)"| API["Express.js API Server (server/)"]

    subgraph Backend["Express Layered Architecture"]
        API --> MW["Middleware (Helmet, CORS, Auth, RBAC, Validation)"]
        MW --> CTRL["Controllers"]
        CTRL --> SVC["Services"]
        SVC --> MDL["Mongoose Models"]
    end

    MDL -->|"Mongoose ODM"| DB[("MongoDB Atlas")]
```
