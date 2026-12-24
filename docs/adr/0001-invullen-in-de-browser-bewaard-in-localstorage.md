# ADR 0001: Invullen in de browser, bewaard in localStorage

## Status
Aanvaard (2026-12-24).

## Context
- De template vraagt een partij om tientallen plekken in te vullen (`{{…}}`). Tot nu kon dat alleen in de
  config-bestanden, in JavaScript. Voor wie een partij opricht en geen programmeur is, is dat een drempel.
- De template is statisch, zonder build-stap en zonder backend. Wat je invult, moet dus in de browser blijven
  tot je het naar je repository brengt.
- Niet alles mag vrij zijn. Wat nodig is om een partij op te richten (de wettelijke regels, de bronnen, de opbouw
  van de pagina's), blijft vast. Wat een partij er zelf van maakt (identiteit, onthaal, principes, programma,
  subpagina's), is vrij.
- In chronicle-flow-app loopt bewaren al door één laag (ADR 0031 daar): documenten in hun geheel, gecontroleerd
  tegen hun model, vanaf een revisie, en elke actie waargenomen.

## Beslissing
- **Een contract** (`config/contract.js`) noemt elk document vrij of vast. Alleen vrije documenten zijn in te
  vullen en te bewaren. Het model van een vrij document is de vorm van zijn waarde in het config-bestand.
- **Een opslaglaag** (`js/opslag.js`) volgt de vorm van chronicle-flow ADR 0031, in eenvoudige vorm:
  - een document wordt in zijn geheel bewaard in `localStorage`, onder `partij-starterkit.documenten.<domein>/<document>`;
  - alleen als het past bij zijn model (dezelfde sleutels en soorten waarden; in een lijst zijn sleutels die niet
    elk element heeft optioneel), anders geweigerd (422);
  - alleen vanaf de revisie waarop je las, anders geweigerd (409);
  - elke actie is een `paronella:storage`-gebeurtenis; schrijven, wissen en weigeren staan ook in een kort journaal.
  Bij het laden ligt elk bewaard document dat past over de waarde uit het config-bestand.
- **Bewerken op de pagina** (`js/bewerken.js`): klik op een tekst en typ, zoals in een websitebouwer. Welke tekst bij
  welk veld hoort, volgt uit de tekst zelf; daarom is elke open plek uniek. Enter of ernaast klikken bewaart dat ene
  veld (`OPSLAG.pas`, het hele document vanaf de revisie die er staat), zonder herladen. Alleen zolang
  `TECHNIEK.bewerken` aan staat; op een live site gaat het uit.
- **Het oogje** (`js/bewaren.js`) toont wat deze browser bewaart: invullen per veld, de bewaarde documenten, het
  journaal, wat vast is, wissen, en een **export** per config-bestand. Zonder export blijft wat je invulde in één
  browser gevangen.
- **Weergave en inclusiviteit** (grootte, contrast, ruimer lezen achter het oogje) gaan uit de template. Ze zijn de
  eigen invulling van de eerste partij die met de template bouwde. De template volgt de systeeminstelling voor
  minder beweging.

## Gevolgen
- Een partijbouwer kan alles invullen zonder een bestand te openen, en brengt het met de export naar de site.
- Een export vervangt een config-bestand door de waarden alleen: de uitleg per veld staat dan in de README, niet
  meer als commentaar in het bestand.
- Lijsten aanvullen of inkorten (een principe of programmapunt erbij) kan nog niet in het oogje; dat volgt.
- Wat niet als losse tekst op de pagina staat (een kleur, een knop, een uitklapper), vul je in het oogje in.
- Twee velden met precies dezelfde tekst zijn op de pagina niet te onderscheiden; zo'n tekst bewerk je in het oogje.
- De opslaglaag is een kopie, geen gedeeld onderdeel: zie `docs/HERGEBRUIK.md`.

## Alternatieven
- **Een eigen backend:** meer te beveiligen en te onderhouden, en tegen de opzet van een statische template.
- **De documents-laag van paronella-business-lib importeren:** kan niet zonder build-stap en zonder YAML-compiler in
  de browser; de template blijft een map die je zonder installatie opent.
- **IndexedDB:** niet nodig voor de hoeveelheid tekst van één partij; localStorage is synchroon, zodat de site bij
  het laden meteen de bewaarde waarden toont.

## Bronnen
- chronicle-flow-app, ADR 0031: Keeping Goes Through the Framework, Against the Common Data Model.
- chronicle-flow-app, `paronella-business-lib/src/business/base/data-services/documents/`: `domainDocuments.js`, `browserStrategies.js`.

## Regels die dit toevoegt
- Wat een bezoeker of bouwer in de browser bewaart, loopt door één laag die het contract volgt en elke actie waarneemt.
- Wat bewaard is, kan altijd geëxporteerd en gewist worden.
