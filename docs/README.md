# docs/

The documentation lives on the website:
**[melihmuratpesmen.github.io/expo-ai-assistant](https://melihmuratpesmen.github.io/expo-ai-assistant/)**
(source in [`website/`](../website), built with Astro Starlight and deployed by
[`.github/workflows/docs.yml`](../.github/workflows/docs.yml)).

This folder keeps the files that belong to the repository itself. It is not part of the npm
package (`files` in `package.json` lists only `src`, `lib`, `README.md`, `CHANGELOG.md` and
`LICENSE`).

| File                           | Contents                                                                                |
| ------------------------------ | --------------------------------------------------------------------------------------- |
| [`SURFACES.md`](./SURFACES.md) | The entry points, what each surface exports, and which one pulls `@gorhom/bottom-sheet` |
| [`DEFERRED.md`](./DEFERRED.md) | What is not built yet                                                                   |
| [`LAUNCH.md`](./LAUNCH.md)     | Announcement copy (EN / TR) for Reddit, X, LinkedIn, dev.to, Discord, and a checklist   |
| [`brand/`](./brand)            | Logo (`logo.svg`, `logo-mono.svg`) and the social preview image (`social-preview.png`)  |
| [`media/`](./media)            | README hero image and demo recordings (GIF + MP4)                                       |

## Brand

| Token          | Value     | Use                                                                        |
| -------------- | --------- | -------------------------------------------------------------------------- |
| Primary        | `#0166FE` | Light theme `primary.DEFAULT` and user bubble, logo gradient start, badges |
| Primary 600    | `#0052CC` | Light theme `primary.600` (pressed / emphasis)                             |
| Primary (dark) | `#3B82F6` | Dark theme `primary.DEFAULT` and user bubble, light theme `info`           |
| Light blue     | `#60A5FA` | Logo gradient end, dark theme `info`                                       |
| Ink            | `#0B1220` | Dark theme background, dark backgrounds on the site                        |
| Text           | `#111827` | Light theme text                                                           |
| White          | `#FFFFFF` | Light theme background, the logo mark                                      |

The theme values come from [`src/theme/defaultTheme.ts`](../src/theme/defaultTheme.ts); change
them there first and keep this table in sync.

Type: Inter (UI, headings) and JetBrains Mono (code), loaded on the site as
`@fontsource-variable/inter` and `@fontsource-variable/jetbrains-mono`. The library itself uses
the platform fonts unless an app sets `theme.fontFamily`.

The logo mark is a chat bubble with a tail and two sparkles cut out of it, white on a rounded
square (64×64 view box, corner radius 16) with a diagonal `#0166FE` → `#60A5FA` gradient.
`logo-mono.svg` is the same mark in `currentColor`, without the background. The docs site uses
copies: `website/src/assets/logo.svg` and `website/public/favicon.svg`.

`brand/social-preview.png` (1280×640) is the repository's social preview and the same image as
`website/public/og.png`. Upload it under **Settings → General → Social preview**; GitHub has no
API for it.

## Updating the media

Everything in `media/` and the site's screenshots are captures of the example app, not mockups.
Replies in them come from the offline mock transport.

### Stills

Site screenshots (`website/src/assets/screens/*.png`, light and dark), the phone-frame posters,
`media/hero.png` (1600×875) and `brand/social-preview.png` (1280×640, also
`website/public/og.png`) are all made from the web export of the example:

1. Export without a base path and with no API key:
   `cd example && EXPO_PUBLIC_OPENAI_API_KEY= npx expo export --platform web --output-dir /tmp/eai-web`,
   then serve it, e.g. `python3 -m http.server 8790 --bind 127.0.0.1` in that folder.
2. Capture with Playwright driving the installed Chrome (`playwright-core`,
   `chromium.launch({ channel: 'chrome' })`): viewport 390×844, `deviceScaleFactor: 3`,
   `locale: 'en-US'`, URLs like `?embed=1&surface=sheet&theme=dark`. Click a suggestion, then wait
   until "Stop generating" is gone and the text stops changing before taking the shot. Posters are
   the empty full-page screen at the iframe size (336×672 at 3x).
3. Compose `hero.png` and `social-preview.png` as small HTML pages (Inter from
   `website/node_modules/@fontsource-variable/inter`, the logo, the captures inside CSS phone
   frames) and screenshot them with headless Chrome at the exact size. Keep text at least 40 px
   from the edges of the social image.
4. Optimise with `sharp` from `website/node_modules`: app captures as 256-colour palette PNGs
   (`quality: 95, effort: 10`), the composites losslessly. Copy `social-preview.png` to
   `website/public/og.png`.

Check every image before committing: no half-streamed text, no browser UI, no dev overlays.

### Recordings

`media/demo-{full-page,floating,sheet,modal}.{gif,mp4}` are recorded from the example in Expo Go
on an iOS simulator kept for this (iPhone, light theme, language en-US, Expo Go's tools button
off, mock transport):

1. Clean status bar:
   `xcrun simctl status_bar <udid> override --time 9:41 --batteryState charged --batteryLevel 100 --cellularBars 4 --wifiBars 3`
   (and `xcrun simctl status_bar <udid> clear` afterwards).
2. Record: `xcrun simctl io <udid> recordVideo --codec h264 --force raw.mov` in the background,
   stopped with SIGINT. While it runs, keep the screen changing by toggling the battery level
   between 99 and 100 in a loop (`xcrun simctl status_bar <udid> override --batteryLevel 99`, then
   `100`); otherwise `recordVideo` stops receiving frames about 5 s after the last touch. The change
   is invisible at 440 px.
3. Constant frame rate: `ffmpeg -i raw.mov -an -vf fps=30 -c:v libx264 -crf 10 -bf 0 -pix_fmt yuv420p cfr.mp4`.
4. Trim idle stretches to about 0.5 s (and the end to 1.5 s) with a `select='between(n,a,b)+…'`
   filter, `setpts=N/(30*TB)`. Find the idle frames by frame differencing; `mpdecimate` in
   ffmpeg 8.1 dropped frames that did change.
5. MP4: `-vf "scale=720:-2:flags=lanczos,fps=30,format=yuv420p" -c:v libx264 -preset slow -crf 26 -profile:v high -pix_fmt yuv420p -movflags +faststart -an`.
6. GIF: `-vf "fps=15,scale=440:-2:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle" -loop 0`,
   under 3 MB each.

Look at a few frames of every GIF before committing.

### Rules

- README images use absolute `https://raw.githubusercontent.com/melihmuratpesmen/expo-ai-assistant/main/...`
  URLs, so they also render on npmjs.com (the npm package doesn't contain `docs/`).
- Keep file names stable when you re-record; the README and `LAUNCH.md` link them by name.
- Delete or rename old media only after an npm release whose README no longer links them: the
  README of every published version keeps pointing at `main`.
