# Changelog

## v3.1.0 – mobilbruk, konstruksjon, eksport og skriver, 2026-12-18

- Tydelige overskrifter, tekstlinjer som kan åpnes/lukkes, tekststiler, angre/gjør om med tekst og endringshistorikk.
- Jevn 2× designvisning, eksakt utskriftsraster, tykkere standardtekst for AI-import og prioritering av linjebryting.
- Egne mapper, favoritter, generiske runde/firkantede/mini-DIN-symboler og hann/hunn. Eksplisitt rund spesialkontakt i eldre import får riktig ikon.
- Filvalg uten bildevelgerfilter, galleri/kamera/utklippstavle, forhåndsvisning, kontrast, beskjæring og invertering.
- Eksportnavn fra modell, model/3mf MIME, eksportlogg og tydelig delingsfallback. Chrome kan blokkere direkte deling av 3MF og ZIP.
- Hel bakplate som standard i eksisterende bunnlag; åpen ramme kan velges. Gamle maler uten valget får hel bakplate, uten tykkelsesøkning.
- Smalt toppspor (+X, parallelt med Y), rammelepper på alle fire sider, bakplate og valgbare hemper. Standard kortside topp/bunn, alternativ langsider, bare topp/bunn, 0–4 hemper. Ny stående 2D-visning, beskyttet bunnmarg og topphempe under papirsporet. Gamle maler uten plasseringsvalg bruker ny standard.
- X6h-protokoll: AE02, BD/AF/BE, blank startlinje, hele rasterpakker, pause/resume, timeout og mer logging.
- Dokumentasjon og service worker-cache oppdatert.

14 Node-tester, 48 rasterkombinasjoner og simulert DOM bestått. Fysisk test på Pixel/CLK017/Bambu Lab A1 og faktisk Android-delingsmeny gjenstår.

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
