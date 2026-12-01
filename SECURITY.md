# Security policy

## Supported versions

Fixes go into the latest minor release on npm. While the package is `0.x`, older minor versions
don't get backports.

## Reporting a vulnerability

Please **don't open a public issue** for security problems. Email them to
[melih.pesmen@myexamy.com](mailto:melih.pesmen@myexamy.com) instead.

Include the affected version, the surface and transport involved, what an attacker could do and,
if you can, a minimal way to reproduce it. Leave real API keys and tokens out of the report.
You'll get a reply by email. Once a patched version is on npm, the fix is noted in the
[changelog](./CHANGELOG.md), with credit to you if you'd like.

## API keys

An AI provider key must never ship in an app bundle. Anything in the bundle can be extracted,
including `EXPO_PUBLIC_*` environment variables, even when the key is read inside an
`apiKey: () => …` function. Use a provider key in the app only for local prototypes.

In production, keep the key on a server route that authenticates your users and point the
transport at that route. The README shows how in
[Keep your API key off the device](./README.md#keep-your-api-key-off-the-device).

A key that leaks because it was bundled into an app is a configuration problem, not a
vulnerability in this package. If the library itself exposes a key or token that was kept on the
server (for example by logging request headers or sending them to the wrong host), please report
it as described above.
