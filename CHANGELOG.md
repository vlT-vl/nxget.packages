# Changelog

Le funzionalità principali del registro, in ordine cronologico inverso.

## 2026-12-15

- Aggiunto il manifest di Riff, lettore musicale per YouTube Music, SoundCloud e
  file locali, per Windows, macOS e Linux (licenza AGPL-3.0), con le schermate.
- Catalogo a 93 app, 69 in `releases.json`.

## 2026-12-14

- Aggiunte le schermate di Etcher, AppCleaner e OnyX.
- Aggiunto il manifest di Yogurt, appunti di riunione con trascrizione in
  locale per Windows, macOS e Linux (licenza MIT).
- Aggiunto il manifest di Atlas, gestore file per Windows e Linux (licenza
  AGPL-3.0).
- Aggiunto il manifest di Rusty Teams, client Microsoft Teams non ufficiale
  per Windows, macOS e Linux (licenza MIT).
- Aggiunto il manifest di Etcher, per scrivere immagini di sistema su SD e
  chiavette USB (Windows, macOS e Linux, licenza Apache 2.0).
- Catalogo a 92 app, 68 in `releases.json`.
- VSRustium ha cambiato nome in RSCode: scheda aggiornata con nuova icona,
  nuove schermate e download anche per Windows.
- Godot: su macOS due download separati, Apple Silicon e Intel.
- Bambu Studio: di nuovo disponibili i download.

## 2026-12-04

- Aggiunto il manifest di Flow Launcher, lanciatore di app e ricerca rapida
  per Windows x64 (licenza MIT), con le schermate.
- Catalogo a 88 app, 64 in `releases.json`.
- Nuovo campo `screenshots` nei manifest: le app possono mostrare fino a 5
  schermate.
- Aggiunte le schermate di 83 app del catalogo.
- `v1/index.json` riporta per ogni app `added_at`, la data di inserimento nel
  catalogo.
- Aggiunto il manifest di Kiri, runtime per container alternativo a Docker
  Desktop (MSI Windows x64/arm64, DMG macOS arm64/x64, deb Linux x64/arm64,
  licenza Apache 2.0).
- Aggiunto il manifest di BananaV, editor video open source (installer Windows
  x64/arm64, DMG macOS universale, AppImage Linux x64/arm64, licenza GPL-3.0).
- Aggiunto il manifest di ShadeTube, lettore musicale per la libreria Spotify
  (installer Windows x64, AppImage Linux x64, licenza BSD 4-Clause).
- Aggiunto il manifest di VSRustium, VS Code ricostruito in Rust (ZIP macOS
  arm64/x64, AppImage Linux x64/arm64, build Insiders, licenza Apache 2.0).
- Aggiunto il manifest di Arke, esplora file per Windows x64/arm64
  (licenza AGPL-3.0).
- Aggiunto il manifest di Muelle, dock in stile macOS per Windows x64
  (licenza MIT).
- Aggiunto il manifest di DockSide, desktop in stile macOS per Windows 11 x64
  (archivio ZIP, licenza GPL-3.0).
- Aggiunto il manifest di Docker Desktop (installer Windows x64/arm64, DMG
  macOS arm64/x64, deb Linux x64/arm64, link fissi versionati ufficiali,
  aggiornamento automatico).
- Aggiornate le versioni statiche di 1Password, ChatGPT, Chrome, Chromium,
  Claude, Claudete, Firefox, Helium, Microsoft 365, OhMyGame, OnyX, Spotify e
  VS Code.
- Catalogo a 87 app, 63 in `releases.json`.
- Ripristinati i download di Bitwarden (build commerciale ufficiale), KeePassXC
  (con in più Windows e Linux arm64), OBS (Linux tramite Flatpak), qBittorrent
  (macOS 5.2.3 da SourceForge) e Thaw.
- Concat: rimosso Windows arm64, non più pubblicato.
- Nuovo campo `tagMatch` per filtrare i tag delle release.

## 2026-11-25

- Aggiunto il manifest di Prism, download manager gratuito e open source
  per Windows x64, macOS arm64/x64 e Linux x64 (repo GitHub
  `FortoGraphy/prism-download-manager`, licenza MIT).
- pmxtools non è più dietro voucher: rimosso `access: voucher` (la repo di
  release è pubblica), aggiunto `url` del sito `pmxtools.it`.
- Aggiunto il manifest di Bambu Studio, slicer 3D open source di Bambu Lab
  (installer Windows x64, DMG macOS universale, AppImage Linux x64 dalle
  Release GitHub `bambulab/BambuStudio`, licenza AGPL-3.0).
- Aggiunto il manifest di Anycubic Slicer Next, slicer FDM di Anycubic basato
  su OrcaSlicer (installer Windows x64 e DMG macOS arm64/x64 con link fissi
  dal sito ufficiale, licenza AGPL-3.0).
- Aggiunto il manifest di OhMyGame, studio open source per creare giochi con
  l'AI (installer Windows x64 e DMG macOS Apple Silicon, link ufficiali del
  sito, licenza Apache 2.0; in beta pubblica).
- Catalogo a 79 app, 56 in `releases.json`.

## 2026-11-23

- pmxtools diventa un unico manifest `pmxtools` (senza distinzione UI/CLI):
  rimosso il manifest `pmxtools-cli`, `pmxtools-ui` rinominato in `pmxtools`.
  Il `repo` ora è la nuova repo pubblica `vlT-vl/pmxtools-release` (release
  `v0.1.0-R201126`, tag senza prefisso, quindi niente `releasePrefix`), con i
  cinque zip `build-*` per Windows x64, macOS x64/arm64 e Linux x64/arm64; il
  link della licenza punta al `LICENSE` della stessa repo. Resta `access:
  voucher`, categoria `vlT Software`, nessun `url` di download.
- `v1/index.json` e `v1/releases.json` rigenerati: ora `pmxtools` ha la sua
  voce risolta dalle Release pubbliche.
- Aggiunto il manifest di Roomy, pulitore di disco gratuito e open source per
  Windows 10/11 (installer x64 dalle Release GitHub `krezio/roomy`, licenza
  MIT) — catalogo a 75 app, 54 in `releases.json`.

## 2026-11-14

- Aggiunto il manifest di Phosphor, gestore iOS nativo per macOS (DMG
  universale, repo GitHub `momenbasel/Phosphor`).
- Aggiunto il manifest di Filee, convertitore di file offline per Windows
  x64, macOS arm64/x64 e Linux x64/arm64 (repo GitHub `KnifeLemon/Filee`).
- Aggiunto il manifest di Helium, browser Chromium de-googlizzato. Caso
  particolare: il repository principale (`imputnet/helium`) non pubblica
  asset binari nelle sue Release (solo changelog), perché i build reali
  sono distribuiti da tre repository ufficiali separati, uno per
  piattaforma (`imputnet/helium-windows`, `helium-macos`, `helium-linux`),
  ciascuno con il proprio tag di versione. Il manifest non ha quindi
  `repo`: ogni asset ha una `version` propria e un `url` fisso, aggiornati
  automaticamente da tre regole indipendenti in `scripts/sources.json` (una
  per repository) che leggono il tag dal redirect `/releases/latest` di
  ciascuno — catalogo a 75 app.
- `v1/index.json` e `v1/releases.json` rigenerati (Filee e Phosphor
  risolti dal rispettivo repo; Helium, senza `repo`, non ha voce in
  `releases.json`, come le altre app a link fisso).

## 2026-10-16

- Aggiunto il manifest di Microsoft Teams con i pacchetti ufficiali New Teams
  per Windows x64/ARM64 (MSIX) e macOS universale (PKG); Linux resta
  distribuito da Microsoft come PWA — catalogo a 72 app.
- Aggiunto il manifest di Chromium con gli snapshot desktop ufficiali Google
  correnti per Windows x64/ARM64, macOS Intel/Apple Silicon e Linux x64.
  Chromium non pubblica release GitHub installabili: il repository ufficiale è
  un mirror del sorgente e gli snapshot sono identificati da revisioni
  indipendenti per piattaforma. Linux ARM64 non è pubblicato negli snapshot
  desktop ufficiali.
- Aggiunto `MSIX` ai formati asset supportati.

## 2026-10-13

- Aggiunto il manifest di Concat (Windows x64/arm64, macOS Apple Silicon e
  Intel, Linux x64/arm64) — catalogo a 57 app.
- Aggiunti i manifest delle 13 app della suite ArtCraft, ciascuna con il
  proprio repo GitHub: CADCraft, DeckCraft, DesignCraft, EffectCraft,
  FigCraft, FilmCraft, GridCraft, LightCraft, PdfCraft, PhotoCraft,
  SoundCraft, VectorCraft, WordCraft (Windows x64/arm64, macOS universale,
  Linux x64/arm64) — catalogo a 70 app.
- Aggiunti lo script `scripts/build-releases.js` e il workflow `releases.yml`,
  che producono `v1/releases.json`: per ogni app con `repo` GitHub pubblico,
  l'ultima release stabile (non draft né prerelease, rispettando
  `releasePrefix`), i file risolti dalle regole `match` e lo storico delle
  ultime 10 release. Il workflow legge fino a 3 pagine da 100 release, così
  trova la stabile anche quando le più recenti sono solo prerelease (caso
  Thaw). Gira ogni 3 ore, dopo "Update manifests", su push a `manifests/**` e
  a avvio manuale.
- Il file viene aggiornato sul posto: una voce cambia solo se cambia il suo
  contenuto; se non cambia nulla il file non viene riscritto né committato.
  Se GitHub non risponde per un repo, la sua voce resta quella precedente.
  Non tocca mai `manifests/` né `v1/index.json`.
- Nessuna voce per le app senza `repo` (18) e per quelle con repo privato
  (pmxtools-cli, pmxtools-ui), così nessun dato di repo privati finisce nel
  file pubblico. Stato attuale: 50 app nel file su 70 nel catalogo.

## 2026-10-12

- Aggiunto il manifest di RevPDF (Windows x64/arm64, macOS universale,
  Linux x64/arm64) — catalogo a 56 app.
- Aggiunto l'aggiornamento automatico settimanale dei manifest con link
  statici (workflow `update.yml`, ogni domenica alle 03:00 ora italiana): legge la
  versione corrente dalla fonte di ogni app, aggiorna solo le righe
  `version:` e `url:` dopo aver verificato il nuovo link, e controlla che
  tutti i link fissi e le regole `match` funzionino ancora. Le app per cui un
  aggiornamento farebbe perdere versioni di macOS supportate (AppCleaner)
  restano bloccate.
- Tutti i link di download usano ora la versione esatta invece degli alias
  `latest`, dove il vendor li offre: 1Password, Affinity (macOS), ChatGPT,
  Chrome (Linux), Claude (macOS), Claudete, Cogito, Firefox, Microsoft 365
  (macOS) e VS Code; l'aggiornamento automatico riscrive i link a ogni nuova
  versione e rimanda tutto se un link nuovo non è ancora online. Dove il
  vendor non pubblica file versionati (Chrome Windows e macOS, Spotify,
  Claude e Affinity Windows, Microsoft 365 Windows, OnyX, i Flatpak) il
  link resta, dichiarato come eccezione. Aggiunto il formato `MSIXBUNDLE`;
  1Password passa a MSI (x64), MSIXBUNDLE (arm64) e PKG (macOS), Affinity
  macOS e ChatGPT a ZIP.
- Aggiornate le versioni di: 1Password, Affinity, ChatGPT, Chrome, Claude,
  Claudete, Firefox, Krita, Microsoft 365, OnyX (macOS 27), Spotify, VS Code.

## 2026-10-05

- Aggiunti i manifest di: Zen Browser, ONLYOFFICE Desktop Editors, Wisp,
  Purge, Google Chrome, Mozilla Firefox, RVTools — catalogo a 36 app.
- Introdotta la convenzione di preferire il Flatpak ufficiale verificato
  su Flathub come asset Linux, quando disponibile, invece di AppImage/deb
  nativi.
- Aggiunto il campo opzionale `osVersion` per gli asset macOS, per le app
  che pubblicano build diverse per ogni major di macOS invece di un solo
  file compatibile con tutte le versioni supportate. Applicato a OnyX
  (Sonoma, Sequoia, Tahoe, Golden Gate).
- Aggiunto il manifest di Coucou (solo macOS) — catalogo a 37 app.
- Aggiunti i manifest di: Markd, Thaw, Visual Studio Code, Pulse Editor,
  MobaXterm, FreeFlow, Dyad, PI Desktop — catalogo a 45 app.

## 2026-09-21

- Aggiunto lo schema per le app a distribuzione riservata (`access:
  voucher`) e per la licenza mostrabile dal consumer (`license`).
- Aggiunta la convenzione per le app Linux distribuite solo come Flatpak
  (asset `FLATPAK` con riferimento Flathub).
- Aggiunto il campo `version` (con override per singolo asset) per le app
  senza `repo` GitHub da cui risolvere la versione.
- Icone di tutte le app rifatte in alta risoluzione (512×512, sfondo
  trasparente, colori di brand ufficiali).
- Corretti i manifest di Bazaar (versione dinamica dal repo invece che
  statica) e ChatGPT (distribuzione aggiornata).
- Aggiunti i manifest di: Bazaar, Krita, AppCleaner, Mist, Claudete,
  UniGetUI, Tabby, BrewUI, i tre software vlT (SVG Designer Studio,
  pmxtools UI/CLI), 1Password, Spotify, Cogito, anySCP, Microsoft 365 —
  catalogo a 29 app.
- Pubblicazione dell'indice del catalogo resa solo manuale, non più
  automatica a ogni modifica.

## 2026-09-18

- Aggiunto il supporto per app distribuite senza repository GitHub (link
  di download fissi).
- Aggiunti i manifest di: Claude Code, Rectangle, ChatGPT, OnyX, Claude
  desktop — catalogo a 13 app.

## 2026-09-17

- Aggiunti i manifest di Atoll e CodexBar.

## 2026-09-16

- Creazione del registro: fonte pubblica e statica dei manifest delle app
  del catalogo nxget, separata dal portale, consumabile da più client.
- Aggiunto il primo manifest (Bitwarden Desktop) e il supporto ai
  repository monorepo con release per più prodotti (`releasePrefix`).
