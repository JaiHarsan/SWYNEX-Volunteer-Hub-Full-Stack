# Organization Event Creation Flow

```mermaid
flowchart TD
    Start(["Organization submits Create Event form"]) --> Auth["Verify JWT & role === 'organization'"]
    Auth --> Valid{"Valid event fields & dates?"}
    Valid -- No --> Err400["Return 400 Validation Error"]
    Valid -- Yes --> CheckOrg{"Is organization.verificationStatus === 'verified'?"}
    CheckOrg -- Yes --> Publish["Allow status: 'published' or 'draft'"]
    CheckOrg -- No --> DraftOnly["Force status: 'draft' and notify organization"]
    Publish --> Save["Save Event document in MongoDB"]
    DraftOnly --> Save
    Save --> Done(["Return 201 Created"])
```
