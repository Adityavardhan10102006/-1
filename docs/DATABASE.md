# Future MongoDB Database Design — THE C-SUITE

**Database:** MongoDB | **ODM:** Mongoose  
*(Note: The current phase runs on `src/services/mock-store.ts`. The schema below defines the target MongoDB collections.)*

## 1. Collections

### `Participants`
- `registrationId` (`String`, unique index, e.g. `CSUITE-2027-0001`)
- `fullName` (`String`, required)
- `email` (`String`, required, unique lowercase index)
- `collegeName` (`String`, required)
- `rollNumber` (`String`, required, compound index with `collegeName`)
- `teamReferenceId` (`String`, required, indexed)
- `paymentStatus` (`String`: `Pending Payment` | `Pending Verification` | `Approved` | `Rejected` | `Resubmission Required`)
- `registrationStatus` (`String`)
- `createdAt` (`Date`)

### `Teams`
- `teamReferenceId` (`String`, unique index, e.g. `GWD-TEAM-X7K92`)
- `memberRegistrationIds` (`[String]`, max length 4)
- `memberCount` (`Number`, min 1, max 4)
- `maximumMembers` (`Number`, default `4`)
- `teamStatus` (`String`: `Open` | `Full`)
- `createdAt` (`Date`)

### `Payments`
- `registrationId` (`String`, required, indexed)
- `teamReferenceId` (`String`, required, indexed)
- `amount` (`Number`, default `299`)
- `transactionReference` (`String`, required, unique index)
- `screenshotPath` (`String`, required — private file storage path)
- `paymentStatus` (`String`)
- `submittedAt` (`Date`)
- `verifiedAt` (`Date`, nullable)
- `rejectionReason` (`String`, nullable)

### `AdminUsers`
- `adminName` (`String`), `adminEmail` (`String`, unique index), `passwordHash` (`String`), `role` (`String`), `createdAt` (`Date`)

### `RegistrationHistory`
- `registrationId`, `teamReferenceId`, `previousStatus`, `newStatus`, `changedBy`, `reason`, `createdAt` (`Date`)
