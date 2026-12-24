/*
 * Slotbanden: elke pagina eindigt licht, zacht, donker, donkerder (gedraging Afronden, component Slot in design/).
 * Per pagina een titel, een optionele intro en ten hoogste drie wegen verder: [href, icoon, titel, tekst, linktekst].
 * Getekend door SlotBand in js/componenten.js, op elke plek met data-slot="<sleutel>".
 */
const SLOTEN = {
  programma: { titel: 'Hoe blijven we leren en verbeteren?', icoon: 'spiraal',
    intro: 'We vragen geen transparantie van anderen zonder ze zelf toe te passen.',
    wegen: [
      ['#opvolging', 'oog', 'We tonen waar we staan', 'De oprichting van de partij is open te volgen: wat klaar is, wat niet, en waar onze informatie vandaan komt.', 'Naar de opvolging'],
      ['#visie', 'lamp', 'Ons gedachtegoed', 'Waar het programma uit voortkomt, in de diepte.', 'Naar onze visie'],
      ['#teken', 'handtekening', 'We bouwen het samen', 'Een nieuwe partij komt pas op het stembiljet met de steun van kiezers in elke kieskring.', 'Help ons op het stembiljet']] },
  teken: { titel: 'Waar wil je verder?',
    wegen: [
      ['#opvolging', 'oog', 'Volg de stand', 'Per kieskring zie je hoeveel handtekeningen er nodig zijn, en hoe ver we staan.', 'Naar de opvolging'],
      ['#programma', 'boek', 'Lees waarvoor je tekent', 'Onze principes en wat we willen veranderen.', 'Naar het programma'],
      ['#verloop', 'groei', 'Hoe het verdergaat', 'Wat er gebeurt na je steunbelofte.', 'Naar het verloop']] },
  opvolging: { titel: 'Waar wil je verder?',
    wegen: [
      ['#teken', 'handtekening', 'Help ons op het stembiljet', 'Elke kieskring heeft handtekeningen nodig om ons op het stembiljet te krijgen.', 'Naar tekenen'],
      ['#werking', 'zuil', 'Hoe we werken', 'Wie beslist, hoe we ons financieren en hoe we onszelf controleren.', 'Naar onze werking'],
      ['#wie-we-zijn', 'mensen', 'Wie we zijn', 'De mensen en het verhaal achter het initiatief.', 'Naar wie we zijn']] },
  sub: { titel: 'Waar wil je verder?',
    wegen: [
      ['#programma', 'boek', 'Het programma', 'Onze principes en wat we willen veranderen.', 'Naar het programma'],
      ['#teken', 'handtekening', 'Help ons op het stembiljet', 'Per kieskring zijn handtekeningen nodig.', 'Naar tekenen'],
      ['#opvolging', 'oog', 'Waar we staan', 'De oprichting is open te volgen, ook wat nog niet klaar is.', 'Naar de opvolging']] }
};
