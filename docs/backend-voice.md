# Voice answers: moving speech-to-text to the backend (for discussion)

This is a proposal to discuss, not a final plan. It changes one point in `backend-content.md` §4 («always text,
never audio»). Please read it and tell us what you think, especially the questions in §5.

---

## 1. The problem today

In `recall` and `recite` the student can say the answer with the mic. Today the **phone's own speech recognizer**
(Google's, built into Android) turns the voice into text, and the app sends only that text.

Students and our tests see two problems:

1. **Words go missing.** The Android recognizer stops by itself after any short silence, for example when the
   student takes a breath between two āyāt. The app starts it again, but the restart takes up to about a second,
   and **anything said during that gap is lost**. A student who recited correctly gets «missing word» mistakes
   they did not make. In `recite`, where grading is strict, that is a wrong mark.
2. **It is slow and weak in فصحى.** The text arrives late and in pieces, and the recognizer is tuned for everyday
   speech. It often gets Qur'anic words and MSA wrong, which also shows up as false mistakes.

We can make the gaps shorter on the phone, but we cannot remove them: the recognizer is built to stop on silence.

## 2. What we propose

- From the first tap on the mic until «إنهاء», the phone records **one continuous audio file**. There are no
  sessions and no gaps, so nothing the student says is lost.
- After «إنهاء», the app sends the **audio** to the backend, with the same information it sends today
  (question, passage).
- The **backend turns the audio into text**, grades it as it does today, and returns the result plus the text it
  heard, so the student sees what they said.
- Typed answers do not change: the app still sends text.

## 3. Why the backend and not the phone

| Option | Problem |
|---|---|
| The phone calls a speech-to-text service directly | The service key would sit inside the app. Anyone can pull it from the APK and use up our quota. Changing the service needs a new app release. |
| Speech-to-text on the phone itself (offline model) | A good Arabic model is 0.5–1.5 GB. On students' phones it takes tens of seconds for one minute of audio, and the small models are worse than what we have now. |
| **The backend** | The key stays on the server, the backend can limit how much each student uses, and it can change the service without an app update. It already grades `recall` and `recite`, so one request does everything. |

These answers already need internet (case 4 and case 5), so nothing changes for offline use.

## 4. The cases

### Case A: the student answers by voice
- The student taps the mic, speaks, then taps «إنهاء». While waiting, the app shows a skeleton of the result.
- The app sends the audio, about **100–200 KB per minute** (compressed). Most answers are under 2 minutes.
  `recite` passages are the longest: up to about 3 minutes.
- The backend returns the usual grading result **plus the text it heard**.
- Language: Arabic for most subjects, **English** and **French** for those subjects. The app sends which one.
  Arabic covers both Qur'an/ḥadīth and MSA.
- Expected wait after «إنهاء»: a few seconds at most. A longer wait feels like the app froze.

### Case B: speech-to-text fails or the service is unavailable
- The student should not lose the answer. We propose: the backend returns a clear error, and the app offers
  «أعد التسجيل» or «اكتب الإجابة». If possible, the app also keeps the old phone text as a fallback (see §5, q4).

### Case C: too much use
- A free tier has daily limits. The backend decides a fair limit per student per day. Past it, the app shows a
  message and lets the student type instead.

### Case D: «اعتراض» on a voice answer
- When a student disagrees with a grade (case 6), it helps if the reviewer can **listen to the audio**, not only
  read the text. Was it the student's mistake or the speech-to-text's? This is optional; see §5, q3.

### Case E: `recall`/`recite` inside an exam
- Same as `backend-reply-2.md` §3.1, but the waiting answers are audio files instead of text. If the paper is
  finished offline, the audio waits on the phone and goes out when the internet is back.

## 5. Questions for you

1. **Which speech-to-text?** Our suggestion, free to start: **Whisper large-v3 through Groq's free tier**
   (very good with Arabic and Qur'an, a second or two per answer). Later, if usage grows past the free limits,
   Whisper can run on our own server (open model, there are also versions trained on Qur'an recitation).
   You know the server side better, so tell us if you prefer something else.
2. **One request or two?** (a) audio → text, then the app sends the text to the existing grading request, or
   (b) one request: audio in, grade + heard text out. (b) is simpler for the app and faster for the student.
3. **Keep the audio?** For «اعتراض» (case D), and to check how good the speech-to-text is. If yes, for how long?
   Students should be told in the privacy policy.
4. **Fallback:** should the app also send the phone's live text with the audio, so you can use it if
   speech-to-text fails?
5. **Format and size:** we plan `audio/webm` (opus) or `audio/mp4` (aac), whichever Android records best, under
   5 MB. Do you need something else?
6. **Daily limit per student** (case C): what number, and what error should the app expect?

Once we agree, we write the exact request shape in the usual docs and build the app side (continuous recording,
skeleton, fallback).
