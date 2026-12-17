import type { CapacitorConfig } from '@capacitor/cli'

// اسم المنتج: زدني
const config: CapacitorConfig = {
  appId: 'sy.zedni.student',
  appName: 'Zedni',
  webDir: 'dist',
  // WebView colour before the page paints = the splash cream, so there is no white flash
  backgroundColor: '#F4F0E6',
  plugins: {
    // Same as student: the app's calls go out natively, so no CORS preflight from the WebView
    CapacitorHttp: {
      enabled: true,
    },
    SplashScreen: {
      // Same as student: the static logo (res/drawable*/splash.png) stays until the page is up;
      // src/lib/splash.ts hides it, then the animated splash in index.html plays.
      launchAutoHide: false,
      backgroundColor: '#F4F0E6',
      showSpinner: false,
    },
  },
}

export default config
