/*
 * De vijf subpagina's: ruimte voor verdieping, niet in het hoofdmenu. Elke pagina hangt onder een pijler.
 *
 *   #visie        Programma › Onze visie            het gedachtegoed achter het programma
 *   #thema-<id>   Programma › een programmapunt     één pagina per punt, uit PROGRAMMA[].thema (config/programma.js)
 *   #verloop      Teken › Hoe het verdergaat        wat er na een steunbelofte gebeurt
 *   #werking      Opvolging › Hoe we werken         organisatie, statuten, geld en integriteit
 *   #wie-we-zijn  Onthaal › Wie we zijn             de mensen en het verhaal achter het initiatief
 *
 * Alles tussen {{ en }} vul je zelf in. Een lijst mag korter of langer; een lege lijst verbergt zijn blok.
 */
const SUBPAGINAS = {
  visie: {
    titel: '{{De titel van je visie, in één zin}}',
    lead: '{{De kern van je gedachtegoed, in twee zinnen}}',
    /* Hoofdstukken: { titel, tekst: [alinea's] } */
    hoofdstukken: [
      { titel: '{{Hoe je naar de samenleving kijkt}}', tekst: ['{{Alinea 1}}', '{{Alinea 2}}'] },
      { titel: '{{Wat je wil veranderen}}', tekst: ['{{Alinea 3}}'] },
      { titel: '{{Wat je wil bewaren}}', tekst: ['{{Alinea 4}}'] }],
    /* Wat je visie niet is: misverstanden die je wil voorkomen. */
    niet: ['{{Een misverstand over je visie, en wat het wel is}}', '{{Nog een misverstand}}'],
    citaat: '{{Een zin die de visie samenvat, of laat leeg}}' },

  verloop: {
    titel: 'Hoe het verdergaat',
    lead: '{{Wat iemand mag verwachten na een steunbelofte, in één zin}}',
    /* De stappen na een steunbelofte. { titel, tekst } */
    stappen: [
      { titel: 'Nu: je steunbelofte', tekst: 'We kijken of er genoeg interesse is. Daarvoor volstaan je naam, je gemeente en je handtekening.' },
      { titel: 'Daarna: de voordrachtshandtekening', tekst: 'Wanneer we starten, nodigen we je uit om onze lijst officieel te steunen in Martine, de toepassing van FOD Binnenlandse Zaken. Zonder die handtekeningen mag een nieuwe lijst niet meedoen.' },
      { titel: '{{Een volgende stap, bv. de kandidatenlijst}}', tekst: '{{Wat er in die stap gebeurt}}' }],
    belofte: 'Je gegevens dienen alleen voor die volgende stap.',
    /* Een droom of doel waar dit naartoe werkt; leeg laten mag. */
    doel: { titel: '{{Waar je naartoe werkt}}', tekst: ['{{Wat er gebeurt als het lukt}}'] } },

  werking: {
    titel: 'Hoe we werken',
    lead: '{{Hoe de partij georganiseerd is en zichzelf controleert, in één zin}}',
    /* Organen: wie beslist over wat. { titel, rol, icoon } */
    organen: [
      { titel: 'Algemene vergadering', rol: '{{Wat de leden samen beslissen}}', icoon: 'mensen' },
      { titel: 'Bestuur', rol: '{{Wat het bestuur beslist}}', icoon: 'zuil' },
      { titel: '{{Een toezichthoudend orgaan, of schrap dit}}', rol: '{{Wat het controleert}}', icoon: 'oog' }],
    /* Afspraken die je partij zichzelf oplegt, bovenop de wet. [titel, uitleg] */
    afspraken: [
      ['{{Een afspraak over geld, bv. giften geven geen invloed}}', '{{Hoe die afspraak werkt 1}}'],
      ['{{Een afspraak over integriteit}}', '{{Hoe die afspraak werkt 2}}']],
    statuten: '{{Waar de statuten staan en wat hun stand is, bv. in voorbereiding}}',
    financiering: '{{Hoe de partij gefinancierd wordt: lidgeld, giften, partijfinanciering}}' },

  wieWeZijn: {
    titel: 'Wie we zijn',
    lead: '{{Wie het initiatief nam en waarom, in één zin}}',
    /* De mensen achter de partij. { naam, rol, tekst }. Alleen wie daar zelf mee instemt. */
    mensen: [
      { naam: '{{Naam}}', rol: '{{Rol, bv. initiatiefnemer}}', tekst: '{{Wie deze persoon is en waarom die meedoet}}' }],
    /* Het volledige verhaal achter het initiatief, in alinea's. Het onthaal toont er een carrousel van. */
    verhaal: ['{{Het verhaal, in de woorden van wie het meemaakte}}', '{{Alinea 5}}'],
    /* Hoe mensen je kunnen bereiken of leren kennen, naast e-mail. */
    kennismaken: '{{Waar en wanneer mensen je kunnen ontmoeten, of laat leeg}}' }
};
