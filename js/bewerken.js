/*
 * Bewerken op de pagina: klik op een tekst, typ, en ze is bewaard. Zoals in een websitebouwer, zonder venster ertussen.
 *   - Wijs je een tekst aan die uit een vrij document komt (config/contract.js), dan krijgt ze een stippellijn.
 *   - Klik erop: je typt meteen in de tekst. Een open plek ({{…}}) is leeg en toont wat er verwacht wordt.
 *   - Enter of ernaast klikken bewaart (js/opslag.js), Escape zet terug. De pagina herlaadt niet; dezelfde tekst
 *     elders (de naam in kop en voet) gaat mee.
 * Welke tekst bij welk veld hoort, volgt uit de tekst zelf: daarom is elke open plek uniek. Wat getekend of berekend
 * is (een datum, een telling, een tekening), en wat in een knop staat, bewerk je hier niet; het oogje heeft alles.
 * Alleen zolang TECHNIEK.bewerken aan staat (config.js); zet het uit wanneer je site live gaat.
 */
(() => {
  if (!TECHNIEK.bewerken || !OPSLAG.beschikbaar) return;
  const toon = t => String(t ?? '').replace(/\{\{([^{}]+)\}\}/g, '$1').replace(/\s+/g, ' ').trim();
  const NIET = 'svg, button, summary, select, label, input, textarea, header.top nav, .bewaren, .bewerken-melding, script, style';

  /* Welke tekst bij welk veld hoort: de getoonde tekst (zonder haakjes) naar de velden met die tekst. */
  let index = null;
  function bijTekst(t) {
    if (!index) {
      index = new Map();
      CONTRACT.vrij.forEach(d => OPSLAG.velden(d.waarde).forEach(v => {
        const k = typeof v.waarde === 'string' && toon(v.waarde);
        if (k) index.set(k, [...(index.get(k) || []), { ref: d.ref, pad: v.pad, waarde: v.waarde }]);
      }));
    }
    return index.get(t) || [];
  }

  /* De plek onder de muis: het kleinste element waarvan de hele tekst precies één veld is. Een markering zelf niet,
   * eerst wat haar omvat, zodat de tekst rond een open plek mee in het veld blijft. Staat ze naast andere tekst
   * (een label, een tweede veld), dan is de markering zelf de plek. */
  function plek(start) {
    let markering = null;
    for (let e = start instanceof Element ? start : start?.parentElement; e && e !== document.body; e = e.parentElement) {
      if (e.closest(NIET)) return null;
      const velden = bijTekst(toon(e.textContent));
      if (velden.length > 1) break;
      if (velden.length === 1) { if (!e.matches('mark.invullen')) return { el: e, ...velden[0] }; markering ??= { el: e, ...velden[0] }; }
      if (e.matches('section, main, footer, dialog')) break;
    }
    return markering;
  }

  /* Aanwijzen: een stippellijn rond wat je kan bewerken. */
  let gewezen = null;
  document.addEventListener('mouseover', e => {
    const p = actief ? null : plek(e.target);
    if (gewezen && gewezen !== p?.el) gewezen.classList.remove('bewerkbaar');
    gewezen = p?.el || null;
    gewezen?.classList.add('bewerkbaar');
  });

  /* Klikken: in de tekst typen. In een link gaat bewerken voor; de link volg je via het menu of ernaast. */
  let actief = null;
  document.addEventListener('click', e => {
    if (actief) { if (actief.el.contains(e.target)) e.preventDefault(); return; }
    const p = plek(e.target);
    if (!p) return;
    e.preventDefault(); e.stopPropagation();
    begin(p);
  }, true);

  function begin(p) {
    const el = p.el, open = /^\{\{[^{}]+\}\}$/.test(p.waarde.trim());
    actief = { ...p, html: el.innerHTML };
    el.classList.remove('bewerkbaar');
    el.classList.add('bewerkt');
    el.contentEditable = 'plaintext-only';
    if (el.contentEditable !== 'plaintext-only') el.contentEditable = 'true';
    if (open) { el.dataset.verwacht = toon(p.waarde); el.textContent = ''; }
    el.focus();
    if (!open) getSelection().selectAllChildren(el);
    el.addEventListener('keydown', toets);
    el.addEventListener('blur', klaar, { once: true });
  }
  const toets = e => {
    if (e.key === 'Enter') { e.preventDefault(); actief.el.blur(); }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); actief.terug = true; actief.el.blur(); }
  };

  /* De tekst terug als waarde: een open plek die je liet staan, blijft een open plek. */
  const tekst = n => n.nodeType === Node.TEXT_NODE ? n.nodeValue
    : n.matches('mark.invullen') && n.textContent === n.dataset.plek ? `{{${n.dataset.plek}}}`
    : [...n.childNodes].map(tekst).join('');

  function klaar() {
    const a = actief, el = a.el;
    actief = null;
    el.removeEventListener('keydown', toets);
    el.removeAttribute('contenteditable');
    el.classList.remove('bewerkt');
    delete el.dataset.verwacht;
    const nieuw = a.terug ? '' : tekst(el).replace(/\s+/g, ' ').trim();
    if (!nieuw || nieuw === a.waarde) { el.innerHTML = a.html; return; }
    try { OPSLAG.pas(a.ref, a.pad, nieuw); }
    catch (fout) { el.innerHTML = a.html; meld(`Niet bewaard: ${fout.message}`); return; }
    index = null;
    /* Dezelfde tekst elders op de pagina gaat mee: de naam in kop, voet en tabtitel. */
    const oud = toon(a.waarde);
    [el, ...[...document.querySelectorAll('body *')].filter(x => x !== el && !x.closest('.bewaren')
      && [...x.children].every(k => k.matches('mark.invullen')) && toon(x.textContent) === oud)]
      .forEach(x => { if (x.matches('mark.invullen')) x.replaceWith(nieuw); else x.textContent = nieuw; });
    document.title = document.title.replace(a.waarde, nieuw).replace(oud, nieuw);
    meld('Bewaard in deze browser');
  }

  /* Een korte melding onderaan, ook voor een schermlezer. */
  const melding = Object.assign(document.createElement('p'), { className: 'bewerken-melding', hidden: true });
  melding.setAttribute('role', 'status');
  document.body.append(melding);
  let weg;
  function meld(t) { melding.textContent = t; melding.hidden = false; clearTimeout(weg); weg = setTimeout(() => { melding.hidden = true; }, 2200); }
})();
