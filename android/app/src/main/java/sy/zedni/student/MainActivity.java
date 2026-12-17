package sy.zedni.student;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
import sy.zedni.student.speech.ZedniSpeechPlugin;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Our own speech plugin (voice answers), registered before the bridge starts
        registerPlugin(ZedniSpeechPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
