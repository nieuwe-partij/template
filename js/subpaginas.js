/*
 * De vijf subpagina's uit config/subpaginas.js en config/programma.js: visie, thema's, hoe het verdergaat,
 * hoe we werken en wie we zijn. Een element met data-sub="pagina.veld" krijgt die tekst.
 * Een lege tekst of lijst verbergt zijn plek: wat er niet is, staat er niet half.
 */
{
const S = SUBPAGINAS;
const alinea = t => `<p>${esc(t)}</p>`;
const lees = pad => pad.split('.').reduce((o, k) => o?.[k], S);
/* Verberg een band (of een element) zolang er niets in staat. */
const toonAls = (id, inhoud) => { const e = $(id); if (e) e.hidden = !inhoud || (Array.isArray(inhoud) && !inhoud.length); };

document.querySelectorAll('[data-sub]').forEach(e => {
  const t = lees(e.dataset.sub);
  e.textContent = t || '';
  if (!t) e.hidden = true;
});

/* Onze visie: hoofdstukken als banden, die elkaar afwisselen zoals elke band. */
$('viHoofdstukken').outerHTML = S.visie.hoofdstukken.map(h =>
  `<div class="band"><div class="wrap twee"><div><h2>${esc(h.titel)}</h2></div><div>${h.tekst.map(alinea).join('')}</div></div></div>`).join('');
$('viNiet').innerHTML = S.visie.niet.map(t => `<li>${esc(t)}</li>`).join('');
toonAls('viNietBand', S.visie.niet);
toonAls('viCitaatBand', S.visie.citaat);

/* Thema's: één pagina per programmapunt (#thema-<id>), elk een eigen view onder de pijler Programma. */
function ThemaPagina(pp, nr) {
  const t = pp.thema;
  return `<section class="view" id="thema-${esc(pp.id)}" data-pijler="programma">
    <div class="band hero"><div class="wrap">
      <nav class="kruimel" aria-label="Kruimelpad"><a href="#programma">Programma</a> <span aria-hidden="true">›</span> <a href="#punt-${esc(pp.id)}">Programmapunten</a> <span aria-hidden="true">›</span> <span>${esc(pp.titel)}</span></nav>
      <p class="badge licht">Programmapunt ${nr} van ${PROGRAMMA.length}</p>
      <h1>${esc(pp.titel)}</h1><p class="lead">${esc(pp.intentie)}</p></div></div>
    <div class="band"><div class="wrap twee"><div><h2>Waarom dit ertoe doet</h2></div><div>${t.verhaal.map(alinea).join('')}</div></div></div>
    <div class="band"><div class="wrap"><dl class="kleurlijst">
      <div><dt>De uitdaging</dt><dd>${esc(pp.uitdaging)}</dd></div>
      <div><dt>Hoe we het aanpakken</dt><dd>${esc(pp.aanpak)}</dd></div>
      <div><dt>Wat we bewaken</dt><dd>${esc(pp.waarborgen)}</dd></div></dl>
      ${pp.voorstellen.length ? `<h3>Voorstellen</h3>${pp.voorstellen.map(ProposalItem).join('')}` : ''}
      <div class="chips" aria-label="Verbonden principes">${pp.principes.map(PrincipleChip).join('')}</div></div></div>
    ${t.vragen.length ? `<div class="band"><div class="wrap"><h2>Vragen die we vaak krijgen</h2>${t.vragen.map(([v, a]) =>
      `<details class="verder"><summary>${esc(v)}</summary>${alinea(a)}</details>`).join('')}</div></div>` : ''}
    ${t.bronnen.length ? `<div class="band"><div class="wrap"><h2>Bronnen</h2>${t.bronnen.map(id => EvidenceReference(id)).join('')}</div></div>` : ''}
    <div class="band donker slot">${SlotBand(SLOTEN.programma)}</div>
  </section>`;
}
$('themas').outerHTML = PROGRAMMA.filter(pp => pp.thema).map(pp => ThemaPagina(pp, PROGRAMMA.indexOf(pp) + 1)).join('');

/* Hoe het verdergaat: de stappen, en het doel waar het naartoe werkt. Martine linkt naar de handleiding van de FOD. */
$('vlStappen').innerHTML = S.verloop.stappen.map(s => `<li><h2>${esc(s.titel)}</h2><p>${metMartine(esc(s.tekst))}</p></li>`).join('');
$('vlDoel').innerHTML = (S.verloop.doel?.tekst || []).map(alinea).join('');

/* Hoe we werken: organen als kaarten, afspraken als lijst. */
$('weOrganen').innerHTML = S.werking.organen.map(o => `<div class="vorm">${icoon(o.icoon)}<b>${esc(o.titel)}</b><p>${esc(o.rol)}</p></div>`).join('');
$('weAfspraken').innerHTML = S.werking.afspraken.map(([t, u]) => `<div><dt>${esc(t)}</dt><dd>${esc(u)}</dd></div>`).join('');

/* Wie we zijn: de mensen, het verhaal, kennismaken. */
$('wzMensen').innerHTML = S.wieWeZijn.mensen.map(m => `<div class="vorm">${icoon('mensen')}<b>${esc(m.naam)}</b><span class="klein">${esc(m.rol)}</span><p>${esc(m.tekst)}</p></div>`).join('');
$('wzVerhaal').innerHTML = S.wieWeZijn.verhaal.map(alinea).join('');
toonAls('wzKennisBand', S.wieWeZijn.kennismaken || PARTIJ.contact);
}
