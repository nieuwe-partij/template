/*
 * Het oogje rechts in de kop: wat deze browser bewaart. Twee vlakken:
 *   Invullen  elke vrije plek uit het contract als veld; wat je aanpast, wordt bewaard (js/opslag.js) en de pagina
 *             toont het meteen. Een overzicht naast het bewerken op de pagina zelf (js/bewerken.js).
 *   Bewaard   welke documenten in deze browser staan, hoe groot en sinds wanneer, het journaal van wat er gebeurde,
 *             en per config-bestand een export: het bestand met je ingevulde waarden, klaar om te vervangen.
 * Vast blijft vast: wat het contract vast noemt (wettelijke regels, bronnen), staat hier alleen ter info.
 */
(() => {
  const kop = document.querySelector('header.top .wrap');
  if (!kop || !TECHNIEK.bewerken) return;
  const PANEEL = 'partij-starterkit.paneel';
  const OPEN = /^\{\{([^{}]+)\}\}$/;
  const bij = ref => CONTRACT.vrij.find(d => d.ref === ref);
  const velden = OPSLAG.velden;
  const open = w => typeof w === 'string' && OPEN.test(w.trim());
  const label = pad => pad.map(p => typeof p === 'number' ? p + 1 : p).join(' › ') || 'waarde';
  const datumTijd = iso => new Date(iso).toLocaleString('nl-BE', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

  const vak = document.createElement('div');
  vak.className = 'bewaren';
  vak.innerHTML = `<button class="oog" type="button" aria-expanded="false" aria-controls="bewarenPaneel" title="Wat deze browser bewaart">${icoon('oog')}<span class="vh">Wat deze browser bewaart</span></button>
  <div class="bewaren-paneel" id="bewarenPaneel" role="dialog" aria-label="Wat deze browser bewaart" hidden>
    <div class="bewaren-kop"><b>Wat deze browser bewaart</b><button type="button" class="sluit" aria-label="Sluiten">×</button></div>
    <div class="seg klein-seg" role="group" aria-label="Vlak"><button type="button" data-vlakje="invullen" aria-pressed="true">Invullen</button><button type="button" data-vlakje="bewaard" aria-pressed="false">Bewaard</button></div>
    <section data-vlak-van="invullen">
      <p class="klein" id="bTelling"></p>
      <div class="bewaren-filter"><input type="search" id="bZoek" placeholder="Zoek een plek" aria-label="Zoek een plek"><label class="chk"><input type="checkbox" id="bOpen" checked><span>Alleen wat nog open is</span></label></div>
      <div id="bVelden"></div>
    </section>
    <section data-vlak-van="bewaard" hidden><div id="bBewaard"></div></section>
  </div>`;
  kop.append(vak);
  const knop = vak.querySelector('.oog'), paneel = vak.querySelector('.bewaren-paneel');
  const $b = id => vak.querySelector('#' + id);

  /* Invullen: per document een uitklapper met zijn velden. */
  function tekenVelden() {
    const zoek = $b('bZoek').value.trim().toLowerCase(), alleenOpen = $b('bOpen').checked;
    let totaal = 0, nogOpen = 0;
    $b('bVelden').innerHTML = CONTRACT.vrij.map(d => {
      const alle = velden(d.waarde);
      totaal += alle.length; nogOpen += alle.filter(v => open(v.waarde)).length;
      const zichtbaar = alle.filter(v => (!alleenOpen || open(v.waarde)) && (!zoek || String(v.waarde ?? '').toLowerCase().includes(zoek) || label(v.pad).toLowerCase().includes(zoek)));
      if (!zichtbaar.length) return '';
      const n = alle.filter(v => open(v.waarde)).length;
      return `<details${zoek || alleenOpen ? ' open' : ''}><summary>${esc(d.titel)} <span class="klein">${n ? `${n} open` : 'ingevuld'}</span></summary>
        ${zichtbaar.map(v => { const m = typeof v.waarde === 'string' && v.waarde.trim().match(OPEN), lang = (v.waarde || '').length > 60 || m;
          const kleur = typeof v.waarde === 'string' && /^#[0-9a-f]{6}$/i.test(v.waarde);
          const attr = `data-ref="${esc(d.ref)}" data-pad='${esc(JSON.stringify(v.pad))}' aria-label="${esc(label(v.pad))}"`;
          const invoer = kleur ? `<input type="color" value="${esc(v.waarde)}" ${attr}>`
            : lang ? `<textarea rows="2" ${attr} placeholder="${esc(m ? m[1] : '')}">${esc(m ? '' : v.waarde ?? '')}</textarea>`
            : `<input type="text" ${attr} value="${esc(v.waarde ?? '')}">`;
          return `<label class="bewaren-veld"><span>${esc(label(v.pad))}</span>${invoer}</label>`; }).join('')}</details>`;
    }).join('') || '<p class="klein">Geen plek gevonden.</p>';
    $b('bTelling').textContent = nogOpen ? `${nogOpen} van ${totaal} plekken nog open.` : `Alle ${totaal} plekken zijn ingevuld.`;
  }

  /* Een veld aanpassen: het hele document opnieuw bewaren, vanaf de revisie die er stond, en de pagina opnieuw tonen. */
  $b('bVelden').addEventListener('change', e => {
    const v = e.target.closest('[data-ref]');
    if (!v) return;
    const ref = v.dataset.ref, pad = JSON.parse(v.dataset.pad), d = bij(ref), oud = velden(d.waarde).find(x => JSON.stringify(x.pad) === v.dataset.pad)?.waarde;
    const nieuw = v.value.trim();
    if (!nieuw && open(oud)) return;               // een open plek leeg laten: niets te bewaren
    const waarde = nieuw === '' && oud === null ? null : nieuw;
    try {
      OPSLAG.pas(ref, pad, waarde);
      onthoud({ focus: v.dataset.pad, ref });
      location.reload();
    } catch (fout) { v.setCustomValidity(fout.message); v.reportValidity(); }
  });

  /* Bewaard: de documenten, de export per bestand, het journaal en wat vast is. */
  function bestand(naam) {
    const docs = CONTRACT.vrij.filter(d => d.bestand === naam);
    return `/*\n * ${naam}: je ingevulde waarden, geëxporteerd uit deze browser op ${new Date().toLocaleDateString('nl-BE')}.\n` +
      ` * Vervang het bestand in je repository door dit bestand. De uitleg per veld staat in de README van de template.\n */\n` +
      docs.map(d => `const ${d.naam} = ${JSON.stringify(d.waarde, null, 2)};\n`).join('\n');
  }
  function tekenBewaard() {
    const bestanden = [...new Set(CONTRACT.vrij.map(d => d.bestand))];
    const journaal = OPSLAG.journaal().slice(0, 12);
    $b('bBewaard').innerHTML = `${OPSLAG.beschikbaar ? '' : '<p class="melding">Deze browser bewaart niets: localStorage is niet beschikbaar.</p>'}
      <h3>Documenten</h3><ul class="bewaren-lijst">${CONTRACT.vrij.map(d => { const b = OPSLAG.lees(d.ref);
        return `<li><span><b>${esc(d.titel)}</b><small>${esc(d.ref)} · ${b ? `bewaard, ${fmt(b.grootte)} tekens, ${esc(datumTijd(b.gewijzigd))}` : 'uit ' + esc(d.bestand)}</small></span>${b ? `<button type="button" class="tekstknop" data-wis="${esc(d.ref)}">Wis</button>` : ''}</li>`; }).join('')}</ul>
      <h3>Exporteren</h3><p class="klein">Download een config-bestand met je ingevulde waarden en vervang het in je repository. Zo komt wat je hier invulde op je echte site.</p>
      <div class="bewaren-export">${bestanden.map(b => `<button type="button" class="btn klein-btn" data-export="${esc(b)}">${icoon('pijl')}${esc(b)}</button>`).join('')}</div>
      <h3>Journaal</h3>${journaal.length ? `<ol class="bewaren-journaal">${journaal.map(g => `<li><span>${esc(datumTijd(g.op))}</span><b>${esc(g.type)}</b> ${esc(g.ref || '')}${g.reden ? ` <small>${esc(g.reden)}</small>` : ''}</li>`).join('')}</ol>` : '<p class="klein">Nog niets bewaard.</p>'}
      <h3>Vast</h3><p class="klein">Nodig om een partij op te richten; alleen aan te passen in het bestand, met een bron.</p>
      <ul class="bewaren-lijst">${CONTRACT.vast.map(d => `<li><span><b>${esc(d.titel)}</b><small>${esc(d.bestand)}</small></span></li>`).join('')}</ul>
      <p><button type="button" class="tekstknop" data-wis-alles>Alles wissen en terug naar de config-bestanden</button></p>`;
  }
  $b('bBewaard').addEventListener('click', e => {
    const ex = e.target.closest('[data-export]'), w = e.target.closest('[data-wis]'), alles = e.target.closest('[data-wis-alles]');
    if (ex) {
      const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([bestand(ex.dataset.export)], { type: 'text/javascript' })), download: ex.dataset.export.split('/').pop() });
      a.click(); URL.revokeObjectURL(a.href);
    }
    if (w && confirm(`${bij(w.dataset.wis).titel} terugzetten naar ${bij(w.dataset.wis).bestand}? Wat je invulde, gaat verloren.`)) { OPSLAG.wis(w.dataset.wis); onthoud({ vlak: 'bewaard' }); location.reload(); }
    if (alles && confirm('Alles wissen? Wat je in deze browser invulde, gaat verloren. Exporteer eerst wat je wil houden.')) {
      CONTRACT.vrij.forEach(d => { if (OPSLAG.lees(d.ref)) OPSLAG.wis(d.ref); }); onthoud({ vlak: 'bewaard' }); location.reload();
    }
  });

  /* Openen en sluiten; welk vlak; na een herlaad open het paneel waar je was. */
  const kiesVlak = v => {
    vak.querySelectorAll('[data-vlakje]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vlakje === v));
    vak.querySelectorAll('[data-vlak-van]').forEach(s => { s.hidden = s.dataset.vlakVan !== v; });
    if (v === 'bewaard') tekenBewaard(); else tekenVelden();
  };
  const toon = aan => { paneel.hidden = !aan; knop.setAttribute('aria-expanded', aan); if (aan) kiesVlak(vak.querySelector('[data-vlakje][aria-pressed=true]').dataset.vlakje); };
  function onthoud(staat) { try { sessionStorage.setItem(PANEEL, JSON.stringify({ zoek: $b('bZoek').value, open: $b('bOpen').checked, ...staat })); } catch {} }
  knop.addEventListener('click', () => toon(paneel.hidden));
  vak.querySelector('.sluit').addEventListener('click', () => { toon(false); knop.focus(); });
  vak.querySelector('.seg').addEventListener('click', e => { const b = e.target.closest('[data-vlakje]'); if (b) kiesVlak(b.dataset.vlakje); });
  $b('bZoek').addEventListener('input', tekenVelden);
  $b('bOpen').addEventListener('change', tekenVelden);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !paneel.hidden) { toon(false); knop.focus(); } });

  try {
    const staat = JSON.parse(sessionStorage.getItem(PANEEL));
    sessionStorage.removeItem(PANEEL);
    if (staat) {
      $b('bZoek').value = staat.zoek || ''; $b('bOpen').checked = staat.open ?? true;
      toon(true); kiesVlak(staat.vlak || 'invullen');
      if (staat.focus) vak.querySelector(`[data-ref="${staat.ref}"][data-pad='${staat.focus}']`)?.focus();
    }
  } catch {}
})();
