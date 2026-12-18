# Instruksjoner for kodeassistenter

Les README.md, ARCHITECTURE.md, CHANGELOG.md og docs/TESTPLAN.md før endringer. Arbeid alltid fra gjeldende Git-commit, ikke gammel kode fra samtaler.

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
