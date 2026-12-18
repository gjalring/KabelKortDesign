# Instruksjoner for kodeassistenter

Les README.md, ARCHITECTURE.md, CHANGELOG.md og docs/TESTPLAN.md før endringer. Arbeid alltid fra gjeldende Git-commit, ikke gammel kode fra samtaler. Referanse v3.1.0 er modulær; les alle relevante filer før endring. Bruk tidligere komplett arkiv kun dersom det er bekreftet som riktig grunnlag.

- Behold norsk UI og eksisterende funksjoner; endre kun relevante moduler.
- Ingen backend, API-nøkler, CDN eller runtime-biblioteker uten godkjenning.
- Prioriter Pixel / Android / Chrome, CLK017 og Bambu Lab A1.
- Ikoner skal ha stabile ID-er. Prompt og parser må bruke samme register og grammatikk. Ukjente data skal ikke kjøre HTML/JS.
- Bevar eksisterende maler, CAD-snapshots, JSON-backuper og lagringsmigrering.
- Beskytt alle fire marger også med linjeikoner, rammer, AI-import. Ta med kalibrering.
- Behold manifoldkontroll, eksakte hempeåpninger, plassering uten overlapp og separate 3MF build items.
- Ikke påstå fysisk test dersom bare programvaretester er kjørt.
- Kjør npm test og relevante raster-/UI-tester. Oppdater dokumentasjon, versjon og service worker cache/filinventar.
- Ikke publiser eller overskriv eksisterende repo uten godkjenning. Lever komplett arkiv ved behov.

## UX og eksport fra v3.1

- Bruk tydelige norske overskrifter, sammenleggbare seksjoner, store klikkflater og konkrete tilbakemeldinger. Behold avanserte felt tilgjengelig.
- Designvisning er 2× raster med antialias; utskriftsmodus er nøyaktig skriveroppløsning. Beskytt marginene i begge, og ikke skriv guider til PNG/BLE.
- Bevar Angre/Gjør om for design/holder, endringslogg (30 oppføringer), AI-forslaget og maler. Angrestakken er øktbasert.
- Standardikoner kan ikke slettes; egne ikoner har mapper via kategori, favoritter, forhåndsvisning og verifisert raster. Ikke tving brukeren gjennom galleriet når en fil ligger i Downloads.
- Hold ikon-ID-er stabile; skill runde/firkantede spesialkontakter, hann/hunn og faktisk DIN/mini-DIN. Generiske symboler er ikke pinout-diagrammer.
- 3MF skal returneres med model/3mf, ZIP med application/zip; ingen kamuflering av blokkerte filtyper. Eksporthistorikk lagrer navn/dato; gjenlasting av nylige bytes samme økt. Android/Chrome kan blokkere direkte deling av begge. Gi konkret Files/Nedlastinger-veiledning.
- Hel bakplate er standard, åpen ramme er alternativ. Bakplaten fyller eksisterende bunnlag, uten å endre papirspor, ytre mål eller hemper. Test manifold og dekning.
- Papirinnføring fra toppkanten (+X, glipe parallelt med Y), ikke hel åpen ende. Behold fire rammelepper og kontinuerlig lomme i sporets Z-høyde. Default B: to hemper på kortsidene, med alternativer langsider, bare topp/bunn og 0–4 hemper. Øvre hempe skal ikke blokkere sporet. Ingen ferdig sirkulær hullvariant. Kontroller fysisk brolegging og holdbarhet.
- X6h AE30/AE01/AE02: hele pakker, 384 px LSB, BD→AF→BE, blank startlinje, A2 raster, A1 mating, bufferpause/-resume og tidsavbrudd; ikke påstå fysisk verifisering uten test.
