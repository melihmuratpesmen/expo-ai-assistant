---
'expo-ai-assistant': patch
---

Bottom sheet keyboard fixes:

- Android: the composer stayed behind the keyboard and the sheet did not move when the input was focused (Expo SDK 54+ edge-to-edge, or while a full-page chat is mounted). The sheet now uses gorhom's `adjustPan` keyboard mode and lifts itself above the keyboard. This also applies to the sheet opened from the floating surface.
- Top safe area: with the keyboard open the sheet could rise to the top of the screen and put its header under the status bar (seen on iOS). The sheet now stops below the top safe area (`topInset`) on any platform where the top inset is non-zero: iOS, and edge-to-edge Android standalone apps. Percentage snap points are measured from below the status bar, so the sheet is slightly shorter on those devices.
