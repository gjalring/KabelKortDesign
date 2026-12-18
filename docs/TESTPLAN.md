# Testplan

## Automatisk

I prosjektroten: npm test (Node.js 22+).

- AI: kodeblokker, markører, kolon, aliaser, ukjent ikon, uformatert tekst.
- Ikoner: register, custom-bitfelt, migrering og prompt.
- Marg: fysiske minimum, kalibrering, symmetri, individuell, overflow.
- Migrering: gamle maler, CAD og 0-verdier.
- Mesh: 0–4 hemper, manifold, volum, ugyldige åpninger.
- Plassering: 113 modeller, kantmargin, avstand og maks 25 plater.
- ZIP/3MF: pakkeinnhold, CRC og BLE-pakkeformat.
- Statisk DOM-ID-kontroll.

## Utført

- v3.1: 14 Node-tester bestått (11 kjernetester + 3 BLE-mocktester).
- Alle JS-filer syntakskontrollert og modulene innlastet.
- Simulert DOM med offscreen-canvas: oppstart, 7 faner, AI-import, 3D-visning, lagring av mal.
- 48 faktiske svart/hvitt-rasterkombinasjoner: tre marginmoduser, fire ikonposisjoner, fire rammetyper; ingen svart piksel i beskyttet område. Kalibrering X 1.13, Y .91. Symbol-path syntaks sjekket. Dette er canvas-test, ikke Chrome.
- Generert 3MF kontrollert med Python zipfile (CRC) og XML-struktur, 7 build items.
- Reell Chromium var ikke installert i utviklingsmiljøet.

## Fysisk test før masseproduksjon

- Ta JSON-backup fra V2.1.1 på mobil. Sjekk at V3 migrerer maler og CAD.
- Åpne alle faner på Pixel Chrome. Test redigering, angre, AI-import, vanlig tekst, egne PNG/SVG, eksport/import av full JSON.
- Installer PWA fra Chrome hvis tilgjengelig. Åpne på nett, lukk/reåpne, deretter flymodus. Bekreft offline design og 3MF.
- Koble til riktig CLK017. Test én etikett. Kontroller bitrekkefølge, energi, mating og stopp. Mål 20×30 mm kalibreringsramme fra ytterkant til ytterkant.
- Juster marginer og skriv ut. Mål faktisk papirstørrelse og synlig felt.
- Åpne 3MF i Bambu Studio. Sjekk dimensjoner, orientering, manifold og separate objekter. Skriv ut én holder, mål papirspor, hempeåpning og passform.
- Åpne blandet 3MF, bekreft antall og avstander. Prøv ZIP-deling i Signal/e-post. Android kan avvise filtype; nedlasting skal da fungere.
- Ved feil, ikke masseproduser; behold V2-backup og rull tilbake Git-commit ved behov.

Valgfrie offscreen-tester: installer @napi-rs/canvas midlertidig med npm install --no-save --no-package-lock @napi-rs/canvas og kjør node tests/raster-check.mjs og node tests/smoke-check.mjs. Kun et testverktøy, ingen runtime-avhengighet.

## v3.1 tillegg

- Test Bluetooth med mock: rekkefølge, 384-bit raster, AE02 bufferstatus, stopp og tidsavbrudd. På fysisk X6h: test én etikett, kontroller hele siste linje og mating.
- Geometri: bekreft hel bakplate fyller midten i Z=0..bottomH, samme ytre mål for samme festevalg og manifold; åpne både hel og åpen variant i Bambu Studio. Test alle fire festeplasseringer med 0–4 hemper, eksakte ytre mål, fri toppglipe og øvre feste under papirbanen. Ved fysisk test sjekk at broleppen ikke siger inn i sporet, og at det tynne øvre festet tåler vanlig bruk. Øk bunnlaget ved behov.
- Test gamle JSON med og uten solidBack. Bekreft mapper, favoritter, ikonpakker og uendret ID.
- Mobil: åpne/lukk tekstlinjer, velg stil, bytt ikon, angre. Test visningsknapper og historikk, 3MF-navn og deling fra Files.
- Importer faktisk PNG fra Downloads, JPG, WebP og enkel SVG; sjekk transparent bakgrunn, beskjæring, kontrast og feilfelt. Prøv galleri, kamera og utklippstavle der tillatt.
