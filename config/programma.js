/*
 * Het programma: programmapunten, wat je vandaag al verdedigt, en de spanningen die je niet wegmoffelt.
 *
 * PROGRAMMA: drie tot zes punten. Dit zijn richtingen; een uitgewerkt voorstel staat bij `voorstellen`.
 *   id          stabiel, één woord; ook het adres van de tegel (#punt-<id>) en van zijn themapagina (#thema-<id>)
 *   titel, kop  de naam en een korte kernzin
 *   uitdaging   wat er vandaag wringt
 *   intentie    waar je naartoe wil
 *   aanpak      hoe je het wil aanpakken
 *   waarborgen  wat je bewaakt terwijl je het doet
 *   principes   ids uit config/principes.js
 *   voorstellen { id, titel, samenvatting, onderdelen[], evaluatie, status: 'ontwerp' | 'goedgekeurd' }
 *   thema       de verdieping op de eigen themapagina (subpagina): { verhaal: [alinea's], vragen: [[vraag, antwoord]], bronnen: [bron-ids] }
 */
/* De vaste plekken van de programmapagina: de hero, waarom je partij bestaat, en hoe de invulling groeit. */
const PROGRAMMA_TEKST = {
  titel: '{{De titel van het programma, in één zin}}',
  lead: '{{Waar het programma naartoe wil, in één of twee zinnen}}',
  waarom: ['{{Waarom de partij bestaat, in twee of drie zinnen}}', '{{Wat je wil bijdragen aan de samenleving}}'],
  /* Misverstanden: [waarde, wat ze níet betekent]. */
  niet: [['{{Een waarde 1}}', '{{betekent niet een misverstand dat je wil voorkomen}}'], ['{{Een waarde 2}}', '{{betekent niet een tweede misverstand}}']],
  groei: '{{Hoe je de invulling wil laten groeien, bv. samen met de lezer}}'
};

const PROGRAMMA = [
  { id: 'eerste', titel: '{{Programmapunt 1}}', kop: '{{Kernzin in enkele woorden}}',
    uitdaging: '{{Wat er vandaag wringt 1}}',
    intentie: '{{Waar je naartoe wil 1}}',
    aanpak: '{{Hoe je het wil aanpakken 1}}',
    waarborgen: '{{Wat je bewaakt terwijl je het doet}}',
    principes: ['een', 'twee'], voorstellen: [
      { id: 'eerste-voorstel', titel: '{{Titel van een eerste voorstel}}', status: 'ontwerp',
        samenvatting: '{{Het voorstel in twee zinnen}}',
        onderdelen: ['{{Onderdeel 1}}', '{{Onderdeel 2}}'],
        evaluatie: '{{Hoe je nagaat of het werkt}}' }],
    thema: {
      verhaal: ['{{Waarom dit thema ertoe doet, met een herkenbaar voorbeeld}}', '{{Wat er anders kan}}'],
      vragen: [['{{Een vraag die je vaak krijgt}}', '{{Ons antwoord}}']],
      bronnen: [] } },
  { id: 'tweede', titel: '{{Programmapunt 2}}', kop: '{{Kernzin 1}}',
    uitdaging: '{{Wat er vandaag wringt 2}}',
    intentie: '{{Waar je naartoe wil 2}}',
    aanpak: '{{Hoe je het wil aanpakken 2}}',
    waarborgen: '{{Wat je bewaakt 1}}',
    principes: ['drie', 'vier'], voorstellen: [],
    thema: { verhaal: ['{{Waarom dit thema ertoe doet 1}}'], vragen: [], bronnen: [] } },
  { id: 'derde', titel: '{{Programmapunt 3}}', kop: '{{Kernzin 2}}',
    uitdaging: '{{Wat er vandaag wringt 3}}',
    intentie: '{{Waar je naartoe wil 3}}',
    aanpak: '{{Hoe je het wil aanpakken 3}}',
    waarborgen: '{{Wat je bewaakt 2}}',
    principes: ['vijf', 'zes'], voorstellen: [],
    thema: { verhaal: ['{{Waarom dit thema ertoe doet 2}}'], vragen: [], bronnen: [] } }
];

/* Wat je vandaag al verdedigt: engagementen die nu al gelden, voor je eigen partij. { tekst, waar: anker op de site } */
const VERDEDIGEN = [
  { tekst: '{{Een engagement dat vandaag al geldt, bv. je principes als kompas}}', waar: '#principes' },
  { tekst: 'Transparantie begint bij onszelf: onze oprichting is publiek te volgen.', waar: '#stand' },
  { tekst: 'Elke bewering heeft een bron; wat ontbreekt, tonen we als ontbrekend.', waar: '#bronnen' }
];

/* Spanningen die je niet wegmoffelt: [links, rechts, hoe je bemiddelt, link?]. */
const SPANNINGEN = [
  ['{{Waarde in spanning 1}}', '{{Waarde die ermee botst 1}}', '{{Hoe je het evenwicht zoekt 1}}'],
  ['{{Waarde in spanning 2}}', '{{Waarde die ermee botst 2}}', '{{Hoe je het evenwicht zoekt 2}}'],
  ['{{Waarde in spanning 3}}', '{{Waarde die ermee botst 3}}', '{{Hoe je het evenwicht zoekt 3}}']
];
