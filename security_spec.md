# Security Specification - FDIM Digital Companion

## Data Invariants
1. A user can only read their own `journals`, `prayers`, and `bibleActivity`.
2. `CareLogs` are readable by the member they refer to (for transparency), the Unit Head who wrote them, and the Pastor.
3. `Attendance` is readable by the Unit Head of that unit and the Pastor. Members can see their own attendance status in a unit.
4. `Sermons` and `Events` are public (global read for authenticated users).
5. `Messages` (Direct Messages) are only readable/writable by the sender and receiver.
6. Only the `PASTOR` can create `Sermons`, `Events`, and `Units`.
7. `UNIT_HEAD` can record `Attendance` for their units and create `CareLogs` for their unit members.
8. `User` profiles: Public name/photo readable by church members; PII (email, role) private or restricted.
9. Immutability: `createdAt` and `userId` fields cannot be changed after creation.

## The "Dirty Dozen" Payloads (Denial Tests)
1. **Identity Spoofing**: Member tries to create a `Sermon` (role: MEMBER).
2. **Resource Poisoning**: User tries to update `growthStreak` to 999999 without verification.
3. **Privacy Leak**: User A tries to read User B's `JournalEntry`.
4. **Role Escalation**: Member tries to update their own `role` to `PASTOR`.
5. **Orphaned Write**: Creating `Attendance` for a non-existent `Unit`.
6. **State Shortcut**: Updating `Prayer` status from `active` to `answered` without being the owner.
7. **Cross-Unit Access**: Unit Head of Unit A tries to write `CareLog` for a member in Unit B (not being in Unit B).
8. **Message Injection**: User A sends a message claiming to be User B.
9. **Timestamp Hijacking**: Member sets `createdAt` to a date in 2030.
10. **Shadow Field**: Adding `isAdmin: true` to a user profile payload.
11. **PII Exposure**: Non-admin querying all users' emails.
12. **Bulk Scrape**: Unauthorized list query on `messages` index.

## Firestore Rules (DRAFT)
I will now generate the `DRAFT_firestore.rules`.
