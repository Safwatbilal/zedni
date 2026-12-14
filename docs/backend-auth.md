# Auth API: OTP only, with trusted devices (Zedni / زدني)

This replaces the earlier phone + password contract. **There are no passwords any more.**
A student proves they own the number with a 6-digit OTP. After a correct OTP, the server
issues a **device token**. The app keeps that token in secure storage, so the same number on the
same phone logs in later without a new code, even after logout.

All requests and responses are JSON with camelCase keys.
Phones are sent in E.164: `+9639XXXXXXXX`.

## 1. The flow in one picture

```
                 POST /auth/start/ { phone, deviceToken? }
                               │
        ┌──────────────────────┴───────────────────────┐
  token valid for an existing                    anything else
  account with this phone                (new number, no token, token for
        │                                 another account, revoked/expired)
        ▼                                              │
  { next: "session", session }            server sends OTP → { next: "otp", resendIn }
  (logged in, no code)                                 │
                                    POST /auth/otp/verify/ { phone, code }
                                                       │
                              ┌────────────────────────┴──────────────────┐
                       number has an account                       new number
                              │                                           │
              { next: "session", session }            { next: "register", verificationToken }
              session.deviceToken = NEW token                           │
                                               POST /auth/register/ { verificationToken, fullName, grade }
                                                                         │
                                                         Session (201), deviceToken = NEW token
```

Login and register share one entry point. The app keeps two screens ("تسجيل الدخول" and "إنشاء حساب"),
but both call `/auth/start/`. A registered number entered on the register screen just logs in after the OTP.
A new number entered on the login screen just goes on to the name and grade step after the OTP.

## 2. What changed from the old contract

| Old | New |
|---|---|
| `POST /auth/login/ { phone, password }` | **removed**. Use `POST /auth/start/` |
| `POST /auth/otp/send/ { phone, purpose: "register" }` | **kept, resend only**. Body is `{ phone }`, no `purpose`. The first code is sent by `/auth/start/` |
| `otp/send` returned `409 auth.errors.phoneTaken` for registered numbers | **removed**. Registered numbers get a code too (that is how they log in) |
| `POST /auth/otp/verify/` always returned `{ verificationToken }` | returns `session` for existing accounts, `verificationToken` only for new numbers |
| `POST /auth/register/` took `password` | **no `password`**. Returns `deviceToken` inside the session |
| error `auth.errors.invalidCredentials` | **removed** |
| User model has a password | drop it, or leave it unusable (`set_unusable_password()` in Django). Nothing reads it |

`/auth/token/refresh/` and `/auth/logout/` do not change.

## 3. Endpoints

### `POST /auth/start/`
The first step for both login and register.

Request:
```json
{ "phone": "+963912345678", "deviceToken": "dt_…" }
```
`deviceToken` is `null` or missing when the phone has never verified an OTP.

Response 200, one of:
```json
{ "next": "session", "session": { …Session… } }
```
```json
{ "next": "otp", "resendIn": 60 }
```

Server logic:
1. Normalise and validate the phone. If it is invalid, return 400 with `fields.phone = "validation.phoneInvalid"`.
2. If `deviceToken` is present: hash it and look it up in `TrustedDevice`. Return `next: "session"` **only if** all of these hold:
   - the row exists and is not revoked,
   - it belongs to a user whose phone equals the phone sent,
   - it has not expired (see §5).
   Then update `lastUsedAt` and issue a new access/refresh pair. **Do not** rotate the device token here, and do not include `deviceToken` in this session.
3. Otherwise generate an OTP, send it (SMS for now; the channel is a server detail) and return `next: "otp"`.
   **Never reveal whether the number has an account** at this step: the response is the same for both cases.

Rate limits apply (see §6). When limited, return `429 errors.rateLimited` with `retryAfter` (seconds).

### `POST /auth/otp/send/`
Resend only (the "إعادة إرسال الرمز" button).

Request: `{ "phone": "+963912345678" }`. Response 200: `{ "resendIn": 60 }`.
This invalidates the previous code for that phone. 429 if it is called before `resendIn` has passed.

### `POST /auth/otp/verify/`
Request: `{ "phone": "+963912345678", "code": "123456" }`

Response 200, one of:
```json
{ "next": "session", "session": { …Session…, "deviceToken": "dt_…" } }
```
```json
{ "next": "register", "verificationToken": "vt_…" }
```

- **Existing account:** mark the code used, create a `TrustedDevice` for this user, return the session with the **new** `deviceToken`.
- **New number:** mark the code used and return a `verificationToken` (short-lived: 15 minutes, single use, bound to the phone). Do not create a user yet. A user who closes the app on the name screen leaves no half-made account.

Errors: `400 auth.errors.wrongCode` (with `attemptsLeft`), `400 auth.errors.codeExpired`, `429 errors.rateLimited`.

### `POST /auth/register/`
Request:
```json
{ "verificationToken": "vt_…", "fullName": "أحمد محمد", "grade": "bac-sci", "acceptTerms": true }
```
`grade`: `"ninth" | "bac-sci" | "bac-lit"`. `fullName`: trimmed, 2 to 50 characters.

Response 201: `Session` **with** `deviceToken` (this device becomes trusted for the new account).

- `400 auth.errors.verificationExpired`: the token is unknown, used or expired. The app sends the student back to the phone screen.
- If someone registered this phone between verify and register (a race), treat it as a login: return the existing user's session. Do not create a duplicate.

### `POST /auth/token/refresh/` (unchanged)
`{ refreshToken }` → `{ accessToken, refreshToken }` (refresh tokens rotate). 401 = session over.

### `POST /auth/logout/` (unchanged)
`{ refreshToken }` with `Authorization: Bearer <access>` → 204.
This revokes the refresh token **only**. The device stays trusted. That is the behaviour we want:
log out, come back, type the same number, and you are in.

## 4. Session

```json
{
  "userId": 7,
  "accessToken": "…",
  "refreshToken": "…",
  "phone": "+963912345678",
  "user": { "id": 7, "fullName": "أحمد محمد", "phone": "+963912345678", "grade": "bac-sci" },
  "deviceToken": "dt_…"
}
```
`deviceToken` appears only right after a correct OTP (verify for an existing account, or register).
The app stores it whenever it is present and replaces any older one.

Every other call: `Authorization: Bearer <accessToken>`. The Android app also sends `X-Client-Platform: android`.

## 5. Trusted devices: data and rules

Suggested table `TrustedDevice`:

| field | notes |
|---|---|
| `id` | |
| `user` | FK |
| `tokenHash` | SHA-256 of the token. **Never store the raw token** |
| `platform` | from `X-Client-Platform` (`android` or `web`) |
| `userAgent` | for the future "my devices" list |
| `createdAt`, `lastUsedAt` | |
| `expiresAt` | suggested: 90 days after `lastUsedAt` (sliding). An unused device has to verify again |
| `revokedAt` | null = active |

Token: 32+ random bytes, URL-safe, prefixed `dt_`. It is sent only in the response body, never in a URL or a log.

Rules:
- One phone can have several trusted devices (phone + tablet). Cap at, say, 5 per user, and revoke the oldest when a 6th is added.
- One device token belongs to one user. If a student types a different number on the same phone, the token does not match, so that number needs an OTP. After it, the app stores the new token, so the first account will need an OTP again next time. That is expected.
- When the phone number on an account changes, or an admin blocks the account, revoke all of that user's devices.
- An admin action "تسجيل خروج من كل الأجهزة" revokes all devices and all refresh tokens.

The app keeps the token in secure storage on the device.
Clearing the app **cache** keeps it. Clearing app **data** or reinstalling removes it, and the student verifies again.

## 6. OTP rules (server side)

- 6 digits, from a cryptographically secure random source. Store only a hash.
- Valid for 5 minutes. One active code per phone: a resend invalidates the old one.
- 5 wrong attempts → the code is dead → `auth.errors.codeExpired` (ask for a new one).
- Resend cooldown: `resendIn` = 60 s, growing for repeated resends (60 → 120 → 300).
- Limits per phone: about 5 codes per hour and 10 per day. Also limit per IP, so one person cannot run up the SMS bill across many numbers.
- In dev (`api-dev`), a fixed test code for whitelisted numbers is fine. Never enable it in prod.

## 7. Errors

Any non-2xx body: `{ "code": "<i18n key>", "message"?: string, "fields"?: { "<field>": "<i18n key>" } }`.
The app shows `code` translated (`messages/ar.json`) and puts `fields` under their inputs.

| code | when |
|---|---|
| `validation.phoneInvalid` (in `fields.phone`) | start/send: invalid number (400) |
| `auth.errors.wrongCode` | verify: wrong code (400) |
| `auth.errors.codeExpired` | verify: code expired, used, or too many wrong attempts (400) |
| `auth.errors.verificationExpired` | register: verificationToken expired or used (400) |
| `errors.rateLimited` | too many attempts (429), with `retryAfter` |

## 8. Later (not now)

- **OTP on WhatsApp, with auto-login on the same phone (Android "zero-tap").** This needs a WhatsApp Business account, an approved *Authentication* template that carries the app's package name and signing-key hash, and a small Android plugin in the app. It does not change any endpoint above: only the channel `/auth/start/` and `/auth/otp/send/` use to deliver the code. It will get its own doc when we start on it.
- A "أجهزتي" page in the account screen, listing and revoking trusted devices.
