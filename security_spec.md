# Fit Buddy Security Specification

## 1. Data Invariants
1. Every document under `/users/{userId}` and its subcollections belongs exclusively to the authenticated, email-verified user whose `request.auth.uid == userId`.
2. PII (`email`, `displayName`) is isolated in `/users/{userId}/private/profile` and never stored on the parent `/users/{userId}` document.
3. All document IDs (`userId`, `docId`, `logId`) must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.
4. `ownerId` and `createdAt` are immutable after document creation.
5. `createdAt` and `updatedAt` timestamps must strictly equal `request.time` (server timestamps).
6. Array fields (`savedProgramIds`, `bookedSessionIds`) are strictly bounded in length (max 20 / max 30) and validated for element type when non-empty.
7. Numeric workout metrics (`exercisesCount`, `completedSets`, `totalVolumeKg`) are strictly bounded integers.
8. Unknown / shadow fields are rejected on create (`hasOnly`) and update (`affectedKeys().hasOnly(...)`).

## 2. The "Dirty Dozen" Test Payloads
1. Unauthenticated read of `/users/alice`. -> `PERMISSION_DENIED`
2. Unverified email user writing `/users/alice`. -> `PERMISSION_DENIED`
3. User `bob` reading `/users/alice/private/profile`. -> `PERMISSION_DENIED`
4. User `bob` listing `/users/alice/workoutLogs`. -> `PERMISSION_DENIED`
5. User `alice` creating `/users/alice` with spoofed `ownerId: "bob"`. -> `PERMISSION_DENIED`
6. User `alice` creating `/users/alice` with shadow field `isAdmin: true`. -> `PERMISSION_DENIED`
7. User `alice` creating `/users/alice` with `savedProgramIds` array of 25 items (> max 20). -> `PERMISSION_DENIED`
8. User `alice` updating `/users/alice` changing `ownerId` to `"bob"`. -> `PERMISSION_DENIED`
9. User `alice` creating `/users/alice/workoutLogs/log1` with client-forged `createdAt` timestamp != `request.time`. -> `PERMISSION_DENIED`
10. User `alice` creating `/users/alice/workoutLogs/log1` with negative `totalVolumeKg: -50`. -> `PERMISSION_DENIED`
11. User `alice` creating `/users/alice/workoutLogs/<150-char-junk-id>` (ID poisoning). -> `PERMISSION_DENIED`
12. User `alice` creating `/users/alice/private/profile` with `email` > 160 chars or missing `displayName`. -> `PERMISSION_DENIED`
