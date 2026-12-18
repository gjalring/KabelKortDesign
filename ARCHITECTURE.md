# Arkitektur og vedlikehold

Statisk HTML + CSS + native ES-moduler. Ingen runtime-biblioteker, byggesteg, backend eller API-nøkler. Filene serveres direkte på GitHub Pages. V3 bygger på V2.1.1.

| Område | Fil | Ansvar |
|---|---|---|
| Oppstart | js/app.js | Register, state, DOM, service worker |
| Konfig | js/config.js | Nøkler, enheter, tallhjelpere |
| State | js/storage/state.js | defaultState, normalizeState, lagring, undo |
| UI | js/ui.js | Faner, feltbinding og hendelser |
| Ikoner | js/icons/registry.js | Ett register for ID, grafikk, kategori, aliaser |
| Egne ikoner | js/icons/custom.js | Begrenset SVG/PNG, rasterisering |
| Design | js/design/layout.js, renderer.js, margins.js, editor.js | Måling, raster, marginer, manuell redigering |
| AI | js/ai/prompt.js, parser.js, controller.js | Prompt, dataimport og arbeidsflyt |
| Skriver | js/printer/cat.js, bluetooth.js | Protokollrammer, GATT, raster og køkontroll |
| CAD | js/cad/geometry.js, packing.js, preview.js | Cellebasert geometri, topologi, byggeplater, visning |
| Eksport | js/export/zip.js, models.js, share.js | CRC32, ZIP/XML, 3MF/STL og deling |
| Bibliotek | js/library/templates.js | Søk, produksjonsliste, maler |
| PWA | manifest.json, service-worker.js | Installering og cache av runtime-filer |

## Data og kontrakter

- runtime.state er felles tilstand i denne migreringen; funksjoner importeres eksplisitt. Enkelte UI-/state-moduler har sirkelreferanser som bare brukes etter oppstart. Dette er ikke en fullstendig frikoblet event-bus. Hold beregningsfunksjoner så rene som mulig; bruk parameteroverføring ved nyutvikling.
- design inneholder ikoner, linjer, marger og nominelle mål. cad inneholder holderens mål; plate og printer innstillinger. templates har egne design/CAD-snapshot, navn, kategori, notater og antall.
- customIcons bruker stabile ID-er custom_..., 512 byte bitfelt i base64 (64×64). Ikon-ID-er skal ikke gjenbrukes. Egne ikoner kan ikke slettes mens de er i bruk.
- aiPrompt lagrer brukerens instruksjonsdel. buildPrompt legger alltid til gjeldende språk og ikonliste. aiOriginalSnapshot er en kopi av designet etter import og eventuell tilpasning.
- V3 har egen localStorage-nøkkel, med lesemigrering fra V2.1/V2/V1. Full JSON-backup inkluderer disse feltene. V2-data beholdes. Ingen kabelbilder lagres.
- Auto CAD-dimensjoner hentes fra beregnet fysisk etikett, ikke nominelle inputmål. Direkte 3MF av lagret mal bruker lagret CAD-snapshot; ved åpning med auto aktiv kan modellen justeres til aktuell kalibrering.
- Printerens X er papirbredde, Y papirretning. Holderens X er etikettlengde, Y bredde. Marginene konverteres med ceil(mm * 8 / kalibreringsfaktor). Individuelle/symmetriske marginer er minima, ikke tillatelse til å overstyre fysisk leppe. Begge ender bruker konservativ ende-beskyttelse; passform må fysisk sjekkes.
- Layout klippes innenfor beskyttet felt, mens overflow varsles og blokkerer PNG/etikettutskrift. Hjelpefelt tegnes bare etter rasterisering i forhåndsvisning.
- 3MF bruker mm, ytre flater fra union av aksejusterte celler, separate build items, 0/90 graders plassering. Slicerinnstillinger inngår ikke.

## Legge til ikoner

Utvid EXTRA_ICONS i js/icons/registry.js med stabil nøkkel, navn, kategori og Path2D i 24×24 koordinater. Behold tidligere nøkler. Legg synonymer i ICON_ALIASES. Alle valg og prompt leser fra registeret. Egne ikoner kan importeres uten kodeendring.

## Endre tekstformat

Endre js/ai/parser.js og js/ai/prompt.js sammen. Behold gamle kommandoer og aliaser. Test kolon, ufullstendige markører, ukjente kommandoer og kodeblokker. AI-tekst er data; aldri kjør eller sett ukontrollert tekst inn i HTML.

## Versjoner og deploy

Ved release: oppdater badge, README, package.json, CHANGELOG og CACHE i service-worker.js. Legg nye runtime-filer i FILES i service worker. Den venter til gamle faner er lukket før aktivering. Kjør testene, fysisk sjekk relevante funksjoner og behold Git-commit/JSON-backup.

## v3.1 – UX/ikoner/eksport/BLE

- Lagringsnøkkel og schemaVersion beholdt. Nye valg: iconFolders, iconFavorites, changeHistory, exportHistory, cad.solidBack, cad.loopPlacement. Gamle CAD-snapshot uten bakplatevalg får hel bakplate; false bevares.
- Mapper er kategorier i ikonregisteret, tomme mapper i state. Favoritter refererer stabile ID-er. Egen ikonpakke inkluderer begge; full JSON inkluderer all state.
- Endringslogg er begrenset tekstmetadata; angrestakk inneholder design/CAD i RAM, 50 trinn. Gjenoppretting av AI-forslag er separat.
- Eksporthistorikk er metadata opp til 30 poster; åtte siste blobber holdes i RAM for ny nedlasting. Ingen tilgang til Androids Downloads fra appen.
- X6h-koden i printer/bluetooth.js bruker AE02-varsler, bufferflyt, timeout og hele 56-byte rasterrammer. Andre kjente profiler bruker konfigurert chunk.
- Hel bakplate bygges som unioncelle i eksisterende bunnlag. Ingen endring av papirsporets Z-posisjon ved skifte av bakplate. Ved +X (etikettens topp) er det fri passasje i Z=z1..z2 over hele papirbredden; bunn og øvre broleppe lukker resten av enden. Y er etikettbredde. loopPlacement: ends (standard), sides, top, bottom; loopCount 0–4. Endefester endrer ytre X, sidefester endrer ytre Y. Øvre feste bruker bunnlagets tykkelse for å ikke blokkere innføringen. Ingen sirkulær hullvariant ennå. Validering av lang bro og styrke er fysisk, ikke bare manifold.
