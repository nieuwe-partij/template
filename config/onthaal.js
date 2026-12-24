/*
 * Het onthaal: de voordeur naar het programma. Het opent de deur naar je verhaal; het vertelt het niet helemaal.
 *
 * Informatiearchitectuur, met wat een nieuwe bezoeker na ongeveer twee minuten weet:
 *   1. Hero                        #welkom        wie je partij is, in één zin               → #geloven, #programma
 *   2. Waarom zijn we nodig?       #nodig         welk probleem je ziet                     → #programmapunten
 *   3. Waar geloven we in?         #geloven       je waarden                               → #principes
 *   4. Een ander perspectief       #perspectief   hoe je naar de samenleving kijkt         → #visie
 *   5. Waarom nu                   #kantelpunt    waarom dit moment                          → #visie
 *   6. Hoe we het anders aanpakken #aanpak        je manier van werken                     → #werking
 *   7. Het menselijke verhaal      #verhaal       waar het initiatief uit voortkomt          → #wie-we-zijn
 *   8. Uitnodiging                 #meedoen       hoe je kan kennismaken of bijdragen        → #teken
 *   Daarna kantelt het veld naar de drie pijlers: van één mens naar het geheel.
 *
 * Alles tussen {{ en }} vul je zelf in. `principe` verwijst naar een id in config/principes.js.
 * Verzin niets: geen standpunten of cijfers die je niet kan onderbouwen.
 */
const ONTHAAL = {
  /* Een korte merkzin onder de titel: twee tot vier woorden. */
  merkzin: '{{Merkzin in enkele woorden}}',

  /* De hero: titel en ondertitel. */
  hero: {
    titel: '{{De kernboodschap van de partij, in één zin}}',
    lead: '{{Welke samenleving je wil, in één of twee zinnen}}' },

  /* 2. Waarom zijn we nodig? Herkenbare ervaringen, zonder te dramatiseren. [kop, uitleg] */
  nodig: {
    intro: ['{{Wat er wringt in de samenleving, in één zin: dit wordt de lead}}',
      '{{Hoe je dat wil aanpakken, in twee zinnen}}'],
    ervaringen: [
      ['{{Ervaring 1, in een paar woorden}}', '{{Wat mensen daarbij meemaken, in één zin}}'],
      ['{{Ervaring 2}}', '{{Wat mensen daarbij meemaken 1}}'],
      ['{{Ervaring 3}}', '{{Wat mensen daarbij meemaken 2}}']],
    slot: '{{Een slotzin die opent in plaats van afbreekt}}' },

  /* 3. Waar geloven we in? */
  geloven: {
    tekst: '{{Waar je fundamenteel in gelooft, in twee of drie zinnen}}',
    /* [waarde, wat ze niet mag worden, principe-id]: een waarde, wat ze wordt als ze doorslaat, en het principe dat haar in evenwicht houdt. */
    richtingen: [
      ['{{Waarde 1}}', '{{zonder wat ze niet mag worden 1}}', 'een'],
      ['{{Waarde 2}}', '{{zonder wat ze niet mag worden 2}}', 'twee'],
      ['{{Waarde 3}}', '{{zonder wat ze niet mag worden 3}}', 'drie']],
    noot: 'Richtinggevende formuleringen, geen officiële standpunten. Elk verwijst naar een van onze principes.',
    buitenhokjes: '{{Waar je staat tegenover de klassieke indeling links-rechts, of laat leeg}}',
    uitgangspunten: [
      '{{Uitgangspunt 1}}',
      '{{Uitgangspunt 2}}',
      '{{Uitgangspunt 3}}'],
    /* Je kleur per domein. [domein, richting] */
    dimensies: [
      ['{{Domein, bv. Economie}}', '{{Je richting in dat domein 1}}'],
      ['{{Domein, bv. Overheid}}', '{{Je richting in dat domein 2}}']],
    /* Een voorbeeld dat een waarde tastbaar maakt. */
    voorbeeld: { titel: '{{Bijvoorbeeld: een herkenbaar thema}}',
      punten: ['{{Wat je waarde daar concreet betekent}}', '{{En wat ze níet betekent}}'],
      slot: '{{De kern van het voorbeeld, in één zin}}' } },

  /* 4. Een ander perspectief: delen van de samenleving die elkaar beïnvloeden, getekend als trekbaar veld.
   *    { id, naam, werkwoord, icoon, kleur }. Iconen: zie js/iconen.js. Precies vijf delen: het veld is een vijfhoek. */
  perspectief: {
    delen: [
      { id: 'mensen', naam: '{{Mensen}}', werkwoord: '{{wat ze inbrengen}}', icoon: 'mensen', kleur: '#d9822b' },
      { id: 'natuur', naam: '{{Natuur}}', werkwoord: '{{wat ze inbrengt 1}}', icoon: 'blad', kleur: '#4f8a6b' },
      { id: 'economie', naam: '{{Economie}}', werkwoord: '{{wat ze inbrengt 2}}', icoon: 'groei', kleur: '#a8873a' },
      { id: 'overheid', naam: '{{Overheid}}', werkwoord: '{{wat ze inbrengt 3}}', icoon: 'zuil', kleur: '#3f72af' },
      { id: 'technologie', naam: '{{Technologie}}', werkwoord: '{{wat ze inbrengt 4}}', icoon: 'lamp', kleur: '#6b6fb5' }],
    midden: '{{evenwicht}}',
    hint: 'Trek aan een deel en kijk wat meebeweegt.', terug: 'Beginstand',
    tekst: ['{{Hoe deze delen samenhangen, in één zin: dit wordt de lead}}',
      '{{Een voorbeeld van hoe het ene het andere raakt}}',
      '{{Wat daaruit volgt voor hoe je politiek bedrijft}}'] },

  /* 5. Waarom nu: wat dit moment anders maakt, met drie nuances. [kern, wat ze afbakent] */
  momentum: {
    titel: '{{Waarom nu? Een titel voor wat dit moment anders maakt}}',
    kop: '{{Wat er vandaag kan dat vroeger niet kon, in één zin}}',
    tekst: ['{{Alinea 1: wat er verandert}}', '{{Alinea 2: welke kans dat biedt}}'],
    nuances: [
      ['{{Nuance 1}}', '{{wat ze afbakent 1}}'],
      ['{{Nuance 2}}', '{{wat ze afbakent 2}}'],
      ['{{Nuance 3}}', '{{wat ze afbakent 3}}']] },

  /* 6. Hoe we het anders aanpakken: een zin, en stappen die rondgaan. [icoon, titel, tekst] */
  aanpakIntro: '{{Je manier van werken, in één zin}}',
  aanpak: [
    ['oog', 'Luisteren', '{{naar wie, en hoe}}'],
    ['lantaarn', 'Onderzoeken', '{{wat, en met welke bronnen}}'],
    ['brug', 'Samenbrengen', '{{welke perspectieven}}'],
    ['weegschaal', 'Toetsen', '{{waaraan}}'],
    ['terugkoppeling', 'Bijsturen', '{{hoe je leert van wat niet werkt}}']],

  /* 7. Het menselijke verhaal: per kolom een moment. Het volledige verhaal staat op de subpagina Wie we zijn.
   *    shots: het verhaal zoals je het vertelt, één zin per moment.
   *    mijn:  eronder, per moment, het leven waaruit het groeide: { titel, tekst: [alinea's], slot? }. */
  verhaal: {
    intro: '{{Waar het initiatief uit voortkomt, in één zin}}',
    shots: ['{{Moment 1, in één zin}}', '{{Moment 2}}', '{{Moment 3}}', '{{Moment 4}}'],
    mijn: [
      { titel: '{{Titel van moment 1}}', tekst: ['{{Wat er gebeurde, in de woorden van wie het meemaakte}}'] },
      { titel: '{{Titel van moment 2}}', tekst: ['{{Wat er gebeurde 1}}'] },
      { titel: '{{Titel van moment 3}}', tekst: ['{{Wat er gebeurde 2}}'] },
      { titel: '{{Titel van moment 4}}', tekst: ['{{Wat er gebeurde 3}}'], slot: '{{Een slotzin die op zichzelf staat}}' }] },

  /* 8. Uitnodiging. `kan` is vandaag mogelijk. `actie`: [href, tekst]; 'mail' gebruikt het contactadres uit config.js. */
  meedoen: [
    { icoon: 'boek', titel: 'Kennismaken', tekst: 'Lees waar we voor staan en wat we willen veranderen, in je eigen tempo.', kan: true, stand: 'Kan vandaag',
      actie: ['#principes', 'Lees onze principes'] },
    { icoon: 'lamp', titel: 'Kritisch meedenken', tekst: 'Een ervaring, een bedenking of een tegenargument maakt het programma sterker.', kan: true, stand: 'Kan vandaag, per e-mail',
      actie: ['mail', 'Stuur je gedachten'] },
    { icoon: 'handtekening', titel: 'Bijdragen', tekst: 'Mee op het stembiljet helpen.', kan: true, stand: 'Kan vandaag',
      actie: ['#teken', 'Help ons op het stembiljet'] },
    { icoon: 'mensen', titel: 'Lid worden', tekst: 'Mee beslissen over de koers van de partij.', kan: false, stand: 'Kan na de oprichting',
      actie: ['mail', 'Toon je interesse'] }],

  /* Het kantelpunt: een slotzin, en de pijlers als poorten naar binnen. [href, icoon, titel, tekst] */
  binnenTitel: '{{Een zin die het onthaal afsluit en naar binnen leidt}}',
  binnen: [
    ['#programma', 'boek', 'Programma', 'Onze principes en waar we naartoe willen.'],
    ['#teken', 'handtekening', 'Teken', 'Op het stembiljet, per kieskring.'],
    ['#opvolging', 'grafiek', 'Opvolging', 'De oprichting, in alle openheid.']]
};
