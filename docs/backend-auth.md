# Auth API — SYREUS مِراس

Base URL: `VITE_API_URL` (default `https://api-dev.syreus.sy/api/v1`). JSON, camelCase, same conventions as the student API.
Client code: `src/module/auth/api/index.ts`, HTTP client: `src/lib/api.ts`.

Phones are sent in E.164: `+9639XXXXXXXX`.

## Errors

Any non-2xx body: `{ "code": "<i18n key>", "message"?: string, "fields"?: { "<field>": "<i18n key>" } }`.
The app shows `code` translated (`messages/ar.json`, `messages/en.json`) and puts `fields` under their inputs.

| code | when |
|---|---|
| `auth.errors.invalidCredentials` | login: wrong phone or password (401) |
| `auth.errors.phoneTaken` | otp/send: number already has an account (409) |
| `auth.errors.wrongCode` | otp/verify: wrong code (400) |
| `auth.errors.codeExpired` | otp/verify: code expired (400) |
| `auth.errors.verificationExpired` | register: verificationToken expired/used (400) |
| `errors.rateLimited` | too many attempts (429) |

## Endpoints

### `POST /auth/login/`
`{ phone, password }` → `Session`

### `POST /auth/otp/send/`
`{ phone, purpose: "register" }` → `{ resendIn: number }` (seconds until a resend is allowed; app defaults to 60)

### `POST /auth/otp/verify/`
`{ phone, code, purpose: "register" }` → `{ verificationToken: string }` (short-lived, single use)

### `POST /auth/register/`
`{ verificationToken, fullName, grade, password, acceptTerms: true }` → `Session` (201)
`grade`: `"ninth" | "bac-sci" | "bac-lit"`. Password: 8+ characters.

### `POST /auth/token/refresh/`
`{ refreshToken }` → `{ accessToken, refreshToken }` (refresh tokens rotate). 401 = session over.

### `POST /auth/logout/`
`{ refreshToken }` (with `Authorization: Bearer <access>`) → 204

## Session

```json
{
  "userId": 7,
  "accessToken": "…",
  "refreshToken": "…",
  "phone": "+963912345678",
  "user": { "id": 7, "fullName": "…", "phone": "+963912345678", "grade": "bac-sci" }
}
```

Every other call: `Authorization: Bearer <accessToken>`. The Android app also sends `X-Client-Platform: android`.
