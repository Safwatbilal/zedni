# Frontend reply to `backend-content-progress-plan.md` (Zedni / زدني)

We read the plan and agree with it: the build order, the checklist in §1, single-device login, the waiting records
tied to a student, the exam records, and recall grading on the server later.

This file has three parts:
- the decisions we made on the points the plan left open (§1);
- what we need added to the backend (§2);
- the tests we run together on dev at the end of each stage (§3).

---

## 1. Decisions

### 1.1 Logging out clears the phone

Every logout clears what belongs to the student from the phone. That covers the student logging out, the session
expiring, and `401 auth.errors.sessionReplaced`. The app deletes:
- question states («متقن» / «ركّز عليه»), mistakes and section scores;
- the downloaded content of every subject. Otherwise the next student on the same phone would study on the first
  student's subscription.

Only the waiting records stay, each with its student's id (your §4.1). They go out at that student's next login.

After every login the app fills the phone again from request 5. **Request 5 is the source of truth after login.**

### 1.2 Section score = the last attempt

When a section is solved more than once, its score is the score of the attempt with the latest `finishedAt`. It is
not the best score. Records can arrive late or out of order, so "last" means the latest `finishedAt`, not the last
one to arrive.

For your information only (frontend, nothing changes on the backend): when the student opens a section again in
practice, the questions answered wrong come first, then the rest. The app tells the student why.

### 1.3 Free lesson and exams

- The free lesson is as in your §2.4: the first lesson of the first unit. The other lessons are `locked`.
- **A student without a subscription can't take exams.** The app hides exam papers for `access: "free"` and shows
  «اشترك» instead.
- If an exam record arrives from a student whose subscription ended while they were offline, accept it. It was taken
  while the subscription was running on the phone.

### 1.4 Grade change

The student can change grade from the profile. When that happens, the app:
1. sends its waiting records;
2. deletes the downloaded content of the old grade;
3. loads the manifest of the new grade.

Progress stays: lesson, section and question ids are unique across the whole platform.

### 1.5 No minimum app version for now

There are no old app versions in use, so the manifest doesn't need `minAppVersion` yet.

### 1.6 Phone clock after a subscription ends (accepted risk)

A student who is offline after the subscription ends could turn the phone clock back and keep studying. We accept
this. At the next manifest (online), `access` becomes `free` and the subject is locked.

---

## 2. What we need added

### 2.1 Filters on request 5

Request 5 grows with every subject (religion alone has 1,600 questions), and the app calls it after each login and
each app start. Please add:

| Param | Meaning |
|---|---|
| `?subject=religion` | only the states and sections of that subject |
| `?since=<time>` | only what changed after that time |

The answer should also carry `serverTime`. The app sends it back as the next `since`, so the phone clock doesn't
matter. After login the app calls request 5 without `since`, to get everything.

### 2.2 Open questions

1. **Device token header** (§3.2): tell us the final header once it is fixed. We build the "last sync" step after that.
2. **Wrong grade:** what does request 1 or 2 answer when `grade` is not the student's grade, for example right after
   a grade change? We suggest `403` with a `code`, so the app reloads the profile and tries again.
3. **Request 5 without a subscription:** we expect it to still return the student's progress (from the free lesson,
   and from before the subscription ended). Please confirm.

---

## 3. Tests together on dev, per stage

We move to the next stage only when every case of the current one passes.

### Stage 1: Content
- [ ] A subscribed student sees every lesson. «تحميل» downloads the whole subject, and the subject then works offline.
- [ ] One question is edited in the admin: the phone downloads only that lesson.
- [ ] A student without a subscription: only the first lesson of the first unit opens. «تحميل» is hidden, and exams
      show «اشترك».
- [ ] The student subscribes: the next manifest has a new `metaHash`, and everything opens.
- [ ] The subscription ends while the phone is offline: after `expiresAt`, the other lessons are locked.
- [ ] Grade change from the profile: the old content is gone and the new grade's manifest loads.

### Stage 2: Single-device login
- [ ] Login on a second phone shows the «جهاز آخر» dialog with the last sync time.
- [ ] «إلغاء»: nothing changes, and the first phone keeps working.
- [ ] «متابعة»: the first phone, once online, does its last sync, deletes its content, shows «تم تسجيل الدخول من جهاز
      آخر» and goes to login. Logging in again there needs an OTP.
- [ ] The first phone was offline with unsent answers: they reach the server after it comes online.
- [ ] Logout: everything about the student is gone from the phone.

### Stage 3: Progress and exams
- [ ] Offline answers are sent when the internet comes back, and the same answer is never counted twice.
- [ ] A late answer from another phone changes the state correctly (your Monday/Tuesday example gives «متقن»).
- [ ] A section solved twice: its score is the last attempt.
- [ ] Lina has unsent answers and logs out offline, then Omar logs in on the same phone: Omar sees none of Lina's
      progress, and Lina's answers go out only when Lina logs in again.
- [ ] A finished exam paper appears in the exam history, and its answers change the question states.
- [ ] Request 5 with `subject` and `since` returns only what changed.
