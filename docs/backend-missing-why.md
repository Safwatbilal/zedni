# Religion questions reach the app without `why` (Zedni / زدني)

## What the student sees

In practice, after answering a question, the student taps «الشرح». The panel opens empty. On a phone reading the
dev backend, this happened with `rel-1-1.q1.5` (the word «الرقيم», lesson «نعمة القرآن الكريم»).

The app shows the explanation from the question's `why` field and the book page from its `page` field. Both are
missing in the copy the backend serves, so there is nothing to show.

## What our files have

Every one of the 1,600 religion questions in our export (`subjects/religion.json` and `lessons/*.json`) has `why`
and `page`. The explanation is the book's own text, and `page` is the page it comes from. The same question in our file:

```json
{
  "id": "rel-1-1.q1.5",
  "kind": "mcq",
  "page": 9,
  "q": "المعنى الصحيح لكلمة ﴿الرَّقِيمِ﴾ في قوله تعالى: ﴿أَمْ حَسِبْتَ أَنَّ أَصْحَابَ الْكَهْفِ وَالرَّقِيمِ﴾:",
  "options": ["لوحٌ حجريٌّ كُتبت فيه أسماء أصحاب الكهف", "الكلب الذي رافق أصحاب الكهف", "الجبل الذي فيه الكهف", "المدينة التي خرجوا منها"],
  "answer": 0,
  "mark": 5,
  "why": "في معاني المفردات: ﴿الرَّقِيمِ﴾ لوحٌ حجريٌّ كُتبت فيه أسماء أصحاب الكهف."
}
```

The app should show this under «الشرح»:

> **السبب:** في معاني المفردات: ﴿الرَّقِيمِ﴾ لوحٌ حجريٌّ كُتبت فيه أسماء أصحاب الكهف.
> من الكتاب · ص 9

## What we need

Requests 2 and 3 should return every field of every question exactly as it is in our files. Nothing should be
dropped or renamed. Your plan says this already (§9: "every field of §2 – §3 stays as you wrote it"). These are the
fields that are easy to lose when the JSON is rebuilt:

| Field | Where | Used for |
|---|---|---|
| `why` | every question | the explanation under «الشرح» (the book's text) |
| `page` | every question | «من الكتاب · ص N» under the explanation |
| `explain` | questions that have it | the step-by-step explanation |
| `points` | `recall` | grading on the phone until step 4 |
| `ask`, `pick`, `text` | `recall` / `recite` | how the question is asked and graded |
| `rules` | every lesson | the lesson's book page |

Fields we add later should come through unchanged too, without a backend change for each one.

## How to check

1. `GET /api/v1/content/lessons/rel-1-1/` with a student token.
2. Find the question `rel-1-1.q1.5`.
3. It should have `why` and `page`, with the values above.

A quick check over the whole subject: in request 2, the number of questions with a non-empty `why` should be **1,600**
(`mcq` 159, `tf` 483, `recall` 944, `recite` 14).

When the fix is deployed, the lessons' hashes change, so phones fetch the fixed copy by themselves. Nothing is needed
on the app's side.
