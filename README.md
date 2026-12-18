Kabelkort Designer

Om prosjektet

Kabelkort Designer er en selvstendig webapp for design, utskrift og produksjon av kabelmerker og 3D-printede kabelkortholdere.

Appen hostes på GitHub Pages og er primært utviklet for Google Pixel med Android og Google Chrome.

Utstyr

- Etikettskriver: Canal Toys CLK017 / X6h-FEDF.
- Skriverprotokoll: Cat Printer via Web Bluetooth (BLE).
- 3D-printer: Bambu Lab A1.
- Byggeplate: 256 × 256 mm.
- Slicer: Bambu Studio.
- Standard dyse: 0,4 mm.
- Mobil: Google Pixel.
- Deling: Signal og e-post.

Tekniske krav

- Hele appen skal ligge i én index.html-fil.
- Ingen eksterne biblioteker eller CDN-er.
- Ingen backend eller serverbasert databehandling.
- Lokal lagring med localStorage.
- Mobiltilpasset grensesnitt.
- Nettleserzoom skal være tilgjengelig.
- Appen skal fungere uten internett etter innlasting, med unntak av tjenester som krever nettforbindelse.
- GitHub Pages med HTTPS for Web Bluetooth og Web Share API.

Funksjoner

Etikettdesign

- Svart-hvitt etiketter.
- Ikonbibliotek med justerbar størrelse og plassering.
- Individuelle tekstlinjer med størrelse, skrifttype, vekt og justering.
- Opphold, linjeavstand, skillelinjer og ytre ramme.
- Automatisk og manuell etikettstørrelse.
- Eksakt svart-hvitt rasterforhåndsvisning.
- Angre og gjør om.
- PNG-eksport.

Bluetooth-utskrift

- Direkte utskrift til CLK017 uten TinyPrint.
- Konfigurerbar skrivehodebredde, energi, terskel, pakkestørrelse og forsinkelse.
- Flere eksemplarer av samme etikett.
- Papirmating før, mellom og etter utskrift.
- Fysisk utskriftskalibrering.
- Fremdriftsindikator, stoppknapp og diagnostikk.

Parametrisk 3D-generering

- Flat, åpen kabelkortholder.
- Standard rammetykkelse på 1,8 mm.
- Papirinnskyv langs X-aksen.
- Borrelåshemper langs Y-sidene.
- Justerbar borrelåsbredde med 1,5 mm ekstra klaring som standard.
- To hemper som standard, med justerbart antall.
- Justerbare konstruksjonsmål og papirspor.
- Cellebasert geometrimotor med kontroll av manifold-geometri, kantorientering og volum.
- Eksport skal blokkeres ved ugyldig geometri.
- Målsatt 2D-visning og interaktiv 3D-forhåndsvisning med zoom.

Produksjon og byggeplate

- Enkeltmodell.
- Flere identiske modeller.
- Blandet byggeplate med forskjellige modeller fra malbiblioteket.
- Automatisk plassering og 90-graders rotasjon.
- Justerbar modellavstand, kantmargin og brim-klaring.
- Fordeling over flere byggeplater.
- Separate objekter i standard 3MF-format.

Eksport og deling

- 3MF til Bambu Studio.
- ZIP med én eller flere 3MF-filer.
- STL for enkeltmodeller.
- PNG for etiketter.
- JSON for sikkerhetskopi.
- Direkte deling via Android Web Share API.
- Vanlig nedlasting som reserve dersom deling ikke støttes.

Malbibliotek

- Lagre, hente, søke, kategorisere, duplisere og slette maler.
- Produksjonsliste med separat antall etiketter og holdere.
- Automatisk lokal lagring.
- Import og eksport av sikkerhetskopier.
- Kompatibilitet med eldre maler.

Gjeldende referanseversjon

V2.1.1 – gjennomgått av ChatGPT og Google Gemini.

Programmatisk kontrollert:

- JavaScript-syntaks.
- Manifold-geometri.
- Flateorientering og volum.
- Plassering av flere holdere.
- 3MF- og ZIP-struktur.

Gjenstående fysisk testing:

- Bluetooth-utskrift på CLK017.
- Kalibrering og papirmating.
- Android-deling til Signal og e-post.
- Passform og toleranser på Bambu Lab A1.

Retningslinjer for videre utvikling

Eksisterende funksjonalitet skal bevares.

Ved videreutvikling skal gjeldende kildekode undersøkes først. Unngå å skrive om hele appen dersom en avgrenset rettelse er tilstrekkelig.

Alle nye versjoner skal ha et synlig versjonsnummer og dokumenterte endringer.

Lever alltid én komplett index.html-fil, eventuelt pakket i ZIP. Brukeren skal ikke måtte sette sammen kodebiter manuelt.

Skille mellom programmatisk verifiserte funksjoner og funksjoner som krever fysisk testing.

Se AGENTS.md for AI-instruksjoner og CHANGELOG.md for versjonshistorikk når disse er opprettet.
