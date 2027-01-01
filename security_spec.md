# Security Spec — 2027 Community Stamp Book

## 1. Data Invariants
- Collection: `/stamps/{stampId}` (public, non-PII, append-only guestbook).
- Allowed fields (strictly closed schema): `name`, `city`, `note`, `color`, `tilt`, `createdAt`.
- `name`: required string, `1 <= size <= 20`.
- `city`: required string, `1 <= size <= 20`.
- `note`: required string, `0 <= size <= 60`.
- `color`: required enum string in `['cobalt', 'crimson', 'emerald', 'charcoal']`.
- `tilt`: required number (`int` or `float`) with `-12 <= tilt <= 12`.
- `createdAt`: required Firestore timestamp strictly equal to `request.time`.
- `stampId`: matches `^[a-zA-Z0-9_\-]+$` and length `<= 128`.
- Mutations: `update` and `delete` are denied for all client callers (moderation happens in Firebase Console).
- No PII (email, phone, IP, auth tokens) is ever stored in `/stamps`.

## 2. Dirty Dozen Malicious Payloads (All Must Fail)
1. **Shadow / Ghost Field**: `{ name: "Eve", city: "NYC", note: "Hi", color: "cobalt", tilt: 2, isAdmin: true, createdAt: serverTimestamp }`
2. **Missing Required Field (`note`)**: `{ name: "Eve", city: "NYC", color: "cobalt", tilt: 2, createdAt: serverTimestamp }`
3. **Oversized `name` (> 20 chars)**: `{ name: "A".repeat(25), city: "NYC", note: "", color: "cobalt", tilt: 0, createdAt: serverTimestamp }`
4. **Empty `name`**: `{ name: "", city: "NYC", note: "", color: "cobalt", tilt: 0, createdAt: serverTimestamp }`
5. **Oversized `city` (> 20 chars)**: `{ name: "Bob", city: "C".repeat(30), note: "", color: "emerald", tilt: 0, createdAt: serverTimestamp }`
6. **Oversized `note` (> 60 chars)**: `{ name: "Bob", city: "Kampala", note: "N".repeat(80), color: "crimson", tilt: 0, createdAt: serverTimestamp }`
7. **Invalid Ink Color**: `{ name: "Bob", city: "Kampala", note: "Hi", color: "neon-pink", tilt: 0, createdAt: serverTimestamp }`
8. **Out-of-Bounds `tilt` (> 12)**: `{ name: "Bob", city: "Kampala", note: "Hi", color: "cobalt", tilt: 90, createdAt: serverTimestamp }`
9. **Wrong `tilt` Type (string)**: `{ name: "Bob", city: "Kampala", note: "Hi", color: "cobalt", tilt: "5deg", createdAt: serverTimestamp }`
10. **Forged Client Timestamp**: `{ name: "Bob", city: "Kampala", note: "Hi", color: "cobalt", tilt: 2, createdAt: "2020-01-01T00:00:00Z" }`
11. **Poisoned Document ID**: `/stamps/bad$id/../../../x` or ID length `> 128`.
12. **Client Update / Delete Attempt**: Updating `note` or deleting an existing stamp doc from client SDK.
