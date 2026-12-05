# Security Specification & Threat Model – NETMASTER ACADEMY

## 1. Data Invariants
1. **Owner Isolation**: All student subcollections (`/progress`, `/notes`, `/quizAttempts`, `/achievements`, `/private`) strictly belong to `{userId}` matching `request.auth.uid`.
2. **Role Privilege Protection**: A student cannot assign `role: 'admin'` or `role: 'instructor'` during registration or profile update. Only verified administrators (`isAdmin()`) may alter roles or manage `/admins/{uid}`.
3. **PII Isolation**: User email addresses are isolated inside `/users/{userId}/private/info` and are never exposed on public or cross-user reads.
4. **Immutable Audit Trails**: `QuizAttempt` and `UserAchievement` documents are append-only by their owner (cannot be altered after submission to inflate scores).
5. **Temporal Integrity**: `createdAt`, `updatedAt`, and `awardedAt` must match `request.time` (enforced via Firestore `serverTimestamp()`).
6. **Public Catalog Scoping**: `/courses`, `/questions`, and `/resources` only expose `published == true` documents on public/student reads; unpublished drafts are visible exclusively to admins.

## 2. The "Dirty Dozen" Attack Payloads
1. **Self-Promotion on Create**: `{ uid: "user1", role: "admin", ... }` on `/users/user1`. Must fail (`PERMISSION_DENIED`).
2. **Role Escalation on Update**: `{ role: "admin" }` via `updateDoc` on `/users/user1`. Must fail.
3. **Ghost Shadow Field Injection**: Adding `isVerified: true` or `bypassQuota: true` on `/users/user1` or `/progress/l1`. Must fail (`hasOnly`).
4. **Cross-User PII Read**: Authenticated `user2` calling `getDoc` on `/users/user1/private/info`. Must fail.
5. **Cross-User Progress Write**: Authenticated `user2` creating `/users/user1/progress/l1` with `userId: "user1"`. Must fail.
6. **ID Poisoning**: Creating `/users/user1/notes/<1500_char_id>` or `/courses/bad$id`. Must fail (`isValidId`).
7. **Unverified Email Spoofing**: Admin-matching email where `request.auth.token.email_verified == false`. Must fail (`isVerified()`).
8. **Client Timestamp Forgery**: Creating a `QuizAttempt` with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`. Must fail.
9. **Score Tampering After Submission**: Updating `score: 100` on an existing `/users/user1/quizAttempts/a1`. Must fail (`allow update: if false`).
10. **Unbounded Array Injection**: Sending `weakTopics` with 500 elements in `QuizAttempt`. Must fail (`size() <= 20`).
11. **Unpublished CMS Scraping**: Non-admin querying `/courses` where `published == false`. Must fail.
12. **Blanket User List Scraping**: Student calling `list` on `/users`. Must fail (`allow list: if isAdmin()`).
