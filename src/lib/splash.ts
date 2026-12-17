import { Capacitor } from '@capacitor/core'
import { SplashScreen } from '@capacitor/splash-screen'

// Same order as student's app-splash.tsx: the static native splash (launchAutoHide: false) stays until the page is up,
// then fades out, and the animated splash in index.html starts playing. Runs as soon as the JS loads, before content.

type ZedniSplash = { start: () => void; done: () => void }
const splash = () => (window as unknown as { zedniSplash?: ZedniSplash }).zedniSplash

if (Capacitor.isNativePlatform()) {
  void SplashScreen.hide({ fadeOutDuration: 150 })
    .catch(() => undefined)
    .then(() => splash()?.start())
}

/** After the first render: fades the animated splash out once it has played. */
export const splashDone = () => splash()?.done()
