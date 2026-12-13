# Ads API — زدني (home banners)

The home screen carousel shows ads managed from the admin panel. No images: each ad is a ticket-style card (text + a stub that shows the discount, the date, or the kind's icon). Client code: `src/module/home/ads.ts`, UI: `src/module/home/components/Banners.tsx`.
Until this endpoint exists, `VITE_TEST_MODE=true` shows `SAMPLE_ADS`; otherwise a failed request just hides the carousel.

## `GET /ads/?grade=<ninth|bac-sci|bac-lit>`

Returns only **active** ads for that grade (started, not ended, published), sorted by the admin's order. No pagination.

```jsonc
[
  {
    "id": "a1",
    "kind": "discount",            // discount | offer | new | event | news
    "title": "خصم على باقة كل الموادّ", // one line, ~28 chars max
    "text": "كل موادّ الصف باشتراك واحد.",  // optional, one line
    "cta": "اشترك",                 // optional, default «التفاصيل»
    "discount": { "percent": 30, "price": 105000, "oldPrice": 150000 }, // discount only, all fields optional
    "eventAt": "2026-12-18T18:00:00+03:00", // event only
    "endsAt": "2026-12-16T23:59:00+03:00",  // optional; ad disappears after it, discount shows «بقيت 3 أيام»
    "grades": ["ninth"],           // optional, empty/missing = all grades
    "target": { "type": "subscribe", "bundle": true }
  }
]
```

### `kind` — what the card shows

| kind | label | extra on the card |
|---|---|---|
| `discount` | خصم | `30%` on the ticket stub, new price with old price struck, time left until `endsAt` |
| `offer` | عرض | — (bundle, free lesson, gift) |
| `new` | جديد | — (new subject, lessons, feature) |
| `event` | موعد | day, month and time of `eventAt` on the stub (live session, mock exam, contest) |
| `news` | خبر | — (ministry news, exam dates) |

### `target` — what a tap does

| type | fields | action |
|---|---|---|
| `subscribe` | `subjects?: SubjectId[]`, `bundle?: bool` | opens the subscribe sheet; hidden for students who already own all of it |
| `subject` | `subject` | `/subject/<id>` |
| `lesson` | `lesson` | `/lesson/<id>` |
| `page` | `path` | in-app path, e.g. `/exams` |
| `url` | `url` | opens outside the app |
| `none` | — | not tappable, no button |

### Admin form fields

kind, title, text, button text, target (+ its field), grades, start date, end date, order, published. For `discount`: percent, price, old price. For `event`: event date and time.
