// Static web export for GitHub Pages is served from a sub-path:
//   EXPO_BASE_URL=/expo-ai-assistant/demo npm run export:web
// Everything else (owner, runtimeVersion, updates, …) comes from app.json unchanged, so the
// EAS Update / Expo Go QR keeps working.
module.exports = ({ config }) => ({
  ...config,
  experiments: {
    ...config.experiments,
    ...(process.env.EXPO_BASE_URL ? { baseUrl: process.env.EXPO_BASE_URL } : {}),
  },
});
