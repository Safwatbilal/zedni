# Lesson content and student progress: everything the backend needs (Zedni / زدني)

> **For now this covers التربية الدينية الإسلامية, 9th grade, only.**
> The other subjects (math, science, physics & chemistry, social studies, English) have more question kinds and will
> bring **new cases** (drawings on a grid, images with labels, ordering, maps…). They will be added one subject at a time.

This is the one document for the backend about lesson content and student progress. It explains:
- what we did with the religion data and what every field means (§1 – §3),
- the situations the app has to handle (§4),
- the exact requests the app **already makes** and the JSON it expects (§5 – §6),
- a day-by-day scenario (§7), and what is still missing on each side (§8).

The app side is built and tested against JSON files that stand in for the backend. **From now on the app is built
against this backend**: once the endpoints in §5 and §6 answer on the dev server, we switch one setting and the app
stops using the files. How the backend stores and builds the data (models, tables, engines) is the backend's decision.

---

## 1. What we did with the data

### 1.1 Where it comes from
- **The 2026 book** (التربية الدينية الإسلامية، الصف التاسع، طبعة 2026), page by page. Every question and every answer
  is taken **word for word from the book**, with its page. Where the book gives no answer, the question was removed.
- **The 2026 exam paper** (model exam, 1.5 h, 200 marks). It has 5 questions split into **12 parts**
  («السؤال الأول – أولاً: اختر المعنى الصحيح للكلمات الآتية»، 10 marks …). We used it to decide **which kinds of
  questions exist and how they are worded**: every question in the app looks like a question from the paper.
- **The teacher's guide** for the official answers: a long answer is split into **points** (for «عدّد», «علّل»…).

### 1.2 How it is shaped
Every lesson is split **by exam part**: a lesson section = one part of the paper, with all the questions of that lesson
for that part. So when the student practises a section, they practise exactly that part of the paper.

```
Religion (9th grade)
 ├─ 12 exam parts     number, question number on the paper (1 – 5), heading, text, marks
 └─ 7 units           القرآن الكريم (تلاوة)، القرآن الكريم (استحفاظ)، الحديث النبوي الشريف، العقيدة، العبادات، الأخلاق، السيرة
     └─ 32 lessons    title, book pages («نعمة القرآن الكريم»، ص 7 – 11)
         └─ 197 sections   one per exam part present in the lesson
             └─ 1600 questions
```

Not every lesson has every part. Parts 1–3 and 6–7 (Qur'an recitation, ḥadīth) exist only in the 6 lessons of units 1 and 3,
parts 4–5 (memorisation) only in the 4 lessons of unit 2; parts 8–12 are in (almost) every lesson.

### 1.3 From TypeScript to JSON
The content was written as TypeScript inside the app (`src/module/lesson/content/religion/rel-*.ts`).
`npx tsx scripts/export-content.ts` turns it into JSON in the shapes of §5. That JSON is:
- what the app downloads **today** (from `public/mock-api/content/`, standing in for the backend),
- **the first upload** for the backend. Nobody types the content again.

The export added three things that were not in the TypeScript:

| Added | What | Why |
|---|---|---|
| **ids** | lesson `rel-2-1`, section `rel-2-1.q4` (lesson + exam part), question `rel-2-1.q4.1` (+ position) | progress, mistakes and question states point to them (case 3) |
| **`hash`** per lesson | changes whenever anything inside the lesson changes | the app updates only the lessons that changed (case 2) |
| **`version`** per subject + `metaHash` | the version goes up on any change; `metaHash` covers everything except lessons | the app knows when to look for changes |

The ids are readable only because the first export built them from position. **From now on an id never changes and is
never reused**, even if the question moves or its text changes. A new question gets a new id; it does not have to follow the pattern.

### 1.4 What the app does with it after download
- **Not downloaded, online:** fetches the whole subject (request 2) when the student opens it and keeps it **in memory only**
  for that session. Nothing is saved. This is how most students use the app.
- **Downloaded** (the «تحميل» button on the subject page): stores it on the phone (SQLite) and reads it from there, also offline.
- Orders the sections of a lesson by exam part and titles each one from `examParts`
  («السؤال الثاني – أولاً: أتمم أحد النصّين الآتيين»). If a section has no `hint`, it shows «بالفحص 20 درجة» from the part's marks.
- Shuffles parts listed in `shuffle` (1 and 2) on every visit: the order of the questions and of the options.
- Cuts `recite` questions with `pick` into random passages on every visit (§3).

### 1.5 Size
Whole subject: **644 KB** of JSON, **108 KB** gzip. One lesson: about **22 KB** (4 KB gzip). No images in religion.

---

## 2. Every field

### Subject

| Field | Example | Meaning |
|---|---|---|
| `id` | `religion` | the subject |
| `grade` | `ninth` | |
| `version` | `1` | goes up on **any** change in the subject |
| `title` | `التربية الدينية الإسلامية` | |
| `shuffle` | `[1, 2]` | exam parts whose questions and options are shuffled on every visit |
| `examParts[]` | `{ "n": 2, "qn": 1, "label": "السؤال الأول – ثانياً", "title": "اختر الحكم التجويدي الصحيح ممّا يأتي", "marks": 20 }` | `n` = part (1–12, what `sections[].q` points to), `qn` = question on the paper (1–5), `label` + `title` as printed, `marks` on the paper |
| `units[]` | `{ "n": 1, "title": "القرآن الكريم (تلاوة)", "lessons": [...] }` | all 7 units; a unit lists only lessons that have content |

### Lesson

| Field | Example | Meaning |
|---|---|---|
| `id` | `rel-2-1` | never changes |
| `unit`, `n` | `2`, `1` | unit number, lesson number inside the unit |
| `title` | `خيرة الخلق عباد الرحمن` | |
| `pages` | `31 – 35` | book pages, as text |
| `unitKey` | `rel-2` | the unit in the app's lists |
| `rules` | `{ "page": "31", "lines": [] }` | «تعلّم» lines from the book; **empty in religion** (used by math) |
| `hash` | `df4cb731aee6bb13` | changes whenever anything inside the lesson changes |
| `sections[]` | | below |

### Section

| Field | Example | Meaning |
|---|---|---|
| `id` | `rel-2-1.q4` | never changes |
| `q` | `4` | the exam part (1–12) |
| `title` | `أتمم النص` | short name; the app shows the exam part's heading instead |
| `page` | `31` | book page, as text |
| `hint` | `""` | optional line under the title; **empty in religion** |
| `items[]` | | the questions, §3 |

### Fields every question has

| Field | Meaning |
|---|---|
| `id` | never changes |
| `kind` | `mcq`, `tf`, `recall`, `recite` |
| `page` | book page (number) |
| `q` | the question as worded on the paper |
| `mark` | the question's marks (mcq/tf 5; recall 5 – 25; recite 15 – 20) |
| `why` | the source in the book, shown after answering («ص 7: سورة الكهف من السور المكّيّة.») |

---

## 3. The four question kinds

### `mcq`: اختر (159 questions)
2–6 options, `answer` = index of the right one. Options like «جميع ما سبق» keep their place when shuffled.
```json
{ "id": "rel-1-1.q1.1", "kind": "mcq", "page": 9, "mark": 5,
  "q": "المعنى الصحيح لكلمة ﴿عِوَجًا﴾ في قوله تعالى: ﴿وَلَمْ يَجْعَلْ لَهُ عِوَجًا﴾:",
  "options": ["اختلافاً والتباساً", "عذاباً", "تراباً لا نبات فيه", "مُهلِكاً"],
  "answer": 0,
  "why": "من معاني المفردات ص 9." }
```

### `tf`: صح أو غلط (483 questions)
```json
{ "id": "rel-1-1.q9.1", "kind": "tf", "page": 7, "mark": 5,
  "q": "سورة الكهف من السور المدنيّة.", "answer": false,
  "why": "ص 7: سورة الكهف من السور المكّيّة." }
```

### `recall`: the student writes or says the answer (944 questions)
`ask` is the kind of request on the paper:

| `ask` | On the paper | Count |
|---|---|---|
| `fill` | املأ الفراغ | 270 |
| `enumerate` | عدّد | 209 |
| `cause` | علّل | 193 |
| `define` | عرّف | 144 |
| `answer` | أجب (دراسة الحديث) | 59 |
| `guide` | ما التوجيه الإلهي / الدرس المستفاد | 34 |
| `explain` | فسّر | 29 |
| `name` | سمِّ | 6 |

The book's answer is split into `points`; `need` = how many points are required («عدّد اثنين» → 2; missing = all).
`keys` are the keywords the phone grades with **today** (case 4 explains why that has to change).
```json
{ "id": "rel-1-1.q8.1", "kind": "recall", "ask": "enumerate", "page": 7, "mark": 20,
  "q": "عدّد المحاور التي تدور حولها موضوعات سورة الكهف.",
  "points": [
    { "text": "توحيد الله تعالى", "keys": ["توحيد"] },
    { "text": "إثبات الوحي", "keys": ["وحي"] },
    { "text": "قدرة الله تعالى", "keys": ["قدره"] },
    { "text": "البعث والنشور", "keys": ["بعث", "نشور"] }
  ],
  "why": "بين يدي سورة الكهف ص 7." }
```

### `recite`: تسميع from memory, āyāt and ḥadīth (14 questions)
«أتمم الآيات» and «اكتب الحديث». `lines` is the exact text, one āyah (or ḥadīth sentence) per line, Uthmani script, full tashkeel.
```json
{ "id": "rel-2-1.q4.1", "kind": "recite", "page": 31, "mark": 20,
  "q": "أتمم: من قوله تعالى: ﴿وَعِبَادُ ٱلرَّحْمَٰنِ…﴾ إلى قوله تعالى: ﴿…وَكَانَ ٱللَّهُ غَفُورًا رَّحِيمًا﴾",
  "lines": ["وَعِبَادُ ٱلرَّحْمَٰنِ ٱلَّذِينَ يَمْشُونَ عَلَى ٱلْأَرْضِ هَوْنًا …", "…"],
  "pick": { "min": 2, "max": 4, "count": 3, "from": 63, "surah": "الفرقان" } }
```
With `pick` (4 questions), every visit asks `count` random passages of `min`–`max` lines, like the real exam
(a new start and end each time). `from` is the āyah number of the first line. All passages keep the question's `id`.

---

## 4. The cases

### What the app sends for `recall` and `recite`: always text, never audio
The student can **type** the answer or **say** it with the mic. When they speak, the phone turns the voice into text
and **sends it as soon as they tap «إنهاء»**: the student cannot edit what the mic heard. After grading, the app shows
them what they said and what the right answer is. **The backend only ever receives text.** No audio is recorded or uploaded.

### Case 1: online by default, downloaded only when the student asks
- **Normal use is online.** A student who never downloads opens the subject and its lessons from the backend while online.
  Nothing is saved on the phone for that.
- **Downloading is the student's choice**, from one place only: a card on the subject page that explains
  «ادرس دون إنترنت: حمّل المادة مرة واحدة لتدرسها … دون إنترنت», with the size and a **«تحميل»** button.
  There is no download per unit and nothing is saved automatically.
- After downloading, everything that can work offline works offline (table at the end of §4).
- If the download breaks halfway, the subject is not considered downloaded.
- Offline and not downloaded: the app says «أنت غير متصل بالإنترنت … حمّلها من صفحة المادة لتدرسها دون إنترنت»,
  and opens the lessons by itself as soon as the internet comes back.

### Case 2: we change the content after students downloaded it
- We fix a question, add one, delete one, or add a whole lesson, at any time.
- The phone finds out **by itself** when online and updates **only what changed**.
- The student does not press anything. A lesson open on the screen switches on the next visit.

### Case 3: the student's progress must survive updates
- Question states, section scores and mistakes are saved **by id**.
- Editing a question's text, or reordering questions, does **not** lose anything. A mistake follows its question to its new place.
- Deleting a question removes it (and its mistake); a new question is new.

### Case 4: `recall` answers cannot be graded with keywords
Today the phone marks a point as said when one of its `keys` appears in the answer. That fails both ways:
- **Right answer, zero marks.** Keys «اختبار / ابتلاء»; the student says «الدنيا امتحان من الله للناس». Correct meaning, no key word → nothing.
- **Wrong answer, full marks.** The key word inside a wrong or opposite sentence («مو اختبار…») → full mark.

What we need: an answer judged **by meaning against the book's answer**, point by point.
- Paraphrase, synonyms, Syrian dialect, spelling mistakes and speech-to-text noise are fine.
- A key word inside a wrong or negated statement is wrong.
- The reference is the book's answer, not general knowledge (religious content).
- The same answer to the same question always gets the same result.
- This **always needs internet**. Offline, the app shows «التسميع يحتاج إلى اتصال بالإنترنت» and the student can skip.
- The book's answer should **not** be readable from the downloaded files before the student answers.
  Today it is (`points`), because the phone grades. Once the backend grades, `points` can leave the download.

After grading, the app needs for **each point**: correct / wrong / missing, the book's text for the point,
and an optional one-line note; plus the score.

### Case 5: `recite` (āyāt and ḥadīth) must be strict
- The student taps the mic, recites the **whole passage** with no interruption, then taps **«إنهاء»**.
  The feeling we want: reciting in front of a teacher who listens to the end.
- The app sends the **text** of what the student said (or typed), with the question and which passage was asked
  (with `pick`, the lines cut for this visit).
- Grading is **strict, letter by letter**. One wrong word is a wrong word. No «close enough».
  Only writing differences are not mistakes: tashkeel, Qur'anic marks, hamza forms, ى/ي, ة/ه, Uthmani vs standard spelling
  (ٱلرَّحْمَٰنِ = الرحمن).
- The text comes from the phone's speech-to-text, so it has no tashkeel and may have small spelling noise
  (missing «ال», broken hamzas). That is not a recitation mistake; a different word, a missing word or a changed letter is.
- This **always needs internet**, like `recall`.
- The goal is that the student **knows exactly what they said and where they went wrong**; the mark comes second.
  After «إنهاء» the app needs:
  - the passage word by word (as in the book, with tashkeel), each word correct / wrong (with what the student said instead) / missing,
  - words the student said that are not in the text, and where,
  - the score.
- The app already has the student's text, so it shows it as «هكذا سمعناك» next to the result.
- Mistakes in harakāt and tajwīd are out of scope: text from speech carries no tashkeel.

### Case 6: the student disagrees with a grade
On `recall` and `recite` results there is an «اعتراض» button. Someone on our side reviews it from the admin panel,
and the corrected result should apply to the next student who gives the same answer.

### Case 7: the student sees what they already know and what to focus on
**Every question always comes back**: the student decides what to study, the app only tells them where they stand.

| State | When | What the student sees on the question (practice only) |
|---|---|---|
| جديد (new) | never answered | nothing |
| غلط (wrong) | the last answer was wrong | «ركّز عليه: أخطأت فيه من قبل» |
| صح مرة (once) | answered right once | nothing |
| متقن (mastered) | answered right **twice, on two different days** | «أتقنته: أجبت عنه صحيحاً من قبل» |

- The note shows the state **as it was when the visit started**; it does not change while the student answers.
- A wrong answer on a mastered question sends it back to «غلط».
- «Two different days» = the student's calendar day on the phone when they answered.
- The section card shows «متقن 18 من 25» once at least one question is mastered.
- **Only in practice** (lesson sections, «تدرّب وامتحن نفسك», «صحّح الأخطاء»). In exams nothing is shown, like the real
  exam, but exam answers still change the states.
- Full marks = right, anything less = wrong (also for `recall` and `recite`).
- **«صحّح الأخطاء» = the questions in state «غلط».** A question leaves the list when answered right anywhere.

### Case 8: everything done offline reaches the backend when the internet comes back
Same approach as the outbox in our tredro-mandoub app:
- **On the phone, nothing waits for the internet.** Every answer is graded and the state changes at once. No «saving…» screen.
- **Every answer and every finished section is one record** in a waiting list on the phone, with an **id made on the phone**.
- **When the list is sent:** right after an answer when online, at launch, when the internet comes back, when the app
  returns to the foreground, and every 20 s while records wait (the phone sometimes says «connected» before the internet works).
  Oldest first, up to 100 records per request.
- **The same record can arrive twice** (the server got it but the phone lost the answer). The backend counts it **once**: same `id`.
- **No answer from the server:** the records stay and go next time. The student is not told anything.
- **The server refuses a record** (e.g. the question was deleted after the student answered it offline): it is dropped, the rest
  continue. Unlike tredro there is no screen to fix it: it is a practice answer, not an invoice.
- **A record leaves the phone only after the server accepted it.** If the app dies first, it is still there on the next launch.
- **Records arrive late and out of order between devices** (a week offline on one phone). What counts is the time on the
  phone (`answeredAt`, `finishedAt`), not the arrival time.
- **A new phone, a reinstall, a second phone:** after login the app asks for the student's progress and merges it with
  what is on the phone (the newer wins), then sends what still waits.

### Summary: what works offline

| | Offline | Online |
|---|---|---|
| Reading lessons, sections, exam parts | ✓ (after download) | ✓ |
| `mcq`, `tf` (graded on the phone) | ✓ | ✓ |
| `recall` | ✗ «التسميع يحتاج إلى اتصال بالإنترنت» (case 4, once built) | ✓ graded by meaning |
| `recite` | ✗ same message | ✓ strict, letter by letter |
| Content updates | ✗ | ✓ automatic (case 2) |
| Question states, section scores, mistakes | ✓ saved on the phone | ✓ sent to the backend; also when the internet comes back |

---

## 5. Content requests (built on the app side)

Same base URL and `Authorization: Bearer …` token as every other API call (docs/zedni-api.md).
If you prefer other paths, tell us: it is one file on our side (`src/module/content/api.ts`).

| # | Request | When the app sends it | Answer |
|---|---|---|---|
| 1 | `GET /content/manifest/?grade=ninth` | every launch while online, when the subject page opens, when the phone comes back online | 5.1 |
| 2 | `GET /content/subjects/religion/` | the student taps «تحميل»; the student opens the subject online without having downloaded it (once per session); when most of a downloaded subject changed | 5.2 |
| 3 | `GET /content/lessons/<lessonId>/` | an update where only some lessons changed, one request per changed lesson | 5.3 |

- **gzip** on request 2 (644 KB → 108 KB) and **`Content-Length`** if you can (the progress bar; without it the app uses `gzipSize`).
- The manifest must be **fast**: the app gives up after 8 s and opens with what it has.

### 5.1 Manifest
```json
{
  "grade": "ninth",
  "subjects": [
    {
      "id": "religion",
      "version": 1,
      "size": 659084,
      "gzipSize": 110191,
      "metaHash": "2a37ab1e354df0b2",
      "lessons": [
        { "id": "rel-1-1", "hash": "2d5edba50998f194" },
        { "id": "rel-1-2", "hash": "1a927be1a4214d76" }
      ]
    }
  ]
}
```

| Field | Rule the app relies on |
|---|---|
| `version` | **goes up whenever anything in the subject changes.** Same number = nothing to do. |
| `size`, `gzipSize` | bytes of request 2; `gzipSize` is shown before downloading («الحجم: 108 كيلوبايت») |
| `metaHash` | changes when the subject itself changes (title, exam parts, units, `shuffle`) → the app downloads the whole subject again |
| `lessons[].hash` | **changes whenever anything inside that lesson changes, and only then** |

A hash can be anything (a hash, a counter, a timestamp). The app only checks if it equals the one it saved.

### 5.2 Subject: everything inside it, in one answer
Request 2 is what the «تحميل» button gets, so it must return **the whole content of the subject, not only the subject**:
all units, all lessons, all sections and **every question with its answer, options, points, `why` and recite text**,
plus the exam parts. After it, the phone needs nothing else to study offline. The fields are those of §2,
the lessons inside `units[].lessons` (`subjects/religion.json` in the zip is exactly this answer).
### 5.3 Lesson: one lesson object of §2

**How the app updates** (after request 1 at launch): same `version` → nothing. Otherwise it compares the lesson hashes:
changed or new lessons → request 3 for each; lessons missing from the manifest → deleted from the phone.
If `metaHash` changed, or more than half of the lessons changed → request 2 instead. Everything is saved in one step:
if a request fails, the old version stays and it tries again next launch.

---

## 6. Progress requests (built on the app side)

Both need the student's token. Today, while the app reads content from the files, it sends nothing: records wait on the
phone and go out as soon as the backend is switched on.

| # | Request | When the app sends it |
|---|---|---|
| 4 | `POST /progress/sync/` | right after an answer or a finished section when online; launch; internet back; app back to the foreground; every 20 s while records wait |
| 5 | `GET /progress/` | at launch and right after login |

### 6.1 Request 4: answers and finished sections
```json
{
  "answers": [
    { "id": "3a626448-32c7-45ca-bf9b-91fb078e37d8", "itemId": "rel-1-1.q1.7", "lessonId": "rel-1-1",
      "correct": false, "score": 0, "max": 5, "answeredAt": "2026-12-16T13:17:40+03:00", "mode": "practice" }
  ],
  "sections": [
    { "id": "b22b2930-1885-4383-a3d0-fca5429d3ceb", "sectionId": "rel-1-2.q1", "lessonId": "rel-1-2",
      "score": 6, "max": 8, "finishedAt": "2026-12-16T13:29:27+03:00" }
  ]
}
```
- `id`: made on the phone, the same on every send. **The same `id` can arrive twice; count it once.**
- `answeredAt` / `finishedAt`: the phone's time with its offset. Can be days old.
- `answers[].correct` = full marks on that question. `mode`: `practice` (lesson sections, «تدرّب», «صحّح الأخطاء») or `exam` (a timed paper).
- `sections[]`: the student finished a lesson section. Its score **replaces** the previous score of that section
  (the newest `finishedAt` wins). In religion practice the score is the number of right answers out of the questions.
- `recall` and `recite` are graded on the phone today, so they come here too. Once the backend grades them (cases 4–5),
  the app stops sending them here.

| Your answer | The app |
|---|---|
| any 2xx | the whole batch is done and deleted from the phone. Refusing single records inside it is fine; the app does not need to know. |
| no answer / timeout, 401, 403, 429, 5xx | keeps everything, tries again later |
| any other 4xx | deletes the batch (a practice answer is not worth blocking the queue) |

### 6.2 Request 5: the student's progress
```json
{
  "states": {
    "rel-1-1.q1.7": { "state": "wrong", "answeredAt": "2026-12-16T13:17:40+03:00" },
    "rel-1-1.q1.3": { "state": "mastered", "answeredAt": "2026-12-15T09:02:11+03:00" },
    "rel-2-1.q9.4": { "state": "once", "day": "2026-12-14", "answeredAt": "2026-12-14T18:42:10+03:00" }
  },
  "sections": {
    "rel-1-2.q1": { "score": 6, "max": 8, "finishedAt": "2026-12-16T13:29:27+03:00" }
  }
}
```
- `state`: `wrong`, `once` or `mastered`. No state = new: leave it out.
- `day`: for `once`, the student's day of that right answer (the app needs it to know if the next right answer is on another day).
- `answeredAt` / `finishedAt`: the last one that counted. The app keeps whichever is newer, its own or yours.
- Mistakes are not sent separately: the app puts every `wrong` question in «صحّح الأخطاء» and takes out the others.

**The state rules**, so the backend and the phone reach the same result from the same answers, taken in `answeredAt` order:
- wrong answer → `wrong`
- right answer, no state or `wrong` → `once` (with that day)
- right answer on `once`: same day → still `once`; another day → `mastered`
- right answer on `mastered` → `mastered`
- an answer older than the state's `answeredAt` does not change it

---

## 7. The default scenario, day by day

Student: Lina, 9th grade, Android phone.

**Day 1, home Wi-Fi.** Lina logs in and opens «التربية الدينية».
1. Request 5 at login: nothing yet. Request 1 in the background.
2. She has not downloaded anything: request 2 brings the subject into memory and the lessons open at once.
   At the top, the card «ادرس دون إنترنت … الحجم: 108 كيلوبايت» with «تحميل».
3. Her exams are next week and she will study at her grandparents' without internet, so she taps «تحميل»:
   request 1 again (latest version), then request 2. A progress bar goes to 100%.
4. The subject is saved in one step. «المادة محمّلة على جهازك، وتعمل دون إنترنت».
5. She practises «السؤال الأول – أولاً» of «نعمة القرآن الكريم»: 7 `mcq`, two wrong. After each answer a record goes out
   with request 4; at «إنهاء التدريب» one `sections` record. The two wrong questions are now in «صحّح الأخطاء».

**Day 2, no internet.** Everything comes from the phone. She reopens the same section: the two questions she got wrong
carry «ركّز عليه», she answers them right, they leave «صحّح الأخطاء». The other five she got right yesterday and right again
today → `mastered`. 7 answers + 1 section wait on the phone. Request 4 fails silently.

**Day 2, evening, Wi-Fi back.** The app notices, sends the 8 records in one request 4 and empties the list.
Next visit, those five questions carry «أتقنته» and the card says «متقن 5 من 7».

**Day 5, we fix a typo** in one question of «خيرة الخلق عباد الرحمن». Manifest: `version: 2`, only `rel-2-1` has a new hash.
At launch: request 1 → version 2 ≠ 1 → one hash changed → request 3 for `rel-2-1` (22 KB). She sees nothing.
The edited question kept its id, so its state and her mistakes on it stay.

**Day 9, we add a lesson.** Manifest: `version: 3`, a new entry → request 3 for it only.
**Day 12, we delete a question** she had in «صحّح الأخطاء». Its lesson's hash changes → request 3 → the question and its mistake disappear.
**Day 20, we change the marks of an exam part.** `metaHash` changes → request 2, the whole subject again.

**Day 30, new phone.** She logs in. Request 5 brings her states and section scores: the «متقن» notes, the cards and
«صحّح الأخطاء» are back as they were. She downloads the subject again.

**Other situations the app already handles:**

| Situation | What the app does |
|---|---|
| The connection drops during «تحميل» | nothing is saved; «لم يكتمل التحميل…» with «إعادة» |
| No internet, never downloaded | the lessons say «أنت غير متصل بالإنترنت»; the «تحميل» button is off |
| Request 2 fails while opening the subject online | «تعذّر تحميل الدروس» with «إعادة» |
| Request 1 fails or takes more than 8 s | the app opens with what is on the phone, tries again when back online |
| Request 3 fails during an update | the old version stays; tried again next launch |
| Request 4 reached the server but the phone did not get the answer | sends the same records again with the same ids |
| The student is logged out | records wait; they go out after the next login |

---

## 8. What is missing, on each side

### Built on the app side, waiting for the backend
Requests 1 – 5 above. **What we need first, in this order:**
1. Requests 1 – 3 (content), on the dev server, serving the JSON in `public/mock-api/content/` as the first upload.
2. Requests 4 – 5 (progress).
When they answer on the dev server, tell us: we switch `VITE_CONTENT_MOCK=false` and remove the JSON files from the app.

### Not built on the app side yet
- Grading `recall` and `recite` on the backend (cases 4 – 5) and the «اعتراض» (case 6): the requests are not defined yet.
  They need the backend's view first: tell us how you want to receive the text and send back the result.
- Content editing in admin-zedni: after the first upload the content is edited there, and the TypeScript files leave the app.

### Files to start from

| Where | What |
|---|---|
| `public/mock-api/content/manifest.json` | request 1 |
| `public/mock-api/content/subjects/religion.json` | request 2: 7 units, 32 lessons, 1600 questions |
| `public/mock-api/content/lessons/*.json` | request 3: 32 files |
| `src/module/content/types.ts` | the same shapes as TypeScript types |
| `scripts/export-content.ts` | how the JSON, ids, hashes and versions are made |

### Questions for the backend
1. Are the paths in §5 and §6 OK, or do you want others?
2. Should content need a logged-in student? Today the app sends the token if there is one; the free lesson is open before subscribing.
3. Can you keep our ids (`rel-2-1.q4.1`) as they are? Every state, score and mistake points to them.
