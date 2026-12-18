# AGENTS.md

## Prosjekt
Kabelkort Designer.

Les alltid README.md, CHANGELOG.md og eksisterende
index.html før du gjør endringer.

## Regler for videreutvikling

- Behold eksisterende funksjonalitet.
- Ikke skriv om hele appen uten god grunn.
- Gjør avgrensede og kontrollerte endringer.
- Behold norsk brukergrensesnitt.
- All HTML, CSS og JavaScript skal ligge i index.html.
- Ikke innfør eksterne biblioteker, CDN eller backend.
- Prioriter Google Pixel, Android og Chrome.
- Behold kompatibilitet med CLK017 / X6h-FEDF.
- Behold kompatibilitet med Bambu Studio og Bambu Lab A1.
- Bevar eksisterende maler og localStorage-data.
- Sørg for bakoverkompatibilitet ved versjonsendringer.

## Kvalitetskontroll

- Kontroller JavaScript-syntaks og DOM-ID-er.
- Test geometrimotor og manifold-geometri.
- Kontroller borrelåsåpninger og papirspor.
- Test plassering av flere holdere uten overlapp.
- Kontroller 3MF-, ZIP- og JSON-eksport.
- Ikke påstå at fysisk utskrift er testet dersom
  kun programvaretester er gjennomført.

## Versjonshåndtering

- Gjeldende referanseversjon er v2.1.1.
- Oppdater synlig versjonsnummer ved kodeendringer.
- Dokumenter endringer i CHANGELOG.md.
- Oppdater README.md dersom funksjonaliteten endres.
- Skill mellom feilrettinger og nye funksjoner.

## Leveranse

- Lever alltid en komplett index.html-fil.
- Tilby ZIP-fil for enkel nedlasting og mobiloverføring.
- Ikke krev at brukeren setter sammen kodebiter.
- Ikke konverter kildekoden til PDF eller Google Docs.
- Oppgi hvilke tester som er utført.
- Oppgi kjente begrensninger og gjenstående tester.
- Ikke publiser endringer uten brukerens godkjenning.

## Samarbeid

Ved kodegjennomgang fra andre AI-er skal konkrete
feil vurderes mot den faktiske kildekoden.

Bruk siste godkjente versjon som utgangspunkt.
Ikke fjern fungerende funksjoner under feilretting.
Prioriter stabilitet fremfor unødvendige nye funksjoner.
