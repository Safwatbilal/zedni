package sy.zedni.student.speech;

import android.Manifest;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.util.ArrayList;
import java.util.List;

/**
 * Speech-to-text for voice answers, written so that no spoken word is lost.
 *
 * - Android 13+: one segmented session that keeps listening through silences until stop(). Text comes in
 *   segments, so there is no restart and no gap.
 * - Older phones (or a recognizer that ignores segmented mode): when a session ends by itself, a new one starts
 *   at once on the same recognizer (no destroy/create), and the words heard so far are always kept, even when the
 *   session ends with an error.
 * - stop() lets the recognizer deliver its last words before the session closes.
 *
 * Events: "text" { text } = everything heard in this recording; "level" { level: 0..1 } = voice loudness; "state" { state: listening | restarting | stopped,
 * error?: denied | language | network | failed }.
 */
@CapacitorPlugin(name = "ZedniSpeech", permissions = { @Permission(alias = "microphone", strings = { Manifest.permission.RECORD_AUDIO }) })
public class ZedniSpeechPlugin extends Plugin {

    // Error codes added in API 31 (kept as numbers so the code compiles the same on every SDK)
    private static final int ERROR_LANGUAGE_NOT_SUPPORTED = 12;
    private static final int ERROR_LANGUAGE_UNAVAILABLE = 13;
    private static final int ERROR_SERVER_DISCONNECTED = 11;

    /** Long enough for any answer: the session only ends when the student taps «إنهاء» */
    private static final long SEGMENTED_MIN_MS = 30 * 60 * 1000L;
    /** If the recognizer never answers stopListening(), close anyway after this */
    private static final long STOP_GUARD_MS = 2500;

    private final Handler main = new Handler(Looper.getMainLooper());
    private SpeechRecognizer recognizer;

    /** The student wants to keep talking: true from start() until stop() */
    private boolean wanted = false;
    /** A recognizer session is running right now */
    private boolean active = false;

    private List<String> languages = new ArrayList<>();
    private int languageIndex = 0;
    /** The recognizer accepted the language (it returned text), so a later error is not a language problem */
    private boolean languageConfirmed = false;

    /** Finished pieces of this recording, in order */
    private final List<String> segments = new ArrayList<>();
    /** The current piece as heard so far (not final yet) */
    private String partial = "";

    private int networkErrors = 0;
    private int audioErrors = 0;
    private Runnable stopGuard;
    private long lastLevelAt = 0;

    private boolean segmentedSupported() {
        return Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU;
    }

    @PluginMethod
    public void available(PluginCall call) {
        JSObject ret = new JSObject();
        ret.put("available", SpeechRecognizer.isRecognitionAvailable(getContext()));
        ret.put("segmented", segmentedSupported());
        call.resolve(ret);
    }

    @PluginMethod
    public void start(PluginCall call) {
        if (getPermissionState("microphone") != PermissionState.GRANTED) {
            requestPermissionForAlias("microphone", call, "afterPermission");
            return;
        }
        begin(call);
    }

    @PermissionCallback
    private void afterPermission(PluginCall call) {
        if (getPermissionState("microphone") == PermissionState.GRANTED) begin(call);
        else call.reject("Microphone permission denied", "denied");
    }

    private void begin(PluginCall call) {
        List<String> langs = new ArrayList<>();
        JSArray arr = call.getArray("languages");
        if (arr != null) {
            try {
                langs = arr.toList();
            } catch (Exception ignored) {}
        }
        if (langs.isEmpty()) langs.add("ar-SY");
        final List<String> chosen = langs;

        main.post(() -> {
            if (!SpeechRecognizer.isRecognitionAvailable(getContext())) {
                call.reject("Speech recognition is not available", "unavailable");
                return;
            }
            // A new recording: drop whatever the last one left behind
            clearStopGuard();
            destroyRecognizer();
            languages = chosen;
            languageIndex = 0;
            languageConfirmed = false;
            segments.clear();
            partial = "";
            networkErrors = 0;
            audioErrors = 0;
            wanted = true;
            recognizer = SpeechRecognizer.createSpeechRecognizer(getContext());
            recognizer.setRecognitionListener(listener);
            listen();
            call.resolve();
        });
    }

    @PluginMethod
    public void stop(PluginCall call) {
        main.post(() -> {
            wanted = false;
            if (recognizer != null && active) {
                // Let the recognizer hand over the last words; the session end then closes everything
                recognizer.stopListening();
                clearStopGuard();
                stopGuard = () -> finish(null);
                main.postDelayed(stopGuard, STOP_GUARD_MS);
            } else {
                finish(null);
            }
            call.resolve();
        });
    }

    @Override
    protected void handleOnDestroy() {
        main.post(() -> {
            wanted = false;
            clearStopGuard();
            destroyRecognizer();
        });
    }

    // --- sessions ---

    private Intent intent() {
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, languages.get(languageIndex));
        i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
        i.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getContext().getPackageName());
        i.putExtra("android.speech.extra.DICTATION_MODE", true);
        // Ask for a long silence before a session ends (many recognizers ignore it; it costs nothing)
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 10000L);
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 10000L);
        if (segmentedSupported()) {
            // One session for the whole answer, text handed over in segments, ended only by stopListening()
            i.putExtra(RecognizerIntent.EXTRA_SEGMENTED_SESSION, RecognizerIntent.EXTRA_SPEECH_INPUT_MINIMUM_LENGTH_MILLIS);
            i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_MINIMUM_LENGTH_MILLIS, SEGMENTED_MIN_MS);
        }
        return i;
    }

    private void listen() {
        if (recognizer == null) return;
        active = true;
        try {
            recognizer.startListening(intent());
        } catch (Exception e) {
            active = false;
            finish("failed");
        }
    }

    /** Called once per session, however it ended. code = null when it ended without an error */
    private void sessionEnded(Integer code) {
        if (!active) return;
        active = false;
        commit(partial);

        if (code != null && code == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS) {
            finish("denied");
            return;
        }
        if (code != null && (code == ERROR_LANGUAGE_NOT_SUPPORTED || code == ERROR_LANGUAGE_UNAVAILABLE) && !languageConfirmed) {
            if (languageIndex + 1 < languages.size()) {
                languageIndex++;
                restart(0);
            } else {
                finish("language");
            }
            return;
        }
        if (!wanted) {
            finish(null);
            return;
        }
        if (code == null || code == SpeechRecognizer.ERROR_NO_MATCH || code == SpeechRecognizer.ERROR_SPEECH_TIMEOUT) {
            // Silence or a normal end: go on listening at once
            restart(0);
            return;
        }
        if (code == SpeechRecognizer.ERROR_NETWORK || code == SpeechRecognizer.ERROR_NETWORK_TIMEOUT || code == SpeechRecognizer.ERROR_SERVER || code == ERROR_SERVER_DISCONNECTED) {
            if (++networkErrors > 3) finish("network");
            else restart(400);
            return;
        }
        if (code == SpeechRecognizer.ERROR_AUDIO) {
            if (++audioErrors > 3) finish("failed");
            else restart(200);
            return;
        }
        // Busy or client error: the recognizer is stuck, make a new one and go on
        if (++audioErrors > 6) {
            finish("failed");
            return;
        }
        destroyRecognizer();
        recognizer = SpeechRecognizer.createSpeechRecognizer(getContext());
        recognizer.setRecognitionListener(listener);
        restart(150);
    }

    private void restart(long delayMs) {
        emitState("restarting", null);
        // Posted, not called inside the listener callback: some recognizers answer "busy" otherwise
        main.postDelayed(() -> {
            if (recognizer == null) return;
            if (wanted) listen();
            else finish(null);
        }, Math.max(0, delayMs));
    }

    private void finish(String error) {
        clearStopGuard();
        wanted = false;
        active = false;
        commit(partial);
        destroyRecognizer();
        emitText();
        emitState("stopped", error);
    }

    // --- text ---

    private void commit(String text) {
        if (text != null && !text.trim().isEmpty()) {
            segments.add(text.trim());
            languageConfirmed = true;
        }
        partial = "";
    }

    private static String first(Bundle b) {
        if (b == null) return "";
        ArrayList<String> m = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        return m == null || m.isEmpty() || m.get(0) == null ? "" : m.get(0);
    }

    private void emitText() {
        StringBuilder sb = new StringBuilder();
        for (String s : segments) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(s);
        }
        if (!partial.trim().isEmpty()) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(partial.trim());
        }
        JSObject d = new JSObject();
        d.put("text", sb.toString());
        notifyListeners("text", d);
    }

    private void emitState(String state, String error) {
        JSObject d = new JSObject();
        d.put("state", state);
        if (error != null) d.put("error", error);
        notifyListeners("state", d);
    }

    private void clearStopGuard() {
        if (stopGuard != null) main.removeCallbacks(stopGuard);
        stopGuard = null;
    }

    private void destroyRecognizer() {
        if (recognizer == null) return;
        try {
            recognizer.cancel();
            recognizer.destroy();
        } catch (Exception ignored) {}
        recognizer = null;
    }

    private final RecognitionListener listener = new RecognitionListener() {
        @Override
        public void onReadyForSpeech(Bundle params) {
            emitState("listening", null);
        }

        @Override
        public void onPartialResults(Bundle b) {
            String t = first(b);
            if (t.trim().isEmpty()) return;
            partial = t;
            emitText();
        }

        @Override
        public void onSegmentResults(Bundle b) {
            String t = first(b);
            commit(t.trim().isEmpty() ? partial : t);
            emitText();
        }

        @Override
        public void onEndOfSegmentedSession() {
            sessionEnded(null);
        }

        @Override
        public void onResults(Bundle b) {
            String t = first(b);
            commit(t.trim().isEmpty() ? partial : t);
            emitText();
            sessionEnded(null);
        }

        @Override
        public void onError(int error) {
            sessionEnded(error);
        }

        @Override
        public void onBeginningOfSpeech() {}

        @Override
        public void onRmsChanged(float rmsdB) {
            // Voice loudness for the glow around the answer box: about -2 (quiet) to 10 (loud) dB, sent as 0..1
            long now = System.currentTimeMillis();
            if (now - lastLevelAt < 60) return;
            lastLevelAt = now;
            JSObject d = new JSObject();
            d.put("level", Math.max(0f, Math.min(1f, (rmsdB + 2f) / 12f)));
            notifyListeners("level", d);
        }

        @Override
        public void onBufferReceived(byte[] buffer) {}

        @Override
        public void onEndOfSpeech() {}

        @Override
        public void onEvent(int eventType, Bundle params) {}
    };
}
