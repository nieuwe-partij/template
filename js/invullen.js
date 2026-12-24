/*
 * Invullen: alles tussen {{ en }} is nog in te vullen. Dit script markeert die plekken op de pagina,
 * zodat je ziet wat nog open is: een gestippelde markering, en bij aanwijzen de uitleg waar je het invult.
 * Werkt op tekst die al op de pagina staat; draait als laatste, en opnieuw wanneer er inhoud bijkomt.
 * In een tekening (SVG) kan geen markering: daar verdwijnen alleen de haakjes, de tekst blijft.
 * Aanklikken en invullen doe je op de pagina zelf (js/bewerken.js). Is alles ingevuld, dan doet het niets.
 */
(() => {
  const PATROON = /\{\{([^{}]+)\}\}/;
  const UITLEG = TECHNIEK.bewerken ? 'Nog in te vullen: klik erop en typ' : 'Nog in te vullen in de config-bestanden';
  function markeer(binnen) {
    const loper = document.createTreeWalker(binnen, NodeFilter.SHOW_TEXT, {
      acceptNode: n => PATROON.test(n.nodeValue) && !n.parentElement.closest('mark.invullen,script,style,title,[contenteditable]') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    const knopen = [];
    while (loper.nextNode()) knopen.push(loper.currentNode);
    knopen.forEach(n => {
      if (n.parentElement.closest('svg')) { n.nodeValue = n.nodeValue.replace(/\{\{([^{}]+)\}\}/g, '$1'); return; }
      const delen = n.nodeValue.split(/(\{\{[^{}]+\}\})/);
      const stuk = document.createDocumentFragment();
      delen.forEach(d => {
        const m = d.match(/^\{\{([^{}]+)\}\}$/);
        if (!m) { if (d) stuk.append(d); return; }
        const mark = Object.assign(document.createElement('mark'), { className: 'invullen', title: UITLEG, textContent: m[1] });
        mark.dataset.plek = m[1];
        stuk.append(mark);
      });
      n.replaceWith(stuk);
    });
  }
  markeer(document.body);
  let gepland = false;
  new MutationObserver(() => {
    if (gepland) return;
    gepland = true;
    queueMicrotask(() => { gepland = false; markeer(document.body); });
  }).observe(document.body, { subtree: true, childList: true, characterData: true });
})();
