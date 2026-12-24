# Hergebruik

Onderdelen die uit een ander project gekopieerd zijn in plaats van gedeeld. Elk met herkomst, eigenaar en de datum
waarop we nagaan of het een gedeeld onderdeel kan worden.

| Onderdeel | Herkomst | Eigenaar | Nagaan tegen |
|---|---|---|---|
| `js/opslag.js` (documenten bewaren, model, revisie, waarnemen) | chronicle-flow-app: `paronella-business-lib` documents-laag, ADR 0031 | Partij-starterkit | 2027-03-24 |
| `js/componenten.js`, `js/beweging.js`, `js/basis.js`, `css/site.css`, `design/` | nieuwe-partij.github.io (de eerste partij met deze kit) | Partij-starterkit | 2027-03-24 |

Wat gelijk is aan de bron: de vorm van een document (`<domein>/<document>`), hele documenten, weigeren bij een
andere revisie (409) of een document dat niet past (422), en de gebeurtenis `paronella:storage`.
Wat anders is: geen YAML en geen JSON Schema (het model is de vorm van de waarde in het config-bestand), een
synchrone revisie in plaats van SHA-256, en alleen localStorage.
