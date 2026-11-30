/**
 * Expo config.
 *
 * Default (no env): Expo Go compatible — camera + asset plugins only.
 * Native A/B: set POSETRACKER_NATIVE=1 (see NATIVE_BUILD.md / enable script)
 * to register vision-camera + fast-tflite config plugins.
 */
const appJson = require('./app.json');

const native = process.env.POSETRACKER_NATIVE === '1';

// A second build next to the installed one (e.g. to try the PoseTrackerNet native backend
// without replacing the app on the phone): PT_TESTAPP_ID_SUFFIX=.ptnnative gives the application
// id com.posetracker.sdktestapp.ptnnative ("native" alone is a Java keyword). Unset = the ids of app.json, nothing changes.
const idSuffix = (process.env.PT_TESTAPP_ID_SUFFIX || '').trim();

const plugins = [...(appJson.expo.plugins ?? [])];

if (native) {
  plugins.push([
    'react-native-vision-camera',
    {
      cameraPermissionText:
        "La caméra alimente l'estimation de pose on-device (test SDK natif).",
      enableMicrophonePermission: false,
    },
  ]);
  plugins.push([
    'react-native-fast-tflite',
    {
      enableCoreMLDelegate: true,
      enableAndroidGpuLibraries: true,
    },
  ]);
}

module.exports = {
  expo: {
    ...appJson.expo,
    ...(idSuffix
      ? {
          name: `${appJson.expo.name}${idSuffix}`,
          ios: { ...appJson.expo.ios, bundleIdentifier: `${appJson.expo.ios.bundleIdentifier}${idSuffix}` },
          android: { ...appJson.expo.android, package: `${appJson.expo.android.package}${idSuffix}` },
        }
      : {}),
    plugins,
    extra: {
      ...(appJson.expo.extra ?? {}),
      posetrackerNative: native,
    },
  },
};
