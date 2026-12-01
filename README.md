# Lexicon — local edition

[Try Lexicon in your browser](https://aarnasahu6.github.io/lexicon/) · [Source code](https://github.com/aarnasahu6/lexicon)

The browser edition saves progress in each visitor’s browser; no account or API key is needed. Initial loading requires internet. The native Expo app retains its local-only architecture. Every push to `main` checks and republishes the browser edition through GitHub Pages.

A local React Native / Expo app for finance and business fluency. No sign-in, API key, backend, subscription, or paid AI service. All learning content and fonts are bundled with the app. Preferences, saved vocabulary, learned status, and the latest 100 activities stay on the device.

The final implementation follows the request to remove accounts and paid AI. Supabase and the server integration have been removed.

## Run on your phone

Use Node.js 22 or later and pnpm. From this folder:

```sh
pnpm install
pnpm start
```

Open the project in a compatible Expo Go app using the displayed QR code, or use a development build. This project uses Expo SDK 55. Your phone and development computer should be on the same network for the initial development connection. Expo Go compatibility depends on the installed Expo Go version; an SDK 55 development build is the reliable alternative.

```sh
pnpm ios       # requires the iOS simulator / Xcode
pnpm android   # requires an Android emulator or connected device
pnpm web       # browser development preview
```

The mobile app's bundled content and local storage work without a network after installation. A development session still needs its development server to initially load the JavaScript. No environment variables are required.

If Metro reports too many file watchers on macOS, install Watchman or use the included production web preview:

```sh
pnpm export:web
pnpm preview
```

Open http://localhost:8081. This is a local browser preview of the same React Native app, not an app-store installation. The project does not include a signed APK or IPA.

## What works

- Onboarding: language, career stage, and field, saved locally.
- Home: Bridge, Understand, Scan, Learn, and recent activity.
- Bridge: ten curated scenarios in English, Spanish, and natural Hinglish: rising costs, paying bills, new investors, buying equipment, borrowing to grow, cash tied up in inventory, growing efficiently, keeping clients, capital allocation, and planning a rollout.
- Understand: one financial-report scenario demonstrating 150 basis points, plus glossary lookup in pasted text, including common Spanish synonyms.
- 54 business and finance terms with definitions, localized explanations, and usage examples.
- Saving terms, marking them learned, search, and flashcards.
- Scan: native camera/photo selection, manual text entry, and an explicitly labeled sample document routed to Understand.
- Settings: learning preferences and a plain explanation of local data storage.

## Limits, stated plainly

This is an offline educational app, not a generative AI model. It recognizes included scenarios and finance terms. A glossary match returns definitions and usage examples; it does not claim to interpret the full sentence. Unrecognized input prompts the user to choose a supported scenario or term. It does not fabricate a new rewrite.

OCR is not implemented. Selecting a photo does not extract text; the screen clearly asks the user to paste/type text or load the sample. There are no mocked server calls or hidden paid services.

Preferences personalize language and context labels; this first content pack covers finance/business for all career stages. Specialized accounting or consulting content and adaptive difficulty are not implemented.

Saved explanations retain the language used when saved. Device data is not synced or backed up. Clearing storage or uninstalling can remove progress. Downloadable packs are a future extension, not an existing feature.

## Architecture

```text
src/app/                Expo Router screens and bottom navigation
src/components/         Shared controls, palette, and explanation workspace
src/data/terms.ts       Bundled trilingual finance glossary
src/data/types.ts       TypeScript types and runtime validation
src/services/offline.ts Local scenario matching and glossary lookup
src/services/storage.ts LocalRepository interface + AsyncStorage adapter
src/state/AppState.tsx  App state and serialized durable writes
```

The storage interface can later be implemented with SQLite without changing screens. The initial seed-pack metadata lives in `src/data/terms.ts`. No offline neural model is included or required.

## Visual direction

Inspired by the corrected reference: https://lexicon-lingo-proto.lovable.app/

The site's OKLCH colors were inspected and converted to sRGB for native components: ivory `#FFFAEB`, blue `#11507D`, ink `#0C3859`, muted blue `#4B677E`, pale cream `#FFF3D5`, and warm accent `#F2DEAF`.

The app uses bundled Pinyon Script for the wordmark, Cormorant Garamond for headings, and DM Sans for readable controls. These are alternatives to the reference site's custom fonts.

## Verification

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm exec expo export --platform all
```

TypeScript, lint, and local content/validation tests pass. Web, iOS, and Android JavaScript bundle exports were checked. Bundle export is not a native-device or store-build test.

Automated access to the local browser preview was denied, so visual and interaction QA could not be completed. Camera permission behavior and persistence across native app restarts still need a physical-device check. No sign-in or live-service testing applies to this local-only version.

## Next steps

1. Test onboarding, scenario selection, saved terms, flashcards, and photo selection on physical iOS and Android devices.
2. Expand the reviewed offline scenario library based on student feedback.
3. Add on-device OCR and optional local backup/export if needed.
4. Create signed mobile builds when ready to distribute. Running the included content never requires an AI key.

Reference for the Expo Router project layout: https://docs.expo.dev/router/installation/


### Business language edition

The learning library includes earnings per share, pre-tax profit margin, share buybacks, dividends, operating leverage, economies of scale, client retention, revenue diversification, capital allocation, year-over-year growth, execution risk, and forward-looking statements. Professional scenario sentences can also be entered into Understand. Glossary results show up to eight matching terms to keep long inputs readable.

Reading reference: [Charles Schwab 2025 Annual Report](https://content.schwab.com/web/retail/public/about-schwab/schwab_annual_report_2025.pdf), CEO letter, printed page 3 (PDF page 5), for EPS, pre-tax profit margin, and share buybacks in reporting context. Definitions, translations and hypothetical examples are independently written, not quotations or Schwab forecasts. No report text is ingested at runtime, no model is fine-tuned, and no API is required.


### Automatic Scan (browser edition)

Scan accepts camera captures/photos, PDFs and UTF-8 TXT files. Tesseract.js performs local OCR (Mandarin in Simplified Chinese, Spanish, or Hindi, each with English text recognition); PDF.js reads embedded PDF text and renders image-only pages for OCR. All engine files and language data are served with the app. Documents are never uploaded. Initial engine loading requires internet; full offline engine availability is not guaranteed.

Extraction automatically runs the existing curated explanation engine, showing matching glossary concepts or a supported scenario, not a generated summary of arbitrary documents. Text remains editable. Limits: 20 MB, first 10 PDF pages, 5,000 characters; truncation is announced. There is progress, cancellation, a three-minute timeout, and unreadable/encrypted document feedback. Word documents should be exported to PDF or TXT first. Native Expo preview still supports photo selection/paste; automatic extraction is implemented in the deployed browser app. Mobile camera capture depends on browser/device support.

Run `pnpm prepare:scanner` before development with `pnpm start`; `pnpm web` and `pnpm export:web` prepare assets automatically. Generated `public/scanner/vendor` files are ignored by Git and built from the locked dependencies. Tesseract's optional fundraising postinstall is disabled; its prebuilt runtime is used.

Validated with a printed-text PNG, a selectable-text PDF, and an image-only PDF in the browser. No physical phone-camera test was available.


### Banco de México vocabulary expansion

Added 16 original macroeconomics glossary entries in English, Spanish and Hinglish. Vocabulary selection uses [Banco de México's Compilation of Quarterly Reports Released in 2017](https://www.banxico.org.mx/publications-and-press/annual-reports/%7BB8406F03-CE38-95B4-5ACC-AECFD5672F63%7D.pdf), including the opening economic overview and the sections on inflation, economic conditions and monetary policy. This is a historical English translation; the document identifies its Spanish original as authoritative. Examples are hypothetical, not current Banxico data or forecasts. No model training, endorsement, or full-report ingestion is claimed.

The new entries are shared by Understand, Scan, Learn and glossary fallback in Bridge. Spanish aliases and accent-insensitive matching cover terms such as tipo de cambio, inflación subyacente and PIB. Learn also searches localized explanations and the new aliases. Existing saved vocabulary remains unchanged.


Scan review safeguards: readers must explicitly select the printed language; changing it rereads the last file. Low-confidence OCR pauses explanation until text is corrected. Predominantly Hindi/Chinese passages do not trigger business explanations from isolated Latin fragments; full-document translation is not provided. The review action remains clickable and explains empty-input states. Editing text cancels pending OCR so late results cannot overwrite corrections. Worker cleanup no longer blocks delivery of extracted text.


The selectable learning and Scan languages are now Spanish and Hindi only. Hindi explanations currently use the existing romanized Hindi content. English remains the professional vocabulary/source language and an internal test fixture, not a selectable learning language. Old Hindi/Hinglish preferences migrate to Hindi; users previously set to English choose a supported language again, retaining saved words and history. Mandarin OCR is removed.


Hindi finance recognition: script-based review now checks for supported terms rather than rejecting all Hindi passages. Native Hindi aliases, specific multiword English labels, and curated acronyms such as FPI can identify glossary entries; isolated ambiguous Latin fragments in predominantly Hindi text cannot. New concepts cover foreign investment, foreign portfolio investment, and net buying, with original Hindi and Spanish explanations. No screenshot statistics are stored or asserted as verified facts. Regression tests cover the FPI excerpt, Hindi-only terms, the unrelated election glossary, and low-confidence OCR.


Learn has its own Spanish/Hindi toggle for Explore all, Saved, Learned and flashcards. Saved cards resolve their current explanation from the glossary while retaining IDs and learned state. Understand includes gestión/management vocabulary and a curated hiring-and-management example that explicitly distinguishes an unspecified “to 100%” metric from a 100% increase. Other management text receives glossary definitions, not an invented rewrite.
