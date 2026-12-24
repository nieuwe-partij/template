# Architectuur

De starterkit is statisch: HTML, CSS en JavaScript zonder framework of build-stap, lokaal te openen en op elke statische host te zetten. Alle inhoud staat in de configuratie; de scripts tekenen ze.

## Bestanden

| Laag | Bestand | Wat erin staat |
|---|---|---|
| Inhoud | `config.js` | Partijidentiteit (`PARTIJ`), technische stand (`TECHNIEK`), zelfreflectie (`TRANSPARANTIE`) |
| | `config/onthaal.js` | Het onthaal: informatiearchitectuur en alle teksten |
| | `config/principes.js` | De principes |
| | `config/programma.js` | Programmapunten met hun themapagina, wat je verdedigt, spanningen |
| | `config/subpaginas.js` | Onze visie, Hoe het verdergaat, Hoe we werken, Wie we zijn |
| | `config/verkiezingen.js` | Drempels, vereisten, deadlines, geverifieerde tellingen, Martine-links, steunvormen, observatorium |
| | `config/bronnen.js` | Officiële bronnen met raadplegingsdatum |
| | `config/sloten.js` | De donkere afsluiting van elke pagina |
| | `config/contract.js` | Welke documenten vrij zijn (in te vullen en te bewaren) en welke vast |
| Data | `data/gemeenten-kieskringen.js` | 565 gemeenten met kieskring en kaartvormen (gegenereerd door `scripts/build_data.py`) |
| Presentatie | `css/site.css` | Eén visuele basis voor site en ontwerpportaal |
| Gedrag | `js/basis.js` | Hulpmiddelen die site en ontwerpportaal delen: `$`, `esc`, `datum`, `Balk`, identiteit, afwisselende banden |
| | `js/iconen.js` | Eén lijnstijl voor alle iconen |
| | `js/componenten.js` | Keuzevak, Tegel, ProgrammeTile, ProgrammeDetail, Gemeentekeuze, Handtekenvak, VereisteBaan, SlotBand, Doorgang … |
| | `js/beweging.js` | Ademen, glijden, Hier: alle beweging op één plek |
| | `js/constellatie.js` | Vijf delen in een vijfhoek, trekbaar (onthaal) |
| | `js/onthaal.js` | Tekent het onthaal |
| | `js/subpaginas.js` | Tekent de vijf subpagina's |
| | `js/app.js` | Identiteit toepassen, programma, teken en opvolging tekenen, routing |
| | `js/opslag.js` | Bewaart vrije documenten in localStorage, over de configuratie (ADR 0001) |
| | `js/bewaren.js` | Het oogje: invullen, wat bewaard is, journaal, export en wissen |
| | `js/invullen.js` | Markeert wat nog tussen `{{ }}` staat |
| | `js/bewerken.js` | Klik op een tekst en typ: bewaart dat ene veld, zonder herladen (zolang `TECHNIEK.bewerken`) |
| Structuur | `index.html` | Het onthaal, de drie pijlers en de subpagina's als secties; vaste plekken via `data-tekst` |
| Ontwerp | `design/` | Ontwerpportaal: woorden in `inhoud.js`, weergave in `ontwerp.js`, één deur per item (`deur.html#soort/id`) |

## Pagina's

| Pagina | Adres | Hangt onder |
|---|---|---|
| Onthaal | `#welkom` (standaard) | het logo |
| Wie we zijn | `#wie-we-zijn` | Onthaal |
| Programma | `#programma` | hoofdmenu |
| Onze visie | `#visie` | Programma |
| Een programmapunt in de diepte | `#thema-<id>` | Programma |
| Teken | `#teken` | hoofdmenu |
| Hoe het verdergaat | `#verloop` | Teken |
| Opvolging | `#opvolging` | hoofdmenu |
| Hoe we werken | `#werking` | Opvolging |

## Stabiele identifiers

Principes en programmapunten hebben een vaste `id` van één woord. Ze verwijzen naar elkaar met die ids: een programmapunt noemt zijn `principes`, het onthaal noemt een `principe` per richting, een vereiste of deadline noemt haar `bron`.

De ids zijn ook ankers: `#principe-<id>`, `#punt-<id>`, `#thema-<id>`. Hernoem een id dus nooit zonder alle verwijzingen mee te veranderen.

## Routing

Elke hash is een pagina (`.view`) of een anker binnen een pagina. `app.js` zoekt het element, toont de pagina waartoe het behoort en scrolt ernaar. Een subpagina draagt `data-pijler`, zodat het juiste menu-item oplicht. Het hoofdmenu blijft drie items.

## Eerlijkheidsregels in de code

- Er zijn geen voorbeeldtellingen. Tellers lezen alleen `GEVERIFIEERD`, dat leeg is tot er echte, gecontroleerde handtekeningen zijn.
- Zolang `TECHNIEK.backend` `null` is, bewaart en verstuurt het formulier niets.
- Statussen van vereisten staan in de configuratie en tonen de werkelijke stand.
- Wettelijke informatie draagt een bron en een raadplegingsdatum, en vermeldt voor welke verkiezingen ze gold.
- Wat nog niet is ingevuld, staat er zichtbaar als `{{ }}`, niet als verzonnen voorbeeld.
