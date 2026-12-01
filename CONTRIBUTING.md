# Contributing to expo-ai-assistant

Thanks for helping out! Bug reports, docs fixes, translations and pull requests are all welcome.

## Before you start

- **Questions, ideas, general feedback:** comment on the pinned
  [feedback issue](https://github.com/melihmuratpesmen/expo-ai-assistant/issues/13), or open a new
  issue. A blank issue is fine.
- **Bugs:** open an issue with the bug report form. A short code snippet (provider config,
  transport and the surface you render) helps a lot.
- **Larger changes** (new props, new surfaces or transports, behaviour changes, new
  dependencies): open an issue first so we can agree on the API before you spend time on it.
  Small fixes can go straight to a pull request.
- **Security issues:** don't open a public issue. See [SECURITY.md](./SECURITY.md).

## Setup

You need Node.js 22 or newer (CI uses 22), npm and git. The example app runs on Expo SDK 58 and
needs Node.js 22.13 or newer.

```bash
git clone https://github.com/<your-username>/expo-ai-assistant.git
cd expo-ai-assistant
npm ci # also builds lib/ through the prepare script
```

## Project layout

| Path                | What                                                                                                                                                                 |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/`              | The library: surfaces (`full-page/`, `floating/`, `bottom-sheet/`, `modal/`), `core/` (`AiChatController`), `components/`, `hooks/`, `transport/`, `theme/`, `i18n/` |
| `src/**/__tests__/` | Jest tests                                                                                                                                                           |
| `lib/`              | Build output of `bob build`, don't edit it                                                                                                                           |
| `scripts/`          | `verify-gorhom-isolation.js`: keeps `@gorhom/bottom-sheet` out of every entry point except `expo-ai-assistant/bottom-sheet`                                          |
| `example/`          | Expo showcase app (Expo Go, SDK 58)                                                                                                                                  |
| `website/`          | Documentation site (Astro Starlight)                                                                                                                                 |
| `docs/`             | Surface guide, deferred items, brand assets and media                                                                                                                |
| `.changeset/`       | Pending [Changesets](https://github.com/changesets/changesets) for the next release                                                                                  |

## Running the example app

The example app resolves the library from `src/` (the `expo-ai-assistant-source` export
condition in `example/metro.config.js`), so your changes show up when the app reloads. It uses
`createMockTransport()`, so no API key is needed.

```bash
npm --prefix example install
npm run example:go # Expo Go (SDK 58); press i / a for a simulator or scan the QR code
```

`npm run example:ios` and `npm run example:android` open the app on a simulator or emulator
directly.

## Checks

These are the same checks CI runs on every pull request:

```bash
npm run typecheck
npm run lint
npm run format:check # `npm run format` fixes formatting
npm test
npm run verify:gorhom # @gorhom/bottom-sheet stays inside the bottom-sheet entry
npm run build
```

CI also runs `npm pack --dry-run`, typechecks the example against the library source and bundles
it for iOS. For pull requests from forks, the checks of a first-time contributor start after a
maintainer approves the run.

## Changesets

Releases are versioned with [Changesets](https://github.com/changesets/changesets). If your pull
request changes the published package (anything under `src/`, peer dependency ranges, exports),
add a changeset:

```bash
npx changeset
```

Pick `patch`, `minor` or `major`, write a short summary for users of the library and commit the
generated `.changeset/*.md` file with your change. Changes to the example app, the docs site or
CI don't need one.

Don't edit `CHANGELOG.md` or bump the version by hand: `npx changeset version` does both when the
maintainer cuts a release, and npm publishing is done by the maintainer.

## Pull requests

- Branch off `main` and open the pull request against `main`. Keep one topic per pull request.
- Add or update tests for behaviour changes.
- Update the docs when you change public props or behaviour (see below).
- For UI changes, attach a screenshot or a short recording and say which surfaces and platforms
  you tried (iOS / Android / web).
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/), with the
  surface or area as the scope when it helps: `feat(floating): …`, `fix(bottom-sheet): …`,
  `docs(readme): …`, `chore(example): …`.

## Where the docs live

| Path                        | What                                                            |
| --------------------------- | --------------------------------------------------------------- |
| `README.md`                 | Install, quick start, surfaces, transports, theming and strings |
| `website/src/content/docs/` | Documentation site: guides, recipes and API reference           |
| `docs/SURFACES.md`          | How the surfaces fit together                                   |
| `docs/DEFERRED.md`          | Features that are not in the library yet                        |
| `example/README.md`         | Running and publishing the example app                          |

## License

By contributing you agree that your contributions are licensed under the project's
[MIT License](./LICENSE).

## Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](./CODE_OF_CONDUCT.md).
