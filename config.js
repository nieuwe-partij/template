/*
 * config.js: de identiteit van de partij en de eerlijke stand van zaken.
 *
 * Alles tussen {{ en }} vul je zelf in: tussen de haakjes staat wat er verwacht wordt.
 * Zolang een {{…}} op de site staat, toont de site hem gemarkeerd, zodat je ziet wat nog open is.
 * Waarden zonder {{…}} (kleuren, null, true/false) werken meteen; pas ze aan wanneer je wil.
 *
 * Inhoud staat in config/:
 *   config/onthaal.js       de voordeur: waarom, waarden, perspectief, aanpak, wie we zijn, meedoen
 *   config/principes.js     de principes (ethisch kompas)
 *   config/programma.js     de programmapunten, hun verdieping en de spanningen
 *   config/subpaginas.js    de vijf subpagina's: visie, thema's, hoe het verdergaat, hoe we werken, wie we zijn
 *   config/verkiezingen.js  drempels, vereisten, deadlines, tellingen (wettelijke regels, met bron)
 *   config/bronnen.js       officiële bronnen met raadplegingsdatum
 *   config/sloten.js        de donkere afsluiting van elke pagina
 *
 * Verzin hier niets: zet enkel wat werkelijk zo is.
 */
const PARTIJ = {
  naam: '{{Naam of werktitel van de partij}}',
  letterwoord: null,                // max. 18 tekens op het stembiljet; null zolang niet gekozen
  initiaal: 'P',                    // letter in het logo zolang er geen logo is
  logo: null,                       // pad naar een SVG of PNG, bv. 'img/logo.svg'; null = initiaal
  /* Kleuren: een neutrale standaard. Zie design/stijl.html voor wat elke kleur betekent. */
  kleur: '#2e4057',                 // hoofdkleur: koppen, vlakken, de blend
  blauw: '#3f72af',                 // tweede kleur: samen met de hoofdkleur de blend
  accent: '#d9822b',                // accent: wat aandacht vraagt, een gehaalde drempel
  contact: null,                    // e-mailadres, bv. 'info@voorbeeld.be'; null = nog niet beschikbaar
  status: 'in oprichting',          // werkelijke juridische status
  motto: '{{Het motto van de partij, in één zin}}',
  beschrijving: '{{Wie je partij is en wat ze wil, in één of twee zinnen: dit tonen zoekmachines}}',
  laatsteActualisatie: '{{JJJJ-MM-DD: de datum waarop je de inhoud het laatst nakeek}}'
};

/*
 * Wat er technisch klaar is. Zolang `backend` null is, verzamelt de site
 * geen persoonsgegevens: formulieren draaien in demonstratiemodus.
 */
const TECHNIEK = {
  backend: null,           // URL van een API met privacyverklaring en rechtsgrond, of null
  privacyverklaring: null, // URL, of null
  broncode: '{{URL van de broncode, bv. https://github.com/jouw-partij/jouw-partij.github.io}}',
  licentie: 'LICENSE.md',
  sjabloon: 'https://github.com/nieuwe-partij/template',
  bewerken: true           // klik op een tekst om ze aan te passen; zet op false wanneer je site live gaat
};

/*
 * Zelfreflectie: wat je wil, wat er al is, en wat nog niet.
 * Elk item: [tekst, status, link?] met status 'gedaan' | 'bezig' | 'open'; `link` is optioneel.
 */
const TRANSPARANTIE = [
  { id: 'intenties', titel: 'Onze intenties', items: [
    ['{{Bij welke verkiezingen je wil opkomen, en waar}}', 'open'],
    ['{{Waar je programma om draait, in één zin}}', 'bezig']]},
  { id: 'gerealiseerd', titel: 'Wat er vandaag al is', items: [
    ['{{Iets dat al klaar is, bv. je principes}}', 'gedaan'],
    ['Deze website, als open broncode.', 'gedaan']]},
  { id: 'open-vragen', titel: 'Wat nog openstaat', items: [
    ['Definitieve naam en letterwoord.', 'open'],
    ['Juridische structuur en statuten.', 'open'],
    ['Kandidaten en lijsttrekkers per kieskring.', 'open']]},
  { id: 'beperkingen', titel: 'Wat deze website nog niet kan', items: [
    ['Er is geen backend: formulieren verzamelen niets en tellen niets.', 'open'],
    ['Er zijn nog geen geverifieerde handtekeningen om te tonen.', 'open']]}
];
