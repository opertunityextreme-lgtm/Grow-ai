# Firestore Security Specification

## 1. Data Invariants
- `users/{userId}`:
  - `uid` must match the document ID and `request.auth.uid`.
  - `email` must match `request.auth.token.email`.
  - `createdAt` must be set to `request.time` on creation and be immutable.
  - `updatedAt` must be set to `request.time` on every update.
  - A user can only read and write their own profile.

## 2. The "Dirty Dozen" Payloads
These payloads are designed to test the robustness of the security rules.

1. **Identity Spoofing**: Attempt to create a user profile with a different `uid`.
   - Path: `users/attacker_uid`
   - Payload: `{ "uid": "victim_uid", "email": "victim@example.com", ... }`
2. **Email Hijacking**: Attempt to set an email that doesn't match the auth token.
   - Payload: `{ "uid": "my_uid", "email": "wrong@example.com", ... }`
3. **Ghost Field Injection**: Attempt to inject unauthorized fields.
   - Payload: `{ "uid": "my_uid", "isAdmin": true, ... }`
4. **Timestamp Forgery (Create)**: Attempt to set a custom `createdAt`.
   - Payload: `{ "uid": "my_uid", "createdAt": "2020-01-01T00:00:00Z", ... }`
5. **Timestamp Forgery (Update)**: Attempt to update without updating `updatedAt`.
   - Payload: `{ "displayName": "New Name" }` (Missing `updatedAt` update)
6. **Immutability Breach**: Attempt to change `createdAt` during update.
   - Payload: `{ "createdAt": "2026-01-01T00:00:00Z", ... }`
7. **Cross-User Leak**: Attempt to read another user's profile.
   - Operation: `get(users/victim_uid)`
8. **Unauthorized List**: Attempt to list all users.
   - Operation: `list(users)`
9. **ID Poisoning**: Attempt to use an invalid ID format.
   - Path: `users/$$invalid$$`
10. **Type Mismatch**: Attempt to set `uid` as a number.
    - Payload: `{ "uid": 123, ... }`
11. **Size Violation**: Attempt to set a massive `displayName`.
    - Payload: `{ "displayName": "A".repeat(2000), ... }`
12. **Unverified Access**: Attempt to write with an unverified email (if `email_verified` is required).

## 3. The Test Runner (Mock)
See `firestore.rules.test.ts` for implementation.
