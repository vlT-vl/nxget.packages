<p align="center">
  <img src="nxget-packages.svg" alt="nxget.packages" width="420" />
</p>

<p align="center">
  Static, public registry of app manifests for the nxget catalog<br/>
  <sub>Plain files · No backend · No auth required</sub>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.1--R141226-blue?style=flat-square" alt="version"/>
  <img src="https://img.shields.io/badge/api-v1-green?style=flat-square" alt="api-v1"/>
  <img src="https://img.shields.io/badge/format-YAML%20%2B%20JSON-orange?style=flat-square" alt="format"/>
  <img src="https://img.shields.io/badge/license-proprietary-critical?style=flat-square" alt="license"/>
</p>

---

## Overview

**nxget.packages** is the single source of truth for the nxget app catalog: one hand-written YAML manifest per app. The automated changes are the weekly refresh of the `version` and `url` lines of apps with fixed download links, and the 3-hourly regeneration of `v1/releases.json` (see [GitHub Actions automation](#github-actions-automation)).

This repo does not resolve download links into the manifests; the weekly workflow only reads the Releases of apps with a `repo` to check that every `match` rule still finds its file. It only publishes the catalog itself: for each app its id, name, publisher, category, description, bilingual `about`, official site, optional source repo, a 512×512 icon, an optional license link, an optional voucher flag and, per asset, either a matching rule or — for apps with no GitHub repo to resolve against — a fixed download URL. For apps with a public GitHub `repo`, the registry also publishes the resolved latest stable release in `v1/releases.json`, so a consumer can read one file instead of calling the GitHub API. Assets with a fixed `url` need no resolving at all: the consumer uses the link as published.

```
Consumer ──► https://raw.githubusercontent.com/<owner>/nxget.packages/api
               │
               ├── v1/index.json                → discovery entry point: id/name/publisher/category/added_at
               │     per app, plus a raw link to that app's full manifest
               │           │
               │           ├── manifests/<id>/<id>.yaml   → full manifest (description, about, url, repo,
               │           │                                  license, access, assets match rules or urls)
               │           └── manifests/<id>/<id>.png    → the app's 512×512 icon (the manifest's logo)
               │
               └── v1/releases.json             → latest stable release, resolved downloads and history
                     per app with a public GitHub repo (no entry for the others)
```

---

## Available Endpoints

| Endpoint | Description |
|---|---|
| `/v1/index.json` | Discovery document: every app's id/name/publisher/category, the date it was added (`added_at`) plus a raw link to its manifest |
| `/v1/releases.json` | Latest stable release, resolved download links and recent history, for every app with a public GitHub `repo` |
| `/manifests/<id>/<id>.yaml` | Full manifest for a single app |
| `/manifests/<id>/<id>.png` | The app's icon, 512×512 PNG with transparent background |
| `/manifests/<id>/screenshots/<n>.webp` | The app's screenshots, when it has any |

---

## Manifest schema

A manifest is one YAML file, `manifests/<id>/<id>.yaml`, written by hand. The three examples below show every field in use: a public app resolved from GitHub Releases, a voucher-gated app, and an app with fixed download links.

**Public app resolved from GitHub Releases** — every optional field except `access`:

```yaml
id: example-app
name: Example App
publisher: Example Publisher
category: Development
description: A one-sentence summary of what the app does.
about:
  it: >-
    Testo italiano, scritto da zero, non tradotto letteralmente.
  en: >-
    English text, written from scratch, not a literal translation.
url: https://example.com/
repo: https://github.com/example/example-app
logo: https://raw.githubusercontent.com/<owner>/nxget.packages/api/manifests/example-app/example-app.png
screenshots:
  - https://raw.githubusercontent.com/<owner>/nxget.packages/api/manifests/example-app/screenshots/1.webp
  - https://raw.githubusercontent.com/<owner>/nxget.packages/api/manifests/example-app/screenshots/2.webp
license:
  name: MIT License
  url: https://raw.githubusercontent.com/example/example-app/HEAD/LICENSE
releasePrefix: desktop-
assets:
  - platform: windows
    arch: x64
    format: MSI
    match: 'Win64\.msi$'
  - platform: macos
    arch: universal
    format: DMG
    match: 'universal\.dmg$'
  - platform: linux
    arch: x64
    format: APPIMAGE
    match: 'x86_64\.AppImage$'
  - platform: linux
    arch: arm64
    format: TARGZ
    match: 'linux-arm64\.tar\.gz$'
```

**Voucher-gated app** — `access: voucher`, no app-level `url`, no asset `url`, and the license always present:

```yaml
id: example-first-party
name: Example First-Party
publisher: vlT
category: vlT Software
description: A one-sentence summary of what the app does.
about:
  it: >-
    Testo italiano, scritto da zero.
  en: >-
    English text, written from scratch.
repo: https://github.com/example/example-releases
logo: https://raw.githubusercontent.com/<owner>/nxget.packages/api/manifests/example-first-party/example-first-party.png
license:
  name: Proprietary Source-Available License
  url: https://raw.githubusercontent.com/example/example-releases/HEAD/LICENSE
releasePrefix: ui-
access: voucher
assets:
  - platform: windows
    arch: x64
    format: ZIP
    match: '^build-windows-amd64\.zip$'
  - platform: macos
    arch: arm64
    format: ZIP
    match: '^build-darwin-arm64\.zip$'
  - platform: linux
    arch: x64
    format: BIN
    match: '^example-[\d.]+-linux-amd64$'
```

**App with fixed download links** — no `repo`, every asset carries a `url` instead of `match`, the manifest states the current `version` itself, and one asset (a Flatpak reference whose version differs) overrides it:

```yaml
id: example-vendor-app
name: Example Vendor App
publisher: Example Vendor
category: Multimedia
description: A one-sentence summary of what the app does.
about:
  it: >-
    Testo italiano, scritto da zero.
  en: >-
    English text, written from scratch.
url: https://vendor.example.com/download/
logo: https://raw.githubusercontent.com/<owner>/nxget.packages/api/manifests/example-vendor-app/example-vendor-app.png
version: '2.4.1'
assets:
  - platform: windows
    arch: x64
    format: EXE
    url: https://vendor.example.com/download/setup.exe
  - platform: macos
    arch: arm64
    format: DMG
    url: https://vendor.example.com/download/app-arm64.dmg
  - platform: macos
    arch: x64
    format: DMG
    url: https://vendor.example.com/download/app-intel.dmg
  - platform: linux
    arch: universal
    format: FLATPAK
    url: https://dl.flathub.org/repo/appstream/com.example.App.flatpakref
    version: '2.3.0'
```

### Fields

| Field | Required | Description |
|---|---|---|
| `id` | yes | Lowercase kebab-case identifier, identical to the folder and file name (`manifests/<id>/<id>.yaml`) |
| `name` | yes | Display name |
| `publisher` | yes | The publisher or maintainer, by real name (the account's real name, not its username) |
| `category` | yes | Free text. In use: `Development`, `Multimedia`, `Productivity`, `Security`, `Utility`, `vlT Software` (first-party apps, always) |
| `description` | yes | One sentence, in English |
| `about` | yes | `it` and `en` texts, each written from scratch, never a literal translation |
| `url` | yes* | The official site. *Omitted only for voucher-gated apps |
| `repo` | no | GitHub repository whose Releases provide the latest version, the release history and the `match` rules (resolved in `v1/releases.json`). Omit it for apps not published on GitHub Releases |
| `logo` | yes | Raw URL of `manifests/<id>/<id>.png` |
| `screenshots` | no | Up to 5 raw `https` URLs of `manifests/<id>/screenshots/<n>.webp`, shown in this order |
| `version` | only without `repo` | The current version of the published files, as a quoted string. Present only on apps with no `repo`, since there is no other way for a consumer to know it; an app with a `repo` must never carry it, whatever its assets are |
| `license` | no | `{name, url}`, the license text a consumer can show in a modal. Always present for first-party apps |
| `releasePrefix` | no | Tag prefix identifying this app's releases inside a multi-product repo |
| `tagMatch` | no | Regular expression a release tag must match, when a prefix cannot tell the app's releases apart |
| `formerName` | no | Previous name of a renamed app, replaced with `name` in the version history titles |
| `access` | no | `voucher` for apps whose download is gated by a voucher; absent means public |
| `assets` | yes | List of downloadable files, one per platform/architecture (or per platform/architecture/`osVersion`, see below) |

### Assets

| Field | Values | Description |
|---|---|---|
| `platform` | `windows`, `macos`, `linux` | Target operating system |
| `arch` | `x64`, `arm64`, `universal` | CPU architecture. `universal` means a single file for every CPU of that platform: a universal macOS binary, an installer stub that picks the right build, or a Flatpak reference. Other architectures (32-bit ARM, x86) are not published |
| `format` | `EXE`, `MSI`, `MSIX`, `MSIXBUNDLE`, `PKG`, `DMG`, `ZIP`, `TARGZ`, `DEB`, `APPIMAGE`, `BIN`, `FLATPAK` | File type. `BIN` is a bare executable with no archive around it; `MSIX` is a Windows MSIX package; `FLATPAK` is a Flathub `.flatpakref` reference file |
| `match` | regular expression | Evaluated against the file names of `repo`'s latest release; no download URL is stored |
| `url` | link | A fixed download link the consumer uses as published |
| `version` | quoted string | Optional override of the app's `version` for this one asset, used only when its version differs from the others (e.g. a Flatpak that lags behind, or a platform with its own numbering) |
| `osVersion` | quoted string | Optional, `macos` only: the exact macOS major version (e.g. `'15'`) this specific build is pinned to, for vendors who publish a genuinely different file per macOS major instead of one file that runs on every supported version |

`match` and `url` are mutually exclusive on a single asset. A consumer must check for `url` first and use it verbatim; only fall back to the app's entry in `v1/releases.json` (or to fetching `repo`'s Releases and evaluating `match`) when `url` is absent. Publish one file per platform and architecture, and never an asset that is not a plain download (symbols, checksums, delta updates, portable variants of an already listed installer). An app whose macOS builds are pinned per `osVersion` is the one case where several assets share the same `platform`/`arch`: one per macOS major the vendor actually publishes a distinct file for.

### Details

**Logo (`logo`)**: every manifest ships its own icon as a **512×512 PNG with transparent background and the app's true brand colors**, stored next to the manifest as `manifests/<id>/<id>.png`. Icons are taken from the app's own current release or repository (never a mono-color icon-pack glyph, a favicon or a third-party mirror), so they match what the app looks like today. Vector sources are rasterized at 512×512; macOS icons are exported from the released app bundle.

**Screenshots (`screenshots`)**: whenever a manifest is created or updated, its screenshots are looked for too. Every new manifest ships at least 3 of them (5 at most), stored as `manifests/<id>/screenshots/1.webp`, `2.webp`, …: WebP, still images only (no GIF), at most 1600 px wide (never upscaled), around 200 KB each. They are real screens of the app's interface, preferably of the current version, taken only from material the project publishes itself (official site, repository, documentation, Flathub page); banners, promotional graphics, logos, badges and marketing mockups are not used. For closed-source apps the terms of use are checked first, and the app is skipped when they are unclear. Only absolute `https` URLs are read by consumers, duplicates are dropped, and an absent or empty list means no screenshots are shown. The field is left out only for the few apps where no suitable image exists.

**`releasePrefix`**: for a `repo` that is a monorepo publishing releases for several products with interleaved tags (e.g. `bitwarden/clients`, tagged `desktop-v*`/`browser-v*`/`cli-v*`/`web-v*`), it tells a consumer which tag prefix identifies *this* app's releases, instead of just picking the newest non-prerelease release of the whole repo (which could belong to an unrelated product). Omit it for single-product repos.

**`license`**: `url` must be a raw, CORS-enabled plain-text URL (for GitHub, `https://raw.githubusercontent.com/<owner>/<repo>/HEAD/LICENSE`); `name` is the license title to show while it loads or as a fallback. First-party vlT apps always carry it, including voucher-gated ones, since the license must be readable before a voucher is redeemed.

**`tagMatch`**: a regular expression applied to release tags, for a `repo` that also publishes another product whose tags cannot be excluded with `releasePrefix` (e.g. `thaw-app/Thaw`, where `^\d` keeps only the numeric tags).

**Repackaged files**: when a release holds both a file and its repackaged copy with a numeric suffix (e.g. `-1`), the most recently uploaded one is the download.

**`access: voucher`**: the download is gated by a voucher that the consumer (portal or CLI) validates against its own backend. Such a manifest keeps `repo` exactly like any other app, so the consumer can read the latest version and the release history from it as usual, but carries no app-level `url` and no asset `url`: no download link is stored in it. It publishes the platform/arch/format matrix and each asset's `match` rule (a file-name pattern, not a link), plus `releasePrefix` where the source publishes several products. Turning a `match` rule into an actual download is what the voucher gates, and that logic lives in the consumer. First-party vlT apps always use the category `vlT Software`.

**`version`**: for an app with no `repo` it is the version the fixed links currently serve, taken from the vendor's own feed, the app bundle or the package registries it publishes to — never guessed. When the platforms number their builds differently (Microsoft 365: `2608 (Build …)` on Windows, `16.113.1` on macOS) the app-level `version` is left out and each asset states its own; when only one asset differs (a Flatpak that lags behind the vendor's builds) the app-level `version` covers the rest and that asset overrides it. A Flatpak reference installs whatever version Flathub ships when it is opened, so its `version` is the one Flathub currently lists. An app with a `repo` never carries `version`, even when its assets are fixed `url` links: the consumer reads the latest version and the history from the repo's Releases, and static versions are not mixed in with them.

**Apps with no GitHub repo to resolve against**: some apps aren't distributed via GitHub Releases at all (a closed-source vendor site, a single static download link). Omit `repo` and give each asset a fixed `url`. Because there is no Release to poll, the manifest carries the current `version` itself, every `url` points to that exact version — a "latest" alias is never published when the vendor offers a versioned file — and both are refreshed weekly from the vendor's own feed (see [GitHub Actions automation](#github-actions-automation)); there is no version history for these apps, only the current version. Use this sparingly: it's an escape hatch for apps that don't have a repo publishing Releases, not a shortcut to avoid writing a `match` regex for one that does. When a vendor publishes only versioned file names and no stable "latest" alias, the link has to pin a version and the updater rewrites that link together with `version` on each release.

**Flatpak-only Linux apps**: when an app's only Linux distribution is Flatpak (no downloadable installer), publish the Flathub reference file as the asset: `platform: linux`, `arch: universal`, `format: FLATPAK` and `url: https://dl.flathub.org/repo/appstream/<app-id>.flatpakref`. A `.flatpakref` is a small real file that the system's software center (or `flatpak install`) opens to add the Flathub remote and install the app for the machine's own architecture, so `universal` is accurate. The `about` text should say the Linux file is a Flatpak reference. Snap has no equivalent downloadable file and is not published.

**`osVersion`**: most macOS apps ship one build that runs on every macOS version they support, so this field is absent almost everywhere. It exists for the rare vendor that compiles and certifies a genuinely different file per macOS major and has the app refuse to launch on a mismatched one (OnyX is the current example: a separate build for Sonoma, Sequoia, Tahoe and Golden Gate, with its own version and, on the oldest ones, a wider architecture than the newest). Use it only when verified against the vendor's own distribution, never to pre-emptively split an app that actually ships one cross-version build. When present, publish one asset per macOS major the vendor actually offers a distinct file for (up to the four current ones — Sonoma 14, Sequoia 15, Tahoe 26, Golden Gate 27 — whichever the vendor has), each with its own `url`/`match` and, if the versions differ, its own `version`.

### Writing rules

- Manifests are written by hand and contain no YAML comments. The updater only ever rewrites existing `version:` and `url:` lines, in place, and nothing else.
- A fixed `url` always carries the version it serves (a versioned file name, a versioned path or the vendor's version archive); never a `latest`, `current` or other rolling alias. The only exceptions are links for which the vendor publishes no versioned file at all (a Flatpak reference, Google's Chrome installers for Windows and macOS, Spotify, a click-to-run stub, the rolling Microsoft Teams packages…); each one is declared with its reason under `unversioned` in `scripts/sources.json`, and the updater reports any other link without a version as a problem.
- Every app with a static `version` needs an entry in `scripts/sources.json` naming where its current version is published and how the links are built from it; without one the updater only warns about it.
- Every `match` pattern must resolve to exactly one file of the latest stable release, and every fixed `url` must answer with a file — check both before publishing.
- `description` is an unquoted YAML value: it must not contain a colon followed by a space, or the manifest will not parse.
- Never hard-code a version in a `match` pattern; use a wildcard such as `[\d.]+`.
- An app with no `repo` states its `version`, checked against an authoritative source (the vendor's feed, the app bundle, a package registry) at the time of writing; an app with a `repo` has no `version` field, ever. Quote it, so a value like `3.10` stays a string.
- After adding or editing a manifest, rebuild `v1/index.json` so the catalog lists it.

---

## Architecture

```
nxget.packages/                          (branch: api)
├── readme.md
├── LICENSE
├── .gitignore
├── package.json                # single dependency: js-yaml
│
├── manifests/                  # hand-written source of truth, one folder per app
│   └── <id>/                   # e.g. manifests/keepassxc/ — see v1/index.json for the actual catalog
│       ├── <id>.yaml           # the manifest
│       ├── <id>.png            # 512×512 transparent PNG icon, true brand colors
│       └── screenshots/        # optional, 1.webp … 5.webp
│
├── scripts/
│   ├── build-index.js          # reads manifests/*/*.yaml, writes v1/index.json — no network calls
│   ├── update-manifests.js     # checks every source, refreshes static versions and links, verifies links and match rules
│   ├── build-releases.js       # reads manifests with a public repo, writes v1/releases.json — GitHub Releases API
│   └── sources.json            # per-app map of where the current version is published
│
├── .github/workflows/
│   ├── build.yml               # manual only (workflow_dispatch) → rebuild + commit v1/index.json
│   ├── releases.yml            # every 3 hours, after "Update manifests", on manifests/** pushes, manual → rebuild + commit v1/releases.json
│   └── update.yml              # weekly + manual → run the updater, verify, commit manifests
│
└── v1/
    ├── index.json              # generated: discovery index (build-index.js)
    └── releases.json           # generated: latest stable release per app (build-releases.js)
```

---

## GitHub Actions automation

Three workflows live in this repo.

**`update.yml` — weekly manifest refresh.** Runs every Sunday at 03:00 Italian time (Europe/Rome), summer or winter: GitHub schedules in UTC only, so the workflow has two cron entries (01:00 and 02:00 UTC) and a first job lets through only the one that falls at 03:00 in Rome. It can also be launched manually from the Actions tab. It runs `scripts/update-manifests.js`, which for every app with a static `version`:

1. reads the current version from the source listed in `scripts/sources.json` (Homebrew cask API, the vendor's own feed or download page, Flathub, Google's version history, Microsoft's release feed);
2. updates the manifest only if that version is newer than the one written — it never downgrades;
3. builds the new download link of every asset from the new version (a versioned file name, a versioned path or the vendor's archive, with extra parts such as a build number or a hash read from the same source when the link needs them) and requires each one to answer with a real file before touching anything — if one is not live yet, the whole update is postponed to the next run, so a version label never gets ahead of its binaries; the same rewrite also converts any rolling alias to a versioned link, and it never adds or removes an asset;
4. edits only the existing `version:` and `url:` lines in place, then re-parses the result and refuses to write unless it equals the old manifest plus exactly those changes — comments, key order, quoting and everything else are untouched;
5. writes through a temporary file and a rename, so a manifest is never left half-written or missing.

It then checks that every fixed `url` in the catalog answers with a file and that every `match` rule still resolves to exactly one asset of the latest stable release. The workflow verifies the result (only `manifests/*/*.yaml` may be modified and the index must still build) and commits the changes straight to `api`. If any check reported a problem, the run ends in failure after the valid updates have been pushed, so GitHub notifies the maintainer; nothing is ever deleted or rewritten to hide a problem.

Links the vendor publishes no versioned file for are declared under `unversioned` in `scripts/sources.json` with the reason; for the Chrome installers the update is additionally postponed while the served file is older than the release (checked on its `Last-Modified`). Apps listed as `pinned` are never updated automatically (their links are still checked), which is used when a newer build would silently drop supported macOS versions.

**`build.yml` — manual index rebuild.** Never runs on its own: it has no `push` or `schedule` trigger and starts only when launched manually. It rebuilds and commits `v1/index.json`.

**`releases.yml` — release index refresh.** Runs every 3 hours (cron at minute 17), after every run of "Update manifests", on every push to `manifests/**` in the `api` branch, and on manual launch. It runs `scripts/build-releases.js`, which regenerates `v1/releases.json` (`schema_version` 1.0) from the manifests:

1. for every app with a `repo` pointing to a public GitHub repository, it reads up to 3 pages of 100 releases and picks the latest stable release (neither draft nor prerelease, honoring `releasePrefix` and `tagMatch`), so the stable release is still found when the most recent releases are all prereleases;
2. it applies the asset `match` rules (case-insensitive regular expressions, first matching rule wins) to the files of that release and records them under `downloads`, by platform and architecture (with `osVersion` where the app pins one, `default` otherwise), each with its `url` and `format`;
3. it records `history`: up to 10 recent releases, each with `tag`, `name`, `published_at` and `url`.

The file is only updated in place. An app's entry changes only if its content changes; if nothing changed, the file is neither rewritten nor committed, and `generated_at` changes only when the file does. If GitHub does not answer for a repo, that app keeps its previous entry. The file is never deleted or recreated. The commit is made by `github-actions[bot]` with the message `chore: update releases.json`, pushed with `git pull --rebase origin api` and up to 3 attempts. The workflow runs in its own concurrency group, `update-releases`, separate from `update.yml`. It touches only `v1/releases.json`, never `manifests/` or `v1/index.json`, and writes no `version` into any manifest.

Apps without a `repo` (24) have no entry, and apps whose repository is private never get one, so no private repository data ends up in the public file. At the time of writing, 69 of the 93 apps in the catalog are in the file.

| Property | `update.yml` | `build.yml` |
|---|---|---|
| Trigger | `schedule` (weekly, Sunday 03:00 Europe/Rome) and `workflow_dispatch` | `workflow_dispatch` only |
| Runtime | Node.js 24 | Node.js 24 |
| Branch | commits directly to `api` | commits directly to `api` |
| Commit | `chore: update manifest versions (<ids>)`, only if a manifest changed | `chore: rebuild index.json` (only if a diff is detected) |
| Network calls | the sources in `scripts/sources.json`, the fixed download links and the GitHub Releases API | none |

Run it locally from a copy outside synced folders with `node scripts/update-manifests.js` (dry run) or with `--write`; `--only=<id>,<id>`, `--skip-links` and `--skip-repos` narrow the run.

---

## Base URL

```
https://raw.githubusercontent.com/<owner>/nxget.packages/api
```

---

## Usage Example

```bash
# Discovery
curl https://raw.githubusercontent.com/<owner>/nxget.packages/api/v1/index.json

# Latest stable release and resolved downloads, every app with a public repo
curl https://raw.githubusercontent.com/<owner>/nxget.packages/api/v1/releases.json

# Full manifest for one app
curl https://raw.githubusercontent.com/<owner>/nxget.packages/api/manifests/keepassxc/keepassxc.yaml
```

---

## Version & Build

| Field | Value |
|---|---|
| Version | 0.1.1 |
| Build | R141226 |
| Updated | 14 December 2026 |
| API version | v1 |
| Branch | `api` |

---

## License

nxget.packages is distributed under **Proprietary Source-Available License** — Copyright © 2026 Veronesi Lorenzo (vlT).

The source code is made publicly viewable for reference purposes, but the following are expressly prohibited without prior written consent of the owner:

- **Modification** — adaptation, translation or creation of derivative works
- **Redistribution** — copying, forking, republishing, sublicensing or repackaging
- **Commercial use** — selling, embedding in commercial products or services

All intellectual property rights remain exclusively with Veronesi Lorenzo (vlT). For licensing enquiries: [veronesilorenzo@outlook.com](mailto:veronesilorenzo@outlook.com)

---

**Copyright © 2026 vlT di Veronesi Lorenzo. All rights reserved.**
