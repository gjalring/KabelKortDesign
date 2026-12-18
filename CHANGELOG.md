# Changelog

## v3.0.0 – modulær oppgradering, 2026-12-18

- Beholder V2.1.1 som grunnlag; HTML, CSS og JavaScript delt i native moduler.
- AI-import med dynamisk ikonliste, redigerbar prompt, tolerant tekstparser, forhåndsvisning, angre og lagret AI-forslag.
- 89 symboler + Ingen, kontaktvarianter, ikon per tekstlinje; egne SVG/PNG konverteres til bitfelt, med import/eksport av ikonpakker.
- Fire kalibreringsjusterte beskyttede marginer, auto/symmetrisk/individuell, preview-only guider og blokkering ved overflow.
- Utvidet bibliotek: tekstsøk, notater, direkte etikett/3MF fra mal, oppdatering og individuelle holdermål.
- Retter feedBefore høybyte, måletekst ytterkant, 25-platefeilmelding og undo på numeriske tekst-/dividerfelt.
- Full JSON-backup og lesemigrering fra tidligere versjoner. V3 har ny lagringsnøkkel og lar V2-data stå.
- PWA-manifest, service worker, dokumentasjon, Node-tester og GitHub CI.

Teststatus: JavaScript-syntaks og modulimport; 7 Node-kjernetester; simulert DOM med faner/AI-import/mallagring; 48 kombinasjoner ekte svart/hvitt-raster (offscreen canvas); ZIP/3MF CRC, XML og build items. Ingen reell Chrome/Android-, BLE-, Signal-, Bambu Studio- eller fysisk passformstest gjennomført. Ingen uavhengig gjennomgang av denne V3-koden av Gemini ennå.

## v2.1.1 – tidligere referanse

Cellebasert geometrimotor med manifold-/orienteringskontroll, forsterkede hemper, kjent BLE-karakteristikk, 20-byte standard chunk, 3MF/ZIP, multi-plate, bakoverkompatibel JSON-backup. Beholdes i Git-historikk.
