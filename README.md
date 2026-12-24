# Partij-starterkit (België)

Een statische website om een nieuwe politieke partij in België op het stembiljet te krijgen, met een ontwerpgids om de campagne mee op te starten. Kopieer hem, vul in wat tussen `{{ }}` staat, en je hebt:

- **Onthaal**: de voordeur. Waarom je partij nodig is, waar je in gelooft, een ander perspectief, waarom nu, je aanpak, het menselijke verhaal en een uitnodiging.
- **Programma**: waarom je partij bestaat, de principes als kompas, wat je vandaag al verdedigt, de programmapunten en de spanningen die je niet wegmoffelt.
- **Teken**: de vormen van steun en een steunbelofte per gemeente en kieskring (demonstratie), met de weg naar de officiële handtekening in Martine.
- **Opvolging**: de oprichting in alle openheid. Voortgang per kieskring op een kaart, de wettelijke vereisten als bord, deadlines, wat er al is en wat nog niet, en de officiële bronnen.
- **Vijf subpagina's voor verdieping**: Onze visie, een themapagina per programmapunt, Hoe het verdergaat, Hoe we werken en Wie we zijn.
- **Ontwerp** (`design/`): de ontwerpgids. Principes, gedragingen, componenten, schrijfregels, geleerde lessen, stijl, identiteit, hefbomen, inclusief ontwerp en een storyboard voor een campagnevideo.

Geen framework, geen build-stap: HTML, CSS en JavaScript, lokaal te openen en op elke statische host te zetten.

Deze starterkit groeide uit de eerste partij die ermee gebouwd werd, [Een levende democratie](https://github.com/nieuwe-partij/nieuwe-partij.github.io). Wat daar werkte, staat hier als lege structuur.

## Invullen: alles tussen `{{ }}`

Overal waar iets van jou moet komen, staat `{{wat er verwacht wordt}}`. Op de site verschijnt zo'n plek gemarkeerd (gestippeld, in het accent), zodat je ziet wat nog open is. Zodra alles is ingevuld, verdwijnt de markering vanzelf.

### In de browser

Klik op een tekst en typ, zoals in een websitebouwer. Wijs je een tekst aan die van jou is, dan krijgt ze een stippellijn. Een open plek is leeg zodra je klikt en toont wat er verwacht wordt. **Enter** of ernaast klikken bewaart, **Escape** zet terug. De pagina herlaadt niet.

Wat niet als tekst op de pagina staat (een kleur, een knop, een vraag in een uitklapper), vul je in via het **oogje** rechts in de kop: *Wat deze browser bewaart*.

- **Invullen**: elke vrije plek als veld. Wat je aanpast, bewaart deze browser (localStorage) en de site toont het meteen.
- **Bewaard**: welke documenten bewaard zijn en sinds wanneer, een journaal van wat er gebeurde, en wat vast is.
- **Exporteren**: download per config-bestand je ingevulde waarden en vervang het bestand in je repository. Pas dan staat het op je echte site.
- **Wissen**: terug naar de config-bestanden.

Elke open plek is uniek (`{{Kernzin 1}}`, `{{Kernzin 2}}`): zo weet een klik bij welk veld hij hoort. Voeg je er zelf een toe, geef ze dan een eigen tekst. Gaat je site live, zet dan `bewerken: false` in `TECHNIEK` (`config.js`): de stippellijnen en het oogje verdwijnen.

Vast blijft vast: de wettelijke regels, de bronnen en de opbouw van de pagina's pas je aan in het bestand zelf, met een bron. Welke documenten vrij en welke vast zijn, staat in `config/contract.js`. Zie [ADR 0001](docs/adr/0001-invullen-in-de-browser-bewaard-in-localstorage.md).

### In de bestanden

Een lijst van wat nog open is, vind je met:

```bash
grep -rn "{{" config.js config index.html design/*.html
```

| Wat | Waar |
|---|---|
| Naam, letterwoord, logo, kleuren, contact, motto, status | `PARTIJ` in `config.js` |
| Backend, privacyverklaring, broncode | `TECHNIEK` in `config.js` |
| Wat er al is en wat nog niet | `TRANSPARANTIE` in `config.js` |
| Onthaal: alle teksten | `config/onthaal.js` |
| Principes | `config/principes.js` |
| Programmapunten, hun themapagina, wat je verdedigt, spanningen | `config/programma.js` |
| Visie, Hoe het verdergaat, Hoe we werken, Wie we zijn | `config/subpaginas.js` |
| Drempels, vereisten, deadlines, geverifieerde tellingen, Martine-links, steunvormen | `config/verkiezingen.js` |
| Officiële bronnen | `config/bronnen.js` |
| De afsluiting van elke pagina | `config/sloten.js` |
| Hero van het programma, waarom je partij bestaat | `PROGRAMMA_TEKST` in `config/programma.js` |
| Welke documenten vrij zijn en welke vast | `config/contract.js` |
| Identiteit en storyboard | `design/identiteit.html`, `design/storyboard.html` |

Een lijst mag korter of langer: zes principes of dertien, drie programmapunten of zes. Lijsten aanvullen of inkorten doe je voorlopig in het bestand. Een lege tekst of lijst op een subpagina verbergt zijn blok.

## Belangrijk: wat telt wettelijk wel en niet

Een steunbelofte op deze website is **geen geldige voordracht**. Wettelijk tellen alleen:

1. **Martine**, de onlinetoepassing van FOD Binnenlandse Zaken. Je maakt je lijst daar aan en krijgt een unieke link; kiezers tekenen met eID of itsme. Zie de [handleiding voor kiezers](https://verkiezingen.fgov.be/sites/2024.elections.fgov.be/files/inline-files/GH2024_MA1R_Ondersteunende%20handtekening%20van%20de%20kiezer_NL.pdf).
2. **Het officiële papieren formulier**, met onder meer het rijksregisternummer. Het gemeentebestuur controleert die handtekeningen voor ze meetellen.

Deze site verzamelt dus hoogstens *steunbeloftes*. Zet de officiële Martine-links per kieskring in `MARTINE` in `config/verkiezingen.js` zodra je lijst daar staat.

**Over itsme.** De eerste partij die met deze kit bouwde, schrapte een eigen itsme-koppeling: itsme rekent per actieve gebruiker, in schijven, en de prijs is niet publiek. Voor de officiële handtekening meldt een kiezer zich bij de overheid aan, niet bij jullie.

## Voorwaarden in het kort (verkiezingen van 2024)

| Kamer: kieskring | Handtekeningen |
|---|---|
| Antwerpen, Oost-Vlaanderen, West-Vlaanderen, Vlaams-Brabant, Brussel-Hoofdstad, Henegouwen, Luik | 500 |
| Limburg, Namen | 400 |
| Waals-Brabant, Luxemburg | 200 |

- Of steun van 3 uittredende Kamerleden. Vlaams Parlement: 500 per kieskring, 400 in Limburg, of 2 uittredende leden. Europees Parlement, Nederlandstalig kiescollege: 5.000 kiezers, of 5 uittredende federale parlementsleden.
- Per kieskring minstens 1 titularis en 6 opvolgers; de eerste twee kandidaten van verschillend geslacht.
- Indienen uiterlijk de 56e dag voor de verkiezingen.
- De Senaat wordt sinds 2014 niet meer rechtstreeks verkozen: geen lijsten, geen handtekeningen.

De volledige stand staat op de pagina Opvolging. Controleer alles bij de bron; de regels worden bijgewerkt voor 2029:
[FOD Binnenlandse Zaken](https://verkiezingen.fgov.be/kandidaten/hoe-stel-ik-mij-kandidaat).

## Eerlijkheidsregels in de code

- Er zijn geen voorbeeldtellingen. Tellers lezen alleen `GEVERIFIEERD`, dat leeg is tot er echte, gecontroleerde handtekeningen zijn.
- Zolang `TECHNIEK.backend` `null` is, bewaart en verstuurt het formulier niets. Ook `localStorage` wordt daarvoor niet gebruikt.
- Statussen van vereisten staan in de configuratie en tonen de werkelijke stand. Bezoekers kunnen ze niet aanpassen.
- Wettelijke informatie draagt een bron en een raadplegingsdatum, en vermeldt voor welke verkiezingen ze gold.

## Aan de slag

```bash
git clone <url-van-deze-repo> mijn-partij
cd mijn-partij
python3 -m http.server 8000
```

Open daarna http://localhost:8000. Het ontwerp staat op http://localhost:8000/design/.

Voer na elke wijziging aan een CSS- of JS-bestand dit uit:

```bash
node scripts/versie.mjs
```

Het zet achter elk bestand dat een pagina laadt (`?v=`) een versie die uit de inhoud volgt, zodat een browser nooit oude en nieuwe bestanden door elkaar gebruikt.

### Gemeenten en kaart opnieuw genereren

`data/gemeenten-kieskringen.js` bevat alle 565 gemeenten (na de fusies van 2025) met hun kieskring, en vereenvoudigde provinciegrenzen voor de kaart. Bij nieuwe fusies:

```bash
python3 scripts/build_data.py
```

### Online zetten

Elke statische host werkt. Met GitHub Pages: *Settings → Pages → Deploy from a branch → main / root*.

### Verbeteringen uit de starterkit overnemen

Voeg de starterkit toe als tweede remote, en haal later verbeteringen binnen:

```bash
git remote add template https://github.com/nieuwe-partij/template.git
```

```bash
git pull template main
```

## Wat nog ontbreekt

- **Een backend.** Steunbeloftes worden nu niet bewaard. Voor echt gebruik heb je een databank nodig, plus een bevestigingsmail zodat elke belofte bij een echt persoon hoort.
- **Privacyverklaring.** Je verwerkt persoonsgegevens en politieke voorkeur, een bijzondere categorie onder de GDPR. Zorg voor een privacyverklaring en een duidelijke toestemming voor je live gaat.

Zie [docs/ARCHITECTUUR.md](docs/ARCHITECTUUR.md) voor de opbouw.

## Licentie en bronnen

- Code en inhoud: Fountain of Love-licentie v2.0 samen met CC BY-NC-SA 4.0, zie [LICENSE.md](LICENSE.md) (Nederlandse vertaling).
- Gemeentelijst: [Wikidata](https://www.wikidata.org) (CC0). Niet officieel gecontroleerd.
- Provinciegrenzen: [mathiasleroy/Belgium-Geographic-Data](https://github.com/mathiasleroy/Belgium-Geographic-Data) (MIT), op basis van Statbel-data.
- Lettertype: Inter via Google Fonts (OFL).
