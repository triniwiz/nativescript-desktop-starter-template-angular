# NativeScript Desktop Starter

A NativeScript Angular starter that runs on Windows, Linux, iOS and Android. Layout uses
[MasonKit](https://github.com/triniwiz/nativescript-mason) (Flexbox, CSS Grid
and HTML-style elements), and styling uses Tailwind CSS v4.

## Prerequisites

> NativeScript for Windows and Linux is in alpha. Expect rough edges.

To run on Windows you need the following. `npx ns doctor windows` checks them.

| Requirement | Notes |
| --- | --- |
| Windows 10 1809 (build 17763) or later | The app targets `net10.0-windows10.0.26100.0`, with a minimum of `10.0.17763.0`. |
| [Node.js](https://nodejs.org) LTS | Provides `npm` and `npx`. |
| [.NET 10 SDK](https://dotnet.microsoft.com/download) | The build runs `dotnet build`. Check it with `dotnet --version`. |
| Developer Mode | Settings → Privacy & security → For developers. Windows needs it to install and launch the unsigned debug build. |

To run on Linux you need the following.

| Requirement | Notes |
| --- | --- |
| x64 or arm64 Linux with glibc 2.28 or later | The runtime ships x64 and arm64 binaries. GTK 4 sets the practical minimum: Ubuntu 22.04, Debian 12, Fedora 34, RHEL 9 and later. |
| GTK 4 | The app's UI is GTK 4 (GTK 3 isn't supported): `libgtk-4-1` on Debian and Ubuntu, `gtk4` on Fedora, RHEL and Arch. |
| [Node.js](https://nodejs.org) LTS | Provides `npm` and `npx`. |

For iOS and Android, follow the [NativeScript environment setup](https://docs.nativescript.org/setup/).

You don't need to install the NativeScript CLI globally. It's a dev dependency, and the npm scripts run it.

## Getting started

```bash
git clone https://github.com/triniwiz/nativescript-desktop-starter-template-angular my-app
cd my-app
npm install
npm run windows   # or: npm run linux / npm run ios / npm run android
```

`npm run windows` (or `npm run linux`) builds the app, installs and launches it, then syncs your
changes into it as you save. `npm run clean` removes the build output.

Use npm. `package.json` relies on npm `overrides`.

On macOS and Windows, run `npm install --force`. `@nativescript/linux` only
declares support for Linux, so a plain `npm install` stops with `EBADPLATFORM`.

## Project layout

| Path | What it's for |
| --- | --- |
| `src/main.ts` | App entry. Turns on `View.preflight`, calls `installMasonKit()` and bootstraps Angular (zoneless). |
| `src/polyfills.ts` | NativeScript and Angular polyfills, loaded before `main.ts`. |
| `src/app/app.routes.ts` | Routes. Add new screens here, and to `passthrough` in `src/main.ts`. |
| `src/app.css` | Tailwind, plus the `dark:`, `ios:`, `android:`, `windows:`, `linux:`, `phone:` and `tablet:` variants. |
| `src/app/home.component.ts` | The home screen. |
| `src/app/playground.component.ts` | Flexbox and Grid examples. |
| `vite.config.mts` | Vite config. Uses `angularConfig` from `@nativescript/vite-angular` and adds the MasonKit settings. |
| `postcss-masonkit.mjs` | Keeps the Tailwind layout utilities (`flex`, `grid`, `gap-*`, `max-w-*`, `absolute`, ...) that NativeScript's Tailwind plugin would otherwise remove. |

## Tips

- **Elements:** you can write `<div>`, `<section>`, `<h1>`, `<p>`, `<span>`,
  `<button>` and so on. Add `NO_ERRORS_SCHEMA` to each component's `schemas`.
  In Angular templates `<Button>`, `<img>` and `<Span>` resolve to MasonKit's
  versions; pass `{ web: false }` or `{ mason: false }` to `installMasonKit()`
  to keep core's.
- **Component hosts:** your components' own elements are real layout boxes,
  so `<app-card class="flex gap-4">` works like on the web. Routed screens are
  page roots and must stay transparent: list their selectors in
  `componentHosts.passthrough` in `src/main.ts`, or they may render blank.
- **Change detection** is zoneless. Keep component state in `signal()`s.
- **Responsive layouts:** there are no `sm:` or `md:` breakpoints. Use layouts
  that fit the space they're given instead. They also reflow when the window
  is resized:

  ```html
  <div class="grid grid-cols-[repeat(auto-fill,minmax(240,1fr))] gap-4">…</div>
  <div class="flex flex-row flex-wrap gap-4"><div class="flex-1 basis-40">…</div></div>
  <main class="mx-auto w-full max-w-5xl px-5">…</main>
  ```

- **Units:** unitless values are dp, and `px` means physical pixels, so write
  arbitrary values without a unit, for example `auto-rows-[96]`.
- **Avoid** `tracking-*`, `leading-*` and `bg-linear-*`. For gradients, write
  a `@utility` instead, like `bg-hero` in `src/app.css`.
- **Keep** `@import 'tailwindcss/theme'` and `@import 'tailwindcss/utilities'`
  in `src/app.css`, not `@import 'tailwindcss'`. Tailwind's preflight would
  hide every view.

## Troubleshooting

- **Something's missing from your setup:** `npx ns doctor windows` lists what it can't find and how to fix it.
- **The app builds but won't launch** ("deployment failed"): turn on Developer Mode.
- **A stale or broken build:** run `npm run clean`, then `npm run windows` (or `npm run linux`) again.

## Temporary workarounds

These can be removed once the fixes are released:

- `@nativescript/core` and `@nativescript/vite` are installed through pkg.pr.new from
  [NativeScript/NativeScript#11730](https://github.com/NativeScript/NativeScript/pull/11730),
  which is the `feat/xbox` branch. It builds on `feat/linux` and `feat/windows`;
  `feat/windows` includes percentage sizes inside MasonKit layouts.
- `@nativescript/windows` is pinned to an exact beta, because a caret range
  would pick up newer betas before they're tested with this template.
- `@nativescript/linux` is pinned to an exact alpha.
- `@nativescript/vite-angular` is pinned to an exact `next` release.
- `@nativescript/angular` is pinned to a `next` release, because
  `@nativescript/vite-angular` needs 22.0.3 or later, which isn't out as a
  stable release yet. It's also listed in `overrides`:
  MasonKit's `>=19.0.0` peer range doesn't match a prerelease, so npm would
  otherwise stop with `ERESOLVE`.
