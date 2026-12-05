# Database Design — VolunteerHub

## 1. Overview

VolunteerHub uses **MongoDB Atlas** with **Mongoose ODM** (`server/src/models/`). The data model consists of five collections: `User`, `Organization`, `Event`, `Registration`, and `Report`.

## 2. Collections & Schema Definitions

### 2.1 User (`server/src/models/User.js`)
| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `name` | String | Required, 2–100 chars | Full name of the user |
| `email` | String | Required, Unique, Lowercase | Login identifier |
| `password` | String | Required, Min 8 chars, `select: false` | Bcrypt-hashed password |
| `role` | String | Enum: `volunteer`, `organization`, `admin` | Access control role |
| `isActive` | Boolean | Default: `true` | Account status (used for suspension) |
| `createdAt` / `updatedAt` | Date | Auto-generated (`timestamps: true`) | Audit timestamps |

- **Indexes**: `{ email: 1 }` (unique), `{ role: 1, isActive: 1 }`.

### 2.2 Organization (`server/src/models/Organization.js`)
| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `user` | ObjectId (`User`) | Required, Unique | Owner account reference |
| `organizationName` | String | Required, 2–150 chars | Public organization name |
| `description` | String | Required, Max 1500 chars | Mission & activities |
| `email` | String | Required, Lowercase | Public contact email |
| `phone` | String | Optional | Contact phone number |
| `address` | String | Required | Physical address / city |
| `website` | String | Optional | Organization website URL |
| `verificationStatus` | String | Enum: `pending`, `verified`, `rejected` | Admin approval state |
| `createdAt` / `updatedAt` | Date | Auto-generated | Audit timestamps |

- **Indexes**: `{ user: 1 }` (unique), `{ verificationStatus: 1 }`.

### 2.3 Event (`server/src/models/Event.js`)
| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `organization` | ObjectId (`Organization`) | Required | Hosting organization |
| `title` | String | Required, 3–160 chars | Event title |
| `description` | String | Required, Max 3000 chars | Event details |
| `category` | String | Required | Cause category |
| `location` | String | Required | City / venue |
| `startDate` | Date | Required | Event start timestamp |
| `endDate` | Date | Required, `>= startDate` | Event end timestamp |
| `capacity` | Number | Required, Min 1 | Maximum volunteers |
| `registrationCount` | Number | Default: `0`, `<= capacity` | Current active registrations |
| `imageUrl` | String | Optional | Event banner image URL |
| `status` | String | Enum: `draft`, `published`, `cancelled`, `completed` | Lifecycle state |
| `createdAt` / `updatedAt` | Date | Auto-generated | Audit timestamps |

- **Indexes**: `{ status: 1, startDate: 1 }`, `{ organization: 1, status: 1 }`, `{ category: 1, location: 1 }`.

### 2.4 Registration (`server/src/models/Registration.js`)
| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `event` | ObjectId (`Event`) | Required | Target event |
| `volunteer` | ObjectId (`User`) | Required | Registered volunteer |
| `status` | String | Enum: `pending`, `approved`, `rejected`, `cancelled` | Approval state |
| `attendanceStatus` | String | Enum: `not-marked`, `attended`, `absent` | Post-event attendance |
| `registeredAt` / `updatedAt` | Date | Auto-generated | Registration timestamps |

- **Indexes**: `{ event: 1, volunteer: 1 }` (**compound unique**), `{ volunteer: 1, status: 1 }`.

### 2.5 Report (`server/src/models/Report.js`)
| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `reportedBy` | ObjectId (`User`) | Required | Reporting user |
| `targetType` | String | Enum: `event`, `organization`, `user` | Flagged entity type |
| `targetId` | ObjectId | Required | Flagged document ID |
| `reason` | String | Required, Max 200 chars | Summary reason |
| `description` | String | Optional, Max 1500 chars | Detailed context |
| `status` | String | Enum: `open`, `under-review`, `resolved`, `dismissed` | Moderation status |
| `createdAt` / `updatedAt` | Date | Auto-generated | Audit timestamps |

- **Indexes**: `{ status: 1, createdAt: -1 }`, `{ targetType: 1, targetId: 1 }`.

## 3. Business Rules & Data Integrity

1. **Unique Emails**: Enforced at MongoDB index level on `User.email`.
2. **Password Hashing**: `UserSchema.pre('save')` hashes passwords with `bcryptjs` (12 salt rounds).
3. **One Organization per Owner**: `Organization.user` has a unique index.
4. **Verified Publishing Only**: Service layer verifies `organization.verificationStatus === 'verified'` before allowing `event.status = 'published'`.
5. **Duplicate Registration Prevention**: Compound unique index `{ event: 1, volunteer: 1 }` guarantees a volunteer cannot create two registration records for the same event.

## 4. Handling Concurrent Registration Requests

When multiple volunteers attempt to claim the last remaining spot simultaneously, a naive `read -> check -> save` sequence causes a race condition that can exceed `capacity`.

In production (Phase 5), VolunteerHub prevents overbooking using **atomic conditional updates** (or MongoDB multi-document transactions on replica sets):

```js
const updatedEvent = await Event.findOneAndUpdate(
  {
    _id: eventId,
    status: 'published',
    $expr: { $lt: ['$registrationCount', '$capacity'] },
  },
  { $inc: { registrationCount: 1 } },
  { new: true, session }
);
```

If `updatedEvent` is `null`, the event is either full or unpublished, and the transaction aborts cleanly with HTTP `409 Conflict` without exceeding capacity.
