# Frontend reply 2 to the backend plan (Zedni / زدني)

Thanks. The new plan fits the app. This reply lists what is now settled, what is still missing, and two new
questions. We start step 1 now.

---

## 1. Settled

| Point | Your answer |
|---|---|
| Section score | The newest `finishedAt` wins. This is what we asked for. |
| Wrong grade | `403 content.errors.otherGrade`. |
| Free lesson | The first lesson of the first unit. The rest is `locked` and opens the subscribe card. |
| After code activation | The app asks for the manifest again. |
| Device token for the last sync | The app already stores it for `auth/start`, so nothing new is needed on our side except the header. |
| `?since=` on request 5 | Fine for now. Please add it, and `?subject=`, before the second subject is published. Without them, every launch downloads the progress of every subject. |

## 2. What the app does on its side (no change for you, so you know)

- **Logout clears the phone.** This covers every kind of logout: by the student, session expiry, and `sessionReplaced`. The app deletes question states, mistakes, section scores and downloaded content. Only the waiting records stay, each tied to its student. After every login, request 5 fills the phone again.
- **Exams need a subscription.** For `access: "free"`, the app hides exam papers and shows «اشترك». Please accept an `exams` record even when the subscription has just ended: the paper may have been taken offline while it was still running.
- **Grade change from the profile.** The app sends the waiting records, deletes the old grade's content, then loads the new grade's manifest. Progress stays, because ids are unique across the platform.
- **Syncing is silent.** There are no notifications. The profile shows «كل إجاباتك محفوظة», or how many answers are still waiting.

## 3. New questions

### 3.1 `recall` inside an exam (step 4)

`POST /grading/recall/` has only `{ itemId, text }`, and the server records the answer itself. That raises three
questions:

1. **How does the server know the answer is part of an exam?** We propose adding optional `mode` and `examId` to the
   request, so the server records it like an exam answer in request 4.
2. **When does the app send the texts?** Nothing is shown during an exam (case 7). We propose sending all the paper's
   `recall` texts together when the student finishes the paper, then showing the result.
3. **What if the student finishes the paper offline?** We propose this: the other questions are graded at once, and
   the `recall` texts wait on the phone and are sent when the internet is back. The result shows «تُصحَّح أسئلة
   التسميع عند الاتصال» until then, and the `exams` record goes out after grading, with the full score.

Does this work for you, or do you prefer another way?

### 3.2 Testing step 1

To test `full` and `free` on dev, we need two student accounts on the dev server: one without a subscription, and a
dev activation code for religion. Please send them, or tell us how to make them.
