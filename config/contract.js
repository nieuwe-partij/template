/*
 * Het contract van de template: welke documenten er zijn, en welke je in de browser mag invullen.
 * Laadt na alle config-bestanden en vóór js/opslag.js.
 *
 *   vrij   je eigen invulling van een partij: in te vullen op de pagina, bewaard in deze browser
 *          (js/opslag.js) en te exporteren naar het config-bestand.
 *   vast   wat nodig is om een partij op te richten: wettelijke regels, bronnen, de opbouw van de pagina's.
 *          Alleen aan te passen in het bestand zelf, met een bron.
 *
 * Per document: `ref` (domein/document, zoals in chronicle-flow ADR 0031), het config-bestand, de naam van de
 * constante, en de waarde zelf. Het model van een vrij document is de vorm van zijn waarde in het config-bestand:
 * wat bewaard wordt, moet dezelfde sleutels en dezelfde soorten waarden hebben (js/opslag.js: past).
 */
const CONTRACT = {
  vrij: [
    { ref: 'partij/identiteit', bestand: 'config.js', naam: 'PARTIJ', titel: 'Identiteit', waarde: PARTIJ },
    { ref: 'partij/techniek', bestand: 'config.js', naam: 'TECHNIEK', titel: 'Techniek', waarde: TECHNIEK },
    { ref: 'partij/stand', bestand: 'config.js', naam: 'TRANSPARANTIE', titel: 'Waar je staat', waarde: TRANSPARANTIE },
    { ref: 'inhoud/onthaal', bestand: 'config/onthaal.js', naam: 'ONTHAAL', titel: 'Onthaal', waarde: ONTHAAL },
    { ref: 'inhoud/principes', bestand: 'config/principes.js', naam: 'PRINCIPES', titel: 'Principes', waarde: PRINCIPES },
    { ref: 'inhoud/programma-tekst', bestand: 'config/programma.js', naam: 'PROGRAMMA_TEKST', titel: 'Programma: vaste plekken', waarde: PROGRAMMA_TEKST },
    { ref: 'inhoud/programma', bestand: 'config/programma.js', naam: 'PROGRAMMA', titel: 'Programmapunten', waarde: PROGRAMMA },
    { ref: 'inhoud/verdedigen', bestand: 'config/programma.js', naam: 'VERDEDIGEN', titel: 'Wat je verdedigt', waarde: VERDEDIGEN },
    { ref: 'inhoud/spanningen', bestand: 'config/programma.js', naam: 'SPANNINGEN', titel: 'Spanningen', waarde: SPANNINGEN },
    { ref: 'inhoud/subpaginas', bestand: 'config/subpaginas.js', naam: 'SUBPAGINAS', titel: "Subpagina's", waarde: SUBPAGINAS }],
  vast: [
    { ref: 'verkiezingen/regels', bestand: 'config/verkiezingen.js', titel: 'Drempels, vereisten en deadlines' },
    { ref: 'verkiezingen/bronnen', bestand: 'config/bronnen.js', titel: 'Officiële bronnen' },
    { ref: 'opbouw/sloten', bestand: 'config/sloten.js', titel: 'De afsluiting van elke pagina' }],
  /* Sleutels die structuur dragen, geen tekst: ze blijven buiten het invullen (ids, iconen, kleuren als code, verwijzingen). */
  structuur: ['id', 'icoon', 'status', 'soort', 'waar', 'principes', 'bronnen', 'kan', 'licentie', 'sjabloon']
};
/* Een constante op naam, voor een binding als data-tekst="PROGRAMMA_TEKST.titel". */
const DOCUMENT = Object.fromEntries(CONTRACT.vrij.map(d => [d.naam, d.waarde]));
