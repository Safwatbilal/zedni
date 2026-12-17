# Profile photo — زدني

The student can now add a profile photo from «حسابي». It shows on that page and in the home header next to the greeting. Today the app shows the default grey avatar for everyone, because the backend has no photo yet.

The app does the cropping. It always sends a **square 512×512 JPEG** (about 30–80 KB), cut by the student to the circle they want. The backend only stores it and gives it back.

## What the app needs

### 1. The photo in the profile

`GET /me/` (and every answer that returns the student: `PATCH /me/`, the session after login/register) gets one more field:

```jsonc
{ "id": 7, "fullName": "أحمد محمد", "phone": "+963912345678", "grade": "ninth",
  "avatar": "https://…/avatars/7/abc123.jpg" }   // null = no photo
```

- `avatar` is a full URL the app can put straight into `<img>`, with no token. The app is a WebView and loads it like any image.
- **A new photo needs a new URL** (not the same URL with new bytes). The phone caches images, so if the URL stays the same the student keeps seeing the old photo.
- No photo: `null`. The app then shows the default avatar.

### 2. Set or change the photo

`POST /me/avatar/`: `multipart/form-data` with one file field, `avatar` (`avatar.jpg`, `image/jpeg`).

- Answer: **200 with the whole profile** (same shape as `GET /me/`), with the new `avatar` URL. The app takes the URL from this answer.
- The old photo can be deleted. Nothing else points to it.
- Cases the app expects:

| case | answer | what the student sees |
|---|---|---|
| saved | 200 + profile | «تم حفظ صورتك» |
| not an image / can't be read | 400 `{ "code": "profile.errors.avatarInvalid" }` | the message under that key |
| too big (say over 2 MB; the app never sends that much) | 400 `{ "code": "profile.errors.avatarTooBig" }` | the message under that key |
| no session | 401 (as everywhere) | — |

### 3. Remove the photo

`DELETE /me/avatar/`: answers **200 with the whole profile**, `avatar: null`. Removing when there is no photo is not an error (same 200).

## Notes

- The photo belongs to the student only. The parent's weekly report and the admin console don't need it for now. If admin-zedni shows students later, the same `avatar` URL works there too.
- A student who signs out and back in (or on a new phone) gets the photo from `GET /me/`. The phone only keeps the URL.
- The two error keys above are new. Please send them exactly like that, and the app will add the Arabic texts.
