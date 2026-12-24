/*
 * Opslag: wat je in de browser invult, bewaard in localStorage, over de waarden uit de config-bestanden.
 * Laadt na config/contract.js en vóór elk script dat tekent: het legt bewaarde documenten over de configuratie,
 * zodat de site ze meteen toont.
 *
 * Zelfde vorm als de documents-laag van chronicle-flow-app (ADR 0031, paronella-business-lib documents):
 *   - alleen een document dat het contract vrij noemt, wordt bewaard (config/contract.js);
 *   - een document wordt in zijn geheel geschreven, en alleen als het past bij zijn model: dezelfde sleutels en
 *     dezelfde soorten waarden als in het config-bestand;
 *   - alleen vanaf de revisie waarop je het las (anders: geweigerd, een ander tabblad schreef ondertussen);
 *   - elke lees- en schrijfactie en elke weigering wordt waargenomen, als `paronella:storage`-gebeurtenis en
 *     in een kort journaal dat het oogje toont (js/bewaren.js).
 * Een kopie in eenvoudige vorm, geen import: de template heeft geen build-stap (zie docs/HERGEBRUIK.md).
 */
const OPSLAG = (() => {
  const VOORVOEGSEL = 'partij-starterkit.documenten.', JOURNAAL = 'partij-starterkit.journaal', MAX_JOURNAAL = 40;
  const opslag = (() => { try { const s = globalThis.localStorage; s.getItem('x'); return s; } catch { return null; } })();
  const documenten = new Map(CONTRACT.vrij.map(d => [d.ref, d]));
  /* Het model van elk document: de waarde uit het config-bestand, vastgelegd voor er iets overheen komt. */
  const standaard = new Map(CONTRACT.vrij.map(d => [d.ref, structuredClone(d.waarde)]));

  /* Een revisie: een korte, vaste afdruk van de tekst (cyrb53). Gelijk aan gelijk, anders bij elke wijziging. */
  function revisie(tekst) {
    if (tekst == null) return null;
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < tekst.length; i++) { const c = tekst.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(14, '0');
  }

  /* Past de waarde bij het model? Een null in het model laat ook tekst toe (een veld dat nog leeg is). Lijsten mogen
   * langer of korter. In een lijst van objecten is een sleutel die elk element van het model heeft verplicht, en een
   * sleutel die maar sommige hebben optioneel (zoals `slot` bij het laatste moment). Een los object houdt zijn sleutels. */
  function samengevoegd(elementen) {
    if (!elementen.every(e => e && typeof e === 'object' && !Array.isArray(e))) return { model: elementen[0] };
    const model = {}, verplicht = new Set(Object.keys(elementen[0]));
    elementen.forEach(e => { Object.keys(e).forEach(k => { if (!(k in model)) model[k] = e[k]; }); [...verplicht].forEach(k => { if (!(k in e)) verplicht.delete(k); }); });
    return { model, verplicht };
  }
  function past(waarde, model, pad = '', verplicht = null) {
    if (model === null) return waarde === null || typeof waarde === 'string' ? null : `${pad}: tekst of leeg verwacht`;
    if (Array.isArray(model)) {
      if (!Array.isArray(waarde)) return `${pad}: lijst verwacht`;
      if (!model.length) return null;
      const m = samengevoegd(model);
      for (let i = 0; i < waarde.length; i++) { const f = past(waarde[i], m.model, `${pad}[${i}]`, m.verplicht); if (f) return f; }
      return null;
    }
    if (typeof model === 'object') {
      if (!waarde || typeof waarde !== 'object' || Array.isArray(waarde)) return `${pad}: object verwacht`;
      const nodig = verplicht || new Set(Object.keys(model));
      const vreemd = Object.keys(waarde).find(k => !(k in model)), mist = [...nodig].find(k => !(k in waarde));
      if (vreemd || mist) return `${pad || 'document'}: ${vreemd ? `onbekende sleutel ${vreemd}` : `sleutel ${mist} ontbreekt`}`;
      for (const k of Object.keys(waarde)) { const f = past(waarde[k], model[k], pad ? `${pad}.${k}` : k); if (f) return f; }
      return null;
    }
    return typeof waarde === typeof model ? null : `${pad}: ${typeof model} verwacht`;
  }

  /* Waarnemen: elke actie als gebeurtenis; schrijven, wissen en weigeren ook in het journaal (lezen gebeurt bij elk
   * laden en zou het journaal vullen). Waarnemen breekt het bewaren nooit. */
  function noteer(type, meer = {}, { inJournaal = true } = {}) {
    const g = { type, op: new Date().toISOString(), bewaard: 'localStorage', ...meer };
    try { dispatchEvent(new CustomEvent('paronella:storage', { detail: g })); } catch {}
    if (inJournaal) try { if (opslag) opslag.setItem(JOURNAAL, JSON.stringify([g, ...journaal()].slice(0, MAX_JOURNAAL))); } catch {}
  }
  function journaal() { try { return JSON.parse(opslag?.getItem(JOURNAAL)) || []; } catch { return []; } }

  /* Een waarde in de plaats van een andere zetten, zonder de constante te vervangen: wie haar al vasthoudt, ziet de nieuwe. */
  function vervang(doel, bron) {
    if (Array.isArray(doel)) { doel.splice(0, doel.length, ...bron); return; }
    Object.keys(doel).forEach(k => delete doel[k]);
    Object.assign(doel, bron);
  }
  const weiger = (status, bericht) => Object.assign(new Error(bericht), { status });
  const document = ref => { if (!documenten.has(ref)) throw weiger(404, `${ref} is geen vrij document in het contract.`); return documenten.get(ref); };

  /* Lezen: het bewaarde document, of null wanneer het nooit bewaard werd. */
  function lees(ref) {
    document(ref);
    const tekst = opslag?.getItem(VOORVOEGSEL + ref) ?? null;
    noteer('gelezen', { ref, revisie: revisie(tekst) }, { inJournaal: false });
    if (tekst === null) return null;
    try { const { waarde, gewijzigd } = JSON.parse(tekst); return { waarde, gewijzigd, revisie: revisie(tekst), grootte: tekst.length }; }
    catch { return { kapot: true, revisie: revisie(tekst), grootte: tekst.length }; }
  }

  /* Schrijven: het hele document, als het past, en alleen vanaf de revisie waarop je las (null: nog niet bewaard). */
  function schrijf(ref, waarde, vanaf) {
    document(ref);
    if (!opslag) throw weiger(503, 'Deze browser bewaart niets (localStorage is niet beschikbaar).');
    const nu = lees(ref)?.revisie ?? null;
    if (vanaf !== undefined && vanaf !== nu) { noteer('geweigerd', { ref, reden: 'ondertussen gewijzigd' }); throw weiger(409, `${ref} werd ondertussen gewijzigd.`); }
    const fout = past(waarde, standaard.get(ref));
    if (fout) { noteer('geweigerd', { ref, reden: fout }); throw weiger(422, fout); }
    const tekst = JSON.stringify({ waarde, gewijzigd: new Date().toISOString() });
    opslag.setItem(VOORVOEGSEL + ref, tekst);
    noteer('geschreven', { ref, revisie: revisie(tekst), grootte: tekst.length });
    return revisie(tekst);
  }

  /* Wissen: terug naar de waarde uit het config-bestand. */
  function wis(ref) {
    document(ref);
    opslag?.removeItem(VOORVOEGSEL + ref);
    noteer('gewist', { ref });
  }
  /* Het journaal leegmaken: wat geweest is, niet wat bewaard is. */
  function wisJournaal() { opslag?.removeItem(JOURNAAL); }

  /* De velden van een document: elke tekst (of lege plek) die geen structuur is, met haar pad in het document.
   * Een adres, kleurcode of sleutel als 'mail' is geen tekst om in te vullen, tenzij er nog een plek in open staat. */
  const SLA_OVER = /^(#[a-z]|https?:|mail$)/;
  function velden(waarde, pad = []) {
    if (typeof waarde === 'string' || waarde === null) return typeof waarde === 'string' && SLA_OVER.test(waarde) && !waarde.includes('{{') ? [] : [{ pad, waarde }];
    if (Array.isArray(waarde)) return waarde.flatMap((w, i) => velden(w, [...pad, i]));
    if (typeof waarde === 'object') return Object.entries(waarde).flatMap(([k, w]) => CONTRACT.structuur.includes(k) ? [] : velden(w, [...pad, k]));
    return [];
  }

  /* Eén veld aanpassen: het hele document bewaren met dat ene veld anders, vanaf de revisie die er nu staat,
   * en de waarde in de configuratie meteen mee, zodat wat daarna leest de nieuwe ziet. */
  function pas(ref, pad, waarde) {
    const d = document(ref), kopie = structuredClone(d.waarde);
    let o = kopie; pad.slice(0, -1).forEach(p => { o = o[p]; }); o[pad.at(-1)] = waarde;
    schrijf(ref, kopie, lees(ref)?.revisie ?? null);
    vervang(d.waarde, kopie);
  }

  /* Bij het laden: elk bewaard document dat past, ligt over de configuratie. Wat niet past, wordt geweigerd en blijft staan. */
  for (const [ref, d] of documenten) {
    const b = lees(ref);
    if (!b) continue;
    const fout = b.kapot ? 'onleesbaar' : past(b.waarde, standaard.get(ref));
    if (fout) { noteer('geweigerd', { ref, reden: fout }); continue; }
    vervang(d.waarde, b.waarde);
  }

  return { lees, schrijf, pas, velden, wis, journaal, wisJournaal, revisie, past, standaard: ref => structuredClone(standaard.get(ref)), beschikbaar: !!opslag };
})();
