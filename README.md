# Kabelkort Designer v3.1.0

En nettapp for å designe, skrive ut og organisere kabelmerker og parametriske 3D-printede holdere. Primært laget for Google Pixel / Android i Chrome, Canal Toys CLK017 (X6h-FEDF) og Bambu Lab A1.

- [Webapp](https://gjalring.github.io/KabelKortDesign/)
- [Kildekode](https://github.com/gjalring/KabelKortDesign)

## Bruk

- Design: velg ikon, tekst, skillelinjer, etikettmål og beskyttede marger. Målene på skjermen er faktiske beregnede mål etter skriverkalibrering. Bredde-/lengdefeltene angir nominelle mål. Bruk Tilpass innhold for automatisk lengde og lesbar teksttilpasning.
- AI-import: Kopier AI-prompt, åpne ChatGPT eller Gemini, identifiser kabelen der, be om «Lag etikett» og lim inn tekstblokken. Ingen AI-API, backend eller nøkkel. Kontroller alltid identifikasjonen.
- 3D: velg holderparametere, én modell, flere like eller blandet byggeplate. Last ned 3MF for valgt plate eller ZIP med en 3MF per plate. 3MF er geometri, ikke en ferdig Bambu Studio-profil eller G-code.
- Skriver: koble til riktig BLE-enhet i Chrome. Angi antall, kalibrering og skriverinnstillinger. Fysisk skrivertest kreves; programmet rapporterer at data er sendt, ikke at skriveren sikkert er ferdig.
- Bibliotek: lagre design, notater og individuelle holdermål. Søk i både navn, kategori og etiketttekst. Åpne, dupliser, oppdater, skriv ut eller last ned 3MF for lagret holder. En mal med gamle eller manuelt angitte holdermål kan avvike fra dagens etikett; kontroller meldingen før produksjon.
- Ikoner: søk i standardbiblioteket (131 symboler + Ingen) i Design. Importer egne PNG/JPG/WebP/SVG i Ikoner, med navn, kategori og søkeord. De blir små 64 × 64 svart-hvitt-bilder, ikke eksterne filer eller kjørbar SVG. Egne ikoner følger full JSON-backup og kan eksporteres som egen ikonpakke. DIN, DVI m.fl. er skjematiske symboler, ikke tekniske pinout-diagrammer.
- Innstillinger: byggeplate, full backup og gjenoppretting.

## Oppgrader fra v2.1.1 eller v3.0.0

1. Ta full JSON-backup fra den gamle appen på telefonen. Behold den på en trygg plass.
2. Pakk ut V3-prosjektet og last opp alle filene/mappene på rotnivå i eksisterende GitHub-repo, ikke en ekstra mappe rundt prosjektet.
3. Behold GitHub Pages fra main / root. Ingen npm-build kreves.
4. Vent på Pages-publisering og åpne samme URL i Chrome. Versjonsmerket skal være v3.1.0.
5. Data leses ved første åpning fra den gamle lokale lagringsnøkkelen og lagres i V3 ved neste lagring. Den gamle nøkkelen blir ikke slettet. Data er knyttet til nettleser/origin; annen nettleser, privat modus eller annen telefon krever JSON-import.
6. Sikkerhetsmarginer påvirker etikettens nye automatiske lengde. Tidligere lagrede 3D-dimensjoner beholdes så langt de finnes. Sjekk en mal og utskrift før masseproduksjon.

Ikke dobbeltklikk index.html lokalt: ES-moduler må serveres over HTTP(S). Bruk GitHub Pages eller en lokal HTTP-server.

## Utvikling og test

Node.js 22 eller nyere er anbefalt for kjernetester. Ingen npm-pakker trengs for å bruke appen.

    npm test
    python3 -m http.server 8000

Åpne http://localhost:8000. Web Bluetooth krever en støttet nettleser og sikker kontekst (HTTPS eller localhost). PWA-manifest og service worker cachelagrer alle runtime-filer etter første nettbesøk; offline og installasjon må fysisk verifiseres. Etter oppdatering, lukk gamle appfaner for at den nye service workeren skal aktiveres.

Se ARCHITECTURE.md, AGENTS.md, CHANGELOG.md, CONTRIBUTING.md, SECURITY.md og docs/TESTPLAN.md. Ingen åpen kildekode-lisens er valgt. Prosjekteieren må velge lisens før bredere distribusjon.

## Nytt i v3.1.0

- Større seksjonsoverskrifter, sammenleggbare tekstlinjer, tekststiler, siste endring og historikk. Angre/gjør om gjelder design/holder i gjeldende økt.
- Tydelig designvisning og eksakt utskriftsvisning. AI-import foretrekker tykkere småtekster og linjebryting.
- Standardikoner, egne mapper (kategori), favoritter og forhåndsvisning før lagring. Velg fil uten gallerifilter eller bruk bildevelger/kamera/utklippstavle (der nettleseren støtter det). Beskjæring, kontrast og invertering.
- Eksport med modellnavn, riktig MIME og historikk; nyere filer kan lastes ned igjen i samme økt. 3MF er en pakket modell, skal åpnes i Bambu Studio uten å pakkes ut.
- Heldekkende bakplate i eksisterende bunnlag er standard også for gamle maler uten eksplisitt valg. Fjern avkrysningen for å beholde den gamle åpne rammen. Valget av bakplate påvirker vekt, ikke ytre mål.
- Smal innføringsglipe parallelt med Y i øvre kortkant (+X), fire rammelepper og intern papirlomme. Standard er to hemper ved topp/bunn; velg langsider, bare topp, bare bunn eller 0 hemper. Sett antall til 1 for ett rektangulært feste (ikke rundt hull). Øvre hempe ligger under papirsporet. Kontroller brolegging og styrke i en fysisk prøve.
- X6h-protokoll og diagnostikk utvidet med hele pakker, energiaktivering, bufferstatus og tidsavbrudd. Fysisk BLE-test gjenstår.

Chrome kan blokkere både 3MF og ZIP i den innebygde delingsmenyen. Del i stedet fra Files/Nedlastinger. Ikke slett nettleserprofil eller nettstedslagring uten å eksportere JSON-backup først.
