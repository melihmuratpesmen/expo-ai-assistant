---
title: Theme tokens
description: Every color and font token with its light and dark default, plus the theme helpers and layout scales.
sidebar:
  order: 11
---

```ts
import { lightTheme, darkTheme, mergeTheme, useAiTheme, type AiThemeOverride } from 'expo-ai-assistant';
```

Guide: [Theming](/expo-ai-assistant/guides/theming/).

## Types

```ts
interface AiTheme {
  colors: AiThemeColors;
  fontFamily: AiThemeFontFamily;
  meta: { isDark: boolean };
}

/** What the provider's `theme` prop accepts: any subset, merged group by group. */
type AiThemeOverride = {
  colors?: DeepPartial<AiThemeColors>;
  fontFamily?: Partial<AiThemeFontFamily>;
  meta?: Partial<AiTheme['meta']>;
};
```

## Colors

| Token | Light | Dark |
| --- | --- | --- |
| `bg.DEFAULT` | `#FFFFFF` | `#0B1220` |
| `text.DEFAULT` | `#111827` | `#F9FAFB` |
| `text.300` | `#D1D5DB` | `#4B5563` |
| `text.400` | `#9CA3AF` | `#6B7280` |
| `text.500` | `#6B7280` | `#9CA3AF` |
| `border.DEFAULT` | `#E5E7EB` | `#374151` |
| `border.subtle` | `rgba(0,0,0,0.08)` | `rgba(255,255,255,0.08)` |
| `surface.raised` | `#FFFFFF` | `#1F2937` |
| `surface.card` | `#FFFFFF` | `rgba(255,255,255,0.04)` |
| `surface.input` | `#F3F4F6` | `#1F2937` |
| `surface.code` | `#F3F4F6` | `#111827` |
| `surface.subtle` | `rgba(0,0,0,0.03)` | `rgba(255,255,255,0.04)` |
| `surface.stripe` | `rgba(0,0,0,0.015)` | `rgba(255,255,255,0.02)` |
| `surface.backdrop` | `rgba(0,0,0,0.45)` | `rgba(0,0,0,0.45)` |
| `bubble.user` | `#0166FE` | `#3B82F6` |
| `bubble.userText` | `#FFFFFF` | `#FFFFFF` |
| `bubble.assistant` | `#F3F4F6` | `#1F2937` |
| `bubble.assistantText` | `#111827` | `#F9FAFB` |
| `primary.DEFAULT` | `#0166FE` | `#3B82F6` |
| `primary.600` | `#0052CC` | `#2563EB` |
| `primary.onPrimary` | `#FFFFFF` | `#FFFFFF` |
| `primary.subtle` | `rgba(1,102,254,0.1)` | `rgba(59,130,246,0.15)` |
| `error.DEFAULT` / `error.subtle` | `#EF4444` / `rgba(239,68,68,0.1)` | `#F87171` / `rgba(248,113,113,0.15)` |
| `success.DEFAULT` / `success.subtle` | `#22C55E` / `rgba(34,197,94,0.1)` | `#4ADE80` / `rgba(74,222,128,0.15)` |
| `warning.DEFAULT` / `warning.subtle` | `#F59E0B` / `rgba(245,158,11,0.1)` | `#FBBF24` / `rgba(251,191,36,0.15)` |
| `info.DEFAULT` / `info.subtle` | `#3B82F6` / `rgba(59,130,246,0.1)` | `#60A5FA` / `rgba(96,165,250,0.15)` |

What each group is used for:

- `surface.raised` — suggestion tiles, history cards, the floating input bubble
- `surface.card` — tool call cards and metric blocks
- `surface.input` — the chat input field
- `surface.code` — code blocks and inline code
- `surface.subtle` — table headers, the reasoning panel
- `surface.stripe` — alternate table rows
- `surface.backdrop` — the dimmed backdrop behind the modal card
- `primary.600` — the floating button while active

### Merge rules

`mergeTheme(base, override)` (used by the provider) spreads each color group of the override over
the base. Unless the override sets them, `bubble.user` follows an overridden `primary.DEFAULT`,
`bubble.userText` follows `primary.onPrimary`, and `bubble.assistantText` follows `text.DEFAULT`.

## Fonts

| Token | Default |
| --- | --- |
| `fontFamily.regular` | `System` |
| `fontFamily.medium` | `System` |
| `fontFamily.semibold` | `System` |
| `fontFamily.mono` | `Menlo` on iOS, `monospace` elsewhere |

## Layout scales

Exported for custom components that should match the library:

```ts
const spacing = { 0.5: 2, 1: 4, 1.5: 6, 2: 8, 2.5: 10, 3: 12, 3.5: 14, 4: 16 };
const radius = { sm: 6, md: 8, lg: 12, xl: 16, '2xl': 20 };
const fontSize = { xxs: 10, xs: 12, sm: 14, base: 16 };
```

`defaultFontFamily` holds the font defaults above. These scales are not part of `AiTheme` and
can't be overridden through the provider.
