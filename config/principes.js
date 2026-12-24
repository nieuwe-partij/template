/*
 * De principes: het ethisch kompas van de partij. Ze vervangen geen wetgeving, mensenrechten of democratische procedures.
 * Kies er zoveel als je wil; het keuzevak schikt zich. Zes is een goed begin, dertien een volledig kompas.
 *
 * Per principe:
 *   id         stabiel, één woord (het adres wordt #principe-<id>): programmapunten en het onthaal verwijzen ernaar. Hernoem nooit zonder alle verwijzingen mee te veranderen.
 *   naam       één woord
 *   icoon      een naam uit js/iconen.js (bv. zon, veer, zuil, weegschaal, brug, kompas, hart, blad, lamp, schild)
 *   betekenis  één zin: wat het principe zegt
 *   praktijk   een herkenbare situatie die toont wat het betekent: een illustratie, geen beleidsmaatregel
 */
const PRINCIPES = [
  { id: 'een', naam: '{{Principe 1}}', icoon: 'zon',
    betekenis: '{{Wat dit principe zegt, in één zin}}',
    praktijk: '{{Een herkenbare situatie waarin je het principe ziet werken}}' },
  { id: 'twee', naam: '{{Principe 2}}', icoon: 'veer',
    betekenis: '{{Wat dit principe zegt 1}}',
    praktijk: '{{Een herkenbare situatie 1}}' },
  { id: 'drie', naam: '{{Principe 3}}', icoon: 'zuil',
    betekenis: '{{Wat dit principe zegt 2}}',
    praktijk: '{{Een herkenbare situatie 2}}' },
  { id: 'vier', naam: '{{Principe 4}}', icoon: 'weegschaal',
    betekenis: '{{Wat dit principe zegt 3}}',
    praktijk: '{{Een herkenbare situatie 3}}' },
  { id: 'vijf', naam: '{{Principe 5}}', icoon: 'brug',
    betekenis: '{{Wat dit principe zegt 4}}',
    praktijk: '{{Een herkenbare situatie 4}}' },
  { id: 'zes', naam: '{{Principe 6}}', icoon: 'hart',
    betekenis: '{{Wat dit principe zegt 5}}',
    praktijk: '{{Een herkenbare situatie 5}}' }
];
