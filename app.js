/* NorthernLAND agent portal */
{
const D = window.NL, T = window.NLT, T2 = window.NLT2 || {};
const LANGS = ['ru', 'en', 'tr', 'pl', 'de'], KPL = [['ru', 'Русский'], ['en', 'English'], ['tr', 'Türkçe'], ['pl', 'Polski'], ['de', 'Deutsch']];
const store = {get(k, d){try {const v = localStorage.getItem(k); return v ? JSON.parse(v) : d} catch (e) {return d}}, set(k, v){try {localStorage.setItem(k, JSON.stringify(v))} catch (e) {}}};
/* currency of the offer: fx.js */
const FX = window.KPFX || {init(){}, box:() => '', attr:() => '', wa:s => s, on:() => false};
let LANG = store.get('nl-lang', 'ru'); if (!LANGS.includes(LANG)) LANG = 'ru';
const T3 = window.NLT3 || {}, LI = {ru:0, tr:1, pl:2, de:3};
const TL = (l, k, v) => {let s = l !== 'en' && T3[k] ? T3[k][LI[l]] || k : l === 'en' ? k : l === 'pl' || l === 'de' ? ((T2[k] || [])[l === 'pl' ? 0 : 1] || k) : ((T[k] || [])[l === 'ru' ? 0 : 1] || k); if (v) for (const x in v) s = s.split('{' + x + '}').join(v[x]); return s};
const t = (k, v) => TL(LANG, k, v);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const money = v => (v < 0 ? '−' : '') + '£' + Math.round(Math.abs(v)).toLocaleString('en-GB');
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const PBY = {}; D.projects.forEach(p => {PBY[p.id] = p; p.units = D.units.filter(u => u.pid === p.id)});
const UBY = {}; D.units.forEach(u => UBY[u.id] = u);
const img = (k, th) => 'img/' + k + (th ? '-t' : '') + '.jpg';
const MON = {en:['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], ru:['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'], tr:['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'], pl:['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'], de:['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez']};
const MONF = {en:['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], ru:['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'], tr:['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'], pl:['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'], de:['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']};
const today = () => {const d = new Date(); d.setHours(0, 0, 0, 0); return d};
const parseD = s => {const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d)};
const addM = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), 28));
const fdate = (d, l = LANG) => d.getDate() + ' ' + MON[l][d.getMonth()] + ' ' + d.getFullYear();
const mY = (d, l = LANG) => MON[l][d.getMonth()] + ' ' + d.getFullYear();
const mYF = (d, l = LANG) => MONF[l][d.getMonth()] + ' ' + d.getFullYear();
const UPD = parseD(D.company.updated);

/* ---------- unit labels ---------- */
const typeL = (u, l = LANG) => {
  let s = u.t;
  if (s === 'Studio' || s === 'Shop') s = TL(l, s);
  else if (s.startsWith('Loft ')) s = TL(l, 'Loft') + ' ' + s.slice(5);
  else if (s.endsWith(' PH')) s = s.slice(0, -3) + ' ' + TL(l, 'Penthouse');
  if (u.pid === 'cdm' && u.b === 'VILLA' || u.pid === 'catal' || u.pid === 'esv') s = TL(l, 'Villa') + ' ' + s;
  if (u.a) s += ' · ' + TL(l, u.a);
  return s;
};
const DIRS = {N:1, S:1, E:1, W:1};
const DIRW = {ru:{N:'север', S:'юг', E:'восток', W:'запад'}, tr:{N:'kuzey', S:'güney', E:'doğu', W:'batı'}, pl:{N:'północ', S:'południe', E:'wschód', W:'zachód'}, de:{N:'Nord', S:'Süd', E:'Ost', W:'West'}};
const dirL = (d, l = LANG) => !d ? '—' : l === 'en' ? d : d.split(/,\s*/).map(x => x.length === 1 && DIRW[l] ? DIRW[l][x] : x.split('').map(c => DIRS[c] ? TL(l, c) : c).join(l === 'ru' ? '-' : '')).join(', ');
const unitName = (u, l = LANG) => {
  if (u.pid === 'gs') return TL(l, 'Flat') + ' ' + u.id.slice(3);
  if (u.b === 'VILLA' || u.pid === 'catal' || u.pid === 'esv') return TL(l, 'Villa') + ' №' + u.n;
  if (u.b === 'Commercial') return TL(l, 'Commercial') + ' №' + u.n;
  return TL(l, 'Block') + ' ' + u.b + ' · ' + (l === 'de' ? TL(l, 'Floor') : TL(l, 'Floor').toLowerCase()) + ' ' + u.f + ' · №' + u.n;
};
const area = u => u.tot ? u.tot + ' m²' : '—';
const keysDate = u => {const k = PBY[u.pid].keys[u.ph || '']; return k ? parseD(k) : null};
const handover = (u, l = LANG) => {const p = PBY[u.pid]; if (p.stage === 'resale') return TL(l, 'Resale · ready'); const k = keysDate(u); return k ? mYF(k, l) + (u.ph ? ' · ' + TL(l, 'Phase {p}', {p:u.ph.slice(1)}) : '') : TL(l, 'On request')};
const tinfo = u => {const p = PBY[u.pid]; return p.types[u.t + '|' + u.a] || p.types[u.t] || {}};
const stageL = (p, l = LANG) => TL(l, p.stage === 'offplan' ? 'Off-plan' : p.stage === 'resale' ? 'Resale · ready' : 'Under construction');
let STATUS = store.get('nl-status', {});
const stOf = u => STATUS[u.id] || 'a', live = u => stOf(u) !== 's';
const avail = p => p.units.filter(live);
const minP = arr => arr.length ? Math.min(...arr.map(u => u.p)) : 0;

/* ---------- plans & offers ---------- */
const rgRate = u => {const p = PBY[u.pid]; return p.rg[u.t] || 0};
const c45 = u => u.pid === 'blu' && ((u.t === '1+1' && /W/.test(u.d)) || (u.t === '2+1' && (u.b === '4' || u.b === '5') && u.d === 'NW'));
function plansFor(u){
  const p = PBY[u.pid], out = [];
  if (u.t !== 'Shop') for (const c of p.camps) {
    const C = D.campaigns[c]; if (C.only === 'c45' && !c45(u)) continue;
    for (const x of C.plans) {
      const pl = {...x, camp:c, post:typeof x.post === 'object' ? x.post[u.pid] || 0 : x.post || 0, postN:x.postN || 0};
      if (pl.rgY && !pl.rgR) {const r = rgRate(u); if (!r) continue; pl.rgR = r}
      out.push(pl);
    }
  }
  if (!out.length) out.push({id:'list', camp:'', down:100, disc:0, post:0, postN:0});
  return out;
}
const CUSTOM0 = u => ({id:'custom', camp:'', down:35, disc:0, n:keysDate(u) ? 0 : 12, post:0, postN:0});
const findPlan = (u, id, custom) => id === 'custom' ? {...CUSTOM0(u), ...(custom || {}), id:'custom'} : plansFor(u).find(x => x.id === id) || plansFor(u)[0];
const campTitle = (pl, l = LANG) => pl.camp ? D.campaigns[pl.camp].title[l] : TL(l, pl.id === 'custom' ? 'Custom plan' : 'List price, 100% payment');
function planName(pl, l = LANG){
  const a = [pl.down >= 100 ? TL(l, '100% payment') : pl.down + '% ' + TL(l, 'down')];
  if (pl.disc) a.push('−' + pl.disc + '%');
  if (pl.ded) a.push('−' + pl.ded + '% ' + TL(l, 'at keys'));
  if (pl.post) a.push(TL(l, '{p}% over {n} months after keys', {p:pl.post, n:pl.postN}));
  if (pl.furn) a.push(TL(l, 'Full furniture'));
  if (pl.rgY) a.push(TL(l, '{y}y rental guarantee {r}%', {y:pl.rgY, r:pl.rgR}));
  else if (pl.mng) a.push(TL(l, 'management {y} yrs', {y:pl.mng}));
  return a.join(' · ');
}
function schedule(u, pl){
  const price = u.p, fin = price * (1 - (pl.disc || 0) / 100), st = today(), kd = keysDate(u);
  const post = pl.post || 0, downA = fin * pl.down / 100, dedA = fin * (pl.ded || 0) / 100, postA = fin * post / 100;
  let midA = Math.max(0, fin * (100 - pl.down - post) / 100 - dedA);
  let n = 0; if (kd) {while (addM(st, n + 1) <= kd) n++} else n = +pl.n || 0;
  const rows = [{d:st, a:downA, g:pl.down >= 100 ? 'f' : 'd'}];
  let keysA = 0;
  if (midA > .5) {if (n >= 1) for (let i = 1; i <= n; i++) rows.push({d:addM(st, i), a:midA / n, g:'m'}); else keysA = midA}
  const kdate = kd ? (kd < st ? st : kd) : n ? addM(st, n) : st;
  if (keysA > .5) rows.push({d:kdate, a:keysA, g:'k'});
  if (dedA > .5) rows.push({d:kdate, a:-dedA, g:'x'});
  const pn = pl.postN || 12;
  if (postA > .5) for (let i = 1; i <= pn; i++) rows.push({d:addM(kdate, i), a:postA / pn, g:'p'});
  const rgA = pl.rgY ? fin * pl.rgR / 100 * pl.rgY : 0;
  return {price, fin, downA, midA:n >= 1 ? midA : 0, n, keysA, dedA, postA, postM:postA > .5 ? postA / pn : 0, monthly:n >= 1 && midA > .5 ? midA / n : 0, rgA, pay:fin - dedA, benefit:price - fin + dedA + rgA, kdate, rows};
}
function compress(s, l = LANG){
  const out = [];
  for (const r of s.rows) {
    const last = out[out.length - 1];
    if ((r.g === 'm' || r.g === 'p') && last && last.g === r.g) {last.cnt++; last.to = r.d; last.sum += r.a; continue}
    out.push({...r, cnt:1, from:r.d, to:r.d, sum:r.a});
  }
  return out.map(r => {
    if (r.g === 'm' || r.g === 'p') return r.cnt === 1 ? {d:fdate(r.from, l), t:TL(l, 'Instalment'), a:r.sum, g:r.g} : {d:mY(r.from, l) + ' – ' + mY(r.to, l), t:TL(l, r.g === 'm' ? '{n} monthly instalments of' : '{n} monthly payments after handover of', {n:r.cnt}) + ' ' + money(r.a), a:r.sum, g:r.g};
    return {d:fdate(r.d, l), t:TL(l, r.g === 'f' ? 'Full payment on signing' : r.g === 'd' ? 'Down payment on signing' : r.g === 'k' ? 'On handover (keys)' : 'Deduction at handover'), a:r.a, g:r.g};
  });
}
/* buyer's extra costs on top of the price: VAT 5% (new builds), stamp duty 0.5%, title deed 4% for a foreign buyer's first property (5.5% second, reduced Land Registry rate until 05.01.2027), lawyer from £2,000 */
const TITLE = {a:4, b:5.5, d:'05.01.2027'};
const costs = (u, price) => {const p = PBY[u.pid]; return [p && p.stage === 'resale' ? null : {k:'VAT', pct:5, w:'before key handover'}, {k:'Stamp duty', pct:0.5, w:'within 21 days of signing the contract'}, {k:'Title deed transfer', pct:TITLE.a, w:'on transfer, at the rate in force on that date'}, {k:'Lawyer', gbp:2000, w:'before signing the contract'}].filter(Boolean).map(c => ({...c, amt:c.pct ? Math.round(price * c.pct / 100) : c.gbp}))};
const pctL = (v, l = LANG) => {v = String(v).replace('.', l === 'en' ? '.' : ','); return l === 'tr' ? '%' + v : v + '%'};
const costsNote = (l = LANG) => TL(l, 'Approximate, from the contract price. Title deed: {a}% for a first property, {b}% for a second (reduced rate until {d}); paid at the rate in force on the transfer date.', {a:pctL(TITLE.a, l).replace('%', ''), b:pctL(TITLE.b, l).replace('%', ''), d:TITLE.d});
function costsHTML(u, price){const cs = costs(u, price), tot = cs.reduce((a, c) => a + c.amt, 0);
  return '<section class="bcost"><h3>' + t("Buyer's additional costs") + ' <b>≈ ' + money(tot) + '</b></h3>' + cs.map(c => '<div class="bc-r"><div><b>' + esc(t(c.k)) + '</b><small>' + esc(t(c.w)) + '</small></div><em>' + (c.pct ? pctL(c.pct) : esc(t('from {s}', {s:money(c.gbp)}))) + '</em><strong>' + money(c.amt) + '</strong></div>').join('') + '<div class="bc-t"><span>' + t('Price + costs') + '</span><b>' + money(price + tot) + '</b></div><p class="muted">' + esc(costsNote()) + '</p></section>'}
const extras = (pl, s, l = LANG) => [pl.furn ? TL(l, 'Full furniture included') : '', pl.rgY ? TL(l, '{y}-year rental guarantee {r}% a year', {y:pl.rgY, r:pl.rgR}) : '', pl.ded ? TL(l, '{p}% deducted from instalments at handover', {p:pl.ded}) : '', pl.mng ? TL(l, 'NorthernLAND manages the property for {y} years after keys', {y:pl.mng}) : ''].filter(Boolean);
function compare(u){
  const rows = plansFor(u).map(pl => ({pl, s:schedule(u, pl)}));
  const best = Math.max(...rows.map(r => r.s.benefit)), minDown = Math.min(...rows.map(r => r.s.downA)), maxPost = Math.max(...rows.map(r => r.pl.post || 0));
  rows.forEach(r => {r.tags = []; if (rows.length > 1 && r.s.benefit === best && best > 0) r.tags.push('Best benefit'); if (rows.length > 1 && r.pl.post && r.pl.post === maxPost && r.s.downA === minDown) r.tags.push('Longest plan')});
  return rows;
}
const H = {costs, pctL, costsNote, D, PBY, UBY, TL, money, img, typeL, dirL, unitName, area, handover, tinfo, plansFor, findPlan, campTitle, planName, schedule, compress, extras, compare, fdate, mYF, today, UPD, stageL, keysDate};
window.NLH = H;

/* ---------- state ---------- */
let OFFER = store.get('nl-offer', {items:[], client:'', phone:'', lang:'ru', note:'', sec:{plan:1, ints:1, sched:1, cmp:1, about:1}});
OFFER.items = OFFER.items.filter(i => i && i.id);
let AGENT = store.get('nl-agent', {name:'', phone:'', agency:''});
const saveOffer = () => {store.set('nl-offer', OFFER); badge()};
const saveDraft = () => {if (OFFER.status === 'sent') OFFER.status = 'draft'; saveOffer()};
const inOffer = u => OFFER.items.some(i => i.id === u.id);
let FIND = {p:'all', t:'all', b:'all', a:'all', max:0, q:'', sort:'pa', lim:60};
let PF = {}; // per project filters

/* ---------- icons ---------- */
const I = {
  wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1.2-1.2 2 1-.4 1.6c-3.6.4-8-4-7.6-7.6L10.3 7l1 2z"/>',
  doc:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>', plus:'<path d="M12 5v14M5 12h14"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
  dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>', copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  l:'<path d="M15 5l-7 7 7 7"/>', r:'<path d="M9 5l7 7-7 7"/>', gift:'<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1"/>', key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>', user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
};
const ic = k => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[k] + '</svg>';

/* ---------- shell ---------- */
const view = $('#view');
function badge(){const b = $('#kpn'); b.textContent = OFFER.items.length; b.hidden = !OFFER.items.length}
function setLang(l){LANG = l; store.set('nl-lang', l); document.documentElement.lang = l; $$('[data-t]').forEach(e => e.textContent = t(e.dataset.t)); $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l)); $('#upd').textContent = t('Price list updated {d}', {d:fdate(UPD)}); $('#fwa').textContent = t('Ask on WhatsApp') + ' · ' + D.company.phones[0]; $('#fwa').href = 'https://wa.me/' + D.company.wa; route()}
$('.lang').innerHTML = LANGS.map(l => '<button data-l="' + l + '">' + l.toUpperCase() + '</button>').join('');
$$('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));

function route(){
  const h = location.hash.slice(1);
  document.body.classList.toggle('out', !ME || h === 'admin');
  if (h === 'admin') {if (dlg.open) dlg.close(); document.title = 'NorthernLAND · ' + t('Admin panel'); renderAdmin(); return}
  if (!ME) {if (dlg.open) dlg.close(); document.title = 'NorthernLAND · ' + t('Agent portal'); renderGate(); return}
  if (h === 'login') {location.hash = ''; return}
  $$('nav.top a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h || (h.startsWith('p-') && a.getAttribute('href') === '#')));
  if (h.startsWith('p-') && PBY[h.slice(2)]) renderProject(PBY[h.slice(2)]);
  else if (h === 'find') renderFind();
  else if (h === 'offers') renderOffers();
  else if (h === 'kp') renderKP();
  else if (h === 'me') renderMe();
  else renderHome();
  document.title = 'NorthernLAND · ' + t('Agent portal');
}
window.addEventListener('hashchange', () => {route(); window.scrollTo(0, 0)});

/* ---------- home ---------- */
function projCard(p){
  const a = avail(p), types = [...new Set(a.map(u => u.t.replace(' PH', '')))];
  const k = p.keys && Object.values(p.keys).length ? Object.values(p.keys).map(x => mY(parseD(x))).join(' / ') : stageL(p);
  return '<a class="pcard" href="#p-' + p.id + '"><div class="pimg"><img src="' + img(p.hero, 1) + '" alt="" loading="lazy"><span class="stage">' + esc(stageL(p)) + '</span></div><div class="pbody"><h3>' + esc(p.name) + '</h3><p class="place">' + ic('pin') + esc(p.place[LANG]) + '</p><p class="lead">' + esc(p.lead[LANG]) + '</p><dl><div><dt>' + t('Available units') + '</dt><dd>' + a.length + '</dd></div><div><dt>' + t('From') + '</dt><dd>' + money(minP(a)) + '</dd></div><div><dt>' + t('Keys') + '</dt><dd>' + esc(k) + '</dd></div></dl><p class="types">' + types.map(x => '<span>' + esc(x === 'Studio' ? t('Studio') : x === 'Shop' ? t('Shop') : x) + '</span>').join('') + '</p></div></a>';
}
function renderHome(){
  const all = D.units.filter(live), best = Math.max(...Object.values(D.campaigns).flatMap(c => c.plans.map(x => x.disc || 0)));
  view.innerHTML = '<section class="hero" style="--bg:url(' + img('blu-hero') + ')"><div class="in"><p class="kick">' + t('Agent portal') + ' · NorthernLAND</p><h1>' + t('Build a commercial offer in a minute') + '</h1><p class="sub">' + t('Pick a unit, compare every developer campaign, and send the client a branded PDF with renders, layout and the full payment schedule straight to WhatsApp.') + '</p><p class="cta"><a class="btn gold" href="#find">' + t('Open the catalogue') + '</a><a class="btn ghost" href="#offers">' + t('See current offers') + '</a></p></div>' +
    '<div class="stats"><div><b>' + all.length + '</b><span>' + t('Available units') + '</span></div><div><b>' + D.projects.length + '</b><span>' + t('Projects') + '</span></div><div><b>' + money(minP(all)) + '</b><span>' + t('From') + '</span></div><div><b>−' + best + '%</b><span>' + t('Offers') + '</span></div></div></section>' +
    '<section class="band"><div class="wrap"><div class="h2row"><h2>' + t('Projects') + '</h2><p class="muted">' + t('Price list updated {d}', {d:fdate(UPD)}) + ' · ' + t('Updated weekly from the developer\'s Drive') + '</p></div><div class="pgrid">' + D.projects.map(projCard).join('') + '</div></div></section>' +
    '<section class="band teal"><div class="wrap"><h2>' + t('How it works') + '</h2><ol class="steps"><li><b>1</b><span>' + t('Pick a unit from the live price list') + '</span></li><li><b>2</b><span>' + t('Compare campaigns and pick the best') + '</span></li><li><b>3</b><span>' + t('Send a branded PDF to WhatsApp') + '</span></li></ol></div></section>';
}

/* ---------- unit table ---------- */
function unitRows(list, showP){
  return list.map(u => {const best = bestOf(u); return '<tr data-u="' + esc(u.id) + '" tabindex="0">' + (showP ? '<td class="hm">' + esc(PBY[u.pid].name) + '</td>' : '') + '<td class="tc"><b>' + esc(typeL(u)) + '</b><small>' + esc(u.id) + '</small><small class="meta">' + esc((showP ? PBY[u.pid].name + ' · ' : '') + unitName(u) + ' · ' + dirL(u.d) + ' · ' + area(u)) + '</small></td><td class="hm">' + esc(u.b) + '</td><td class="hm">' + u.f + '</td><td class="hm">' + esc(dirL(u.d)) + '</td><td class="hm">' + area(u) + '</td><td class="num">' + money(u.p) + (best ? '<small class="ben">' + t('Benefit') + ' ' + money(best) + '</small>' : '') + '</td><td class="act">' + (stOf(u) === 'r' && !inOffer(u) ? '<span class="stag r">' + t('Reserved') + '</span>' : '<button class="mini' + (inOffer(u) ? ' on' : '') + '" data-add="' + esc(u.id) + '">' + (inOffer(u) ? t('In offer') : t('Add to offer')) + '</button>') + '</td></tr>'}).join('');
}
const BEST = {};
function bestOf(u){if (!(u.id in BEST)) BEST[u.id] = Math.max(0, ...plansFor(u).map(pl => schedule(u, pl).benefit)); return BEST[u.id]}
function table(list, showP, lim){
  const head = (showP ? '<th class="hm">' + t('Project') + '</th>' : '') + '<th>' + t('Type') + '</th><th class="hm">' + t('Block') + '</th><th class="hm">' + t('Floor') + '</th><th class="hm">' + t('Facing') + '</th><th class="hm">' + t('Area') + '</th><th class="num">' + t('Price') + '</th><th></th>';
  return '<div class="tw"><table class="units"><thead><tr>' + head + '</tr></thead><tbody>' + unitRows(list.slice(0, lim), showP) + '</tbody></table></div>' + (list.length > lim ? '<p class="more"><button class="btn line" data-more>' + t('Show more') + ' (' + (list.length - lim) + ')</button></p>' : '');
}
function bindTable(root, onMore){
  $$('tr[data-u]', root).forEach(tr => {tr.onclick = e => {if (e.target.closest('[data-add]')) return; openUnit(UBY[tr.dataset.u])}; tr.onkeydown = e => {if (e.key === 'Enter') openUnit(UBY[tr.dataset.u])}});
  $$('[data-add]', root).forEach(b => b.onclick = () => {const u = UBY[b.dataset.add]; toggleOffer(u); b.classList.toggle('on', inOffer(u)); b.textContent = inOffer(u) ? t('In offer') : t('Add to offer')});
  const m = $('[data-more]', root); if (m) m.onclick = onMore;
}
function toggleOffer(u, plan){
  const i = OFFER.items.findIndex(x => x.id === u.id);
  if (i < 0 && stOf(u) !== 'a') {toast(t('This unit is {s}: it cannot be added to an offer.', {s:t(stOf(u) === 'r' ? 'Reserved' : 'Sold').toLowerCase()}), 3500); return}
  if (i >= 0 && !plan) OFFER.items.splice(i, 1);
  else if (i >= 0) OFFER.items[i].pl = plan;
  else {const c = compare(u), b = c.find(r => r.tags.includes('Best benefit')) || c[0]; OFFER.items.push({id:u.id, pl:plan || {id:b.pl.id}})}
  saveDraft(); toast(inOffer(u) ? t('In offer') : t('Remove'));
}
function sorter(k){return {pa:(a, b) => a.p - b.p, pd:(a, b) => b.p - a.p, ad:(a, b) => b.tot - a.tot, fd:(a, b) => b.f - a.f}[k]}
const opt = (v, lab, cur) => '<option value="' + esc(v) + '"' + (String(cur) === String(v) ? ' selected' : '') + '>' + esc(lab) + '</option>';
const tlab = x => x === 'Studio' || x === 'Shop' ? t(x) : x.startsWith('Loft ') ? t('Loft') + ' ' + x.slice(5) : x.endsWith(' PH') ? x.slice(0, -3) + ' ' + t('Penthouse') : x;
const TORD = x => ['Studio', '1+1', 'Loft 1+1', '2+1', 'Loft 2+1', '3+1', '3+1 PH', '4+1', '4+1 PH', '5+1', 'Shop'].indexOf(x);

/* ---------- project ---------- */
function renderProject(p){
  const a = avail(p), f = PF[p.id] || (PF[p.id] = {t:'all', b:'all', a:'all', sort:'pa', lim:40});
  const types = [...new Set(a.map(u => u.t))].sort((x, y) => TORD(x) - TORD(y)), blocks = [...new Set(a.map(u => u.b))].sort((x, y) => (+x || 999) - (+y || 999) || x.localeCompare(y)), attrs = [...new Set(a.map(u => u.a).filter(Boolean))];
  const keys = Object.entries(p.keys || {});
  const fig = [[t('Available units'), a.length], [t('From'), money(minP(a))], [t('Keys'), keys.length ? keys.map(([k, v]) => (k ? k.replace('P', t('Phase {p}', {p:''}).trim() + ' ') + ': ' : '') + mY(parseD(v))).join(' · ') : stageL(p)], [t('Type'), types.map(tlab).join(', ')]];
  const tcards = types.map(x => {const us = a.filter(u => u.t === x), u0 = us[0], ti = tinfo(u0), pic = ti.plan || (ti.ints || [])[0] || p.hero, ar = us.map(u => u.tot).filter(Boolean);
    return '<button class="tcard" data-type="' + esc(x) + '"><span class="timg' + (ti.plan ? ' plan' : '') + '"><img src="' + img(pic, 1) + '" alt="" loading="lazy"></span><b>' + esc(tlab(x)) + '</b><span>' + us.length + ' ' + t('available') + (ar.length ? ' · ' + Math.min(...ar) + (Math.max(...ar) > Math.min(...ar) ? '–' + Math.max(...ar) : '') + ' m²' : '') + '</span><em>' + t('From') + ' ' + money(minP(us)) + '</em></button>'}).join('');
  let list = a.filter(u => (f.t === 'all' || u.t === f.t) && (f.b === 'all' || u.b === f.b) && (f.a === 'all' || u.a === f.a)).sort(sorter(f.sort));
  const camps = p.camps.map(c => D.campaigns[c]);
  view.innerHTML = '<section class="phero" style="--bg:url(' + img(p.hero) + ')"><div class="in"><p class="kick"><a href="#">' + t('Projects') + '</a> / ' + esc(stageL(p)) + '</p><h1>' + esc(p.name) + '</h1><p class="place">' + ic('pin') + esc(p.place[LANG]) + '</p><p class="sub">' + esc(p.lead[LANG]) + '</p><p class="cta">' + (p.tour ? '<a class="btn gold" href="' + p.tour + '" target="_blank" rel="noopener">' + t('Virtual tour 360°') + ' ' + ic('ext') + '</a>' : '') + '<a class="btn ghost" href="#avail">' + t('Availability') + '</a></p></div></section>' +
    '<section class="figs"><div class="wrap">' + fig.map(x => '<div><span>' + esc(x[0]) + '</span><b>' + esc(x[1]) + '</b></div>').join('') + '</div></section>' +
    '<section class="band"><div class="wrap two"><div><h2>' + t('Overview') + '</h2><p class="desc">' + esc(p.desc[LANG]) + '</p><ul class="facts">' + p.facts.map(x => '<li>' + esc(x[LANG]) + '</li>').join('') + '</ul></div><div><h3>' + t('Amenities') + '</h3><p class="chips">' + p.amen.map(x => '<span>' + esc(t(x)) + '</span>').join('') + '</p>' + (camps.length ? '<h3>' + t('Offers') + '</h3><div class="campmini">' + camps.map(c => '<a href="#offers"><b>' + esc(c.title[LANG]) + '</b><span>' + c.plans.map(x => x.disc ? '−' + x.disc + '%' : (x.post ? '+' + x.postN + ' ' + t('months') : '')).filter(Boolean).join(' · ') + '</span></a>').join('') + '</div>' : '') + '</div></div></section>' +
    '<section class="band dark"><div class="wrap"><div class="h2row"><h2>' + t('Gallery') + '</h2><p class="nav2"><button class="ib" data-g="-1" aria-label="prev">' + ic('l') + '</button><button class="ib" data-g="1" aria-label="next">' + ic('r') + '</button></p></div><div class="gal" tabindex="0">' + [...p.gallery, ...(p.progress || [])].map(k => '<figure><img src="' + img(k) + '" alt="" loading="lazy">' + ((p.progress || []).includes(k) ? '<figcaption>' + t('Construction progress') + '</figcaption>' : '') + '</figure>').join('') + '</div></div></section>' +
    '<section class="band"><div class="wrap"><h2>' + t('Layouts') + '</h2><div class="tgrid">' + tcards + '</div></div></section>' +
    '<section class="band ivory" id="avail"><div class="wrap"><div class="h2row"><h2>' + t('Availability') + '</h2><p class="muted">' + t('Price list updated {d}', {d:fdate(UPD)}) + (p.stage === 'resale' ? ' · ' + t('Resale prices are set by owners.') : '') + '</p></div>' +
    '<div class="filters"><label>' + t('Type') + '<select id="pf-t">' + opt('all', t('All'), f.t) + types.map(x => opt(x, tlab(x), f.t)).join('') + '</select></label>' + (blocks.length > 1 ? '<label>' + t('Block') + '<select id="pf-b">' + opt('all', t('All'), f.b) + blocks.map(x => opt(x, x === 'Commercial' ? t('Commercial') : x, f.b)).join('') + '</select></label>' : '') + (attrs.length ? '<label>' + t('Feature') + '<select id="pf-a">' + opt('all', t('All'), f.a) + attrs.map(x => opt(x, t(x), f.a)).join('') + '</select></label>' : '') + '<label>' + t('Sort') + '<select id="pf-s">' + [['pa', 'Price ↑'], ['pd', 'Price ↓'], ['ad', 'Area ↓'], ['fd', 'Floor ↓']].map(([v, l]) => opt(v, t(l), f.sort)).join('') + '</select></label><span class="count">' + t('{n} units found', {n:list.length}) + '</span></div><div id="ptab">' + table(list, 0, f.lim) + '</div></div></section>' +
    '<section class="band"><div class="wrap two"><div><h2>' + t('Location') + '</h2><p class="place big">' + ic('pin') + esc(p.place[LANG]) + '</p><p class="muted">' + t('Driving time, minutes') + '</p><ul class="near">' + p.near.map(([n, m]) => '<li><span>' + esc(t(n)) + '</span><b>' + m + ' ' + t('min') + '</b></li>').join('') + '</ul><p class="cta"><a class="btn line" href="' + p.maps + '" target="_blank" rel="noopener">' + ic('pin') + ' ' + t('Open in Google Maps') + '</a></p></div><figure class="map"><img src="' + img(p.site || 'map-cyprus') + '" alt="" loading="lazy"><figcaption>' + (p.site ? esc(p.name) : t('All NorthernLAND projects on the map of Cyprus')) + '</figcaption></figure></div></section>';
  const re = () => renderProject(p);
  [['#pf-t', 't'], ['#pf-b', 'b'], ['#pf-a', 'a'], ['#pf-s', 'sort']].forEach(([s, k]) => {const e = $(s); if (e) e.onchange = () => {f[k] = e.value; f.lim = 40; const y = scrollY; re(); scrollTo(0, y)}});
  $$('.tcard').forEach(b => b.onclick = () => {f.t = b.dataset.type; f.lim = 40; re(); $('#avail').scrollIntoView()});
  bindTable($('#ptab'), () => {f.lim += 80; const y = scrollY; re(); scrollTo(0, y)});
  const g = $('.gal'); $$('[data-g]').forEach(b => b.onclick = () => g.scrollBy({left:+b.dataset.g * g.clientWidth * .8, behavior:'smooth'}));
  g.onkeydown = e => {if (e.key === 'ArrowRight') g.scrollBy({left:g.clientWidth * .8, behavior:'smooth'}); if (e.key === 'ArrowLeft') g.scrollBy({left:-g.clientWidth * .8, behavior:'smooth'})};
}

/* ---------- finder ---------- */
function renderFind(){
  const f = FIND, all = D.units.filter(live);
  const pool = all.filter(u => f.p === 'all' || u.pid === f.p);
  const types = [...new Set(pool.map(u => u.t))].sort((x, y) => TORD(x) - TORD(y)), attrs = [...new Set(pool.map(u => u.a).filter(Boolean))];
  const q = f.q.trim().toUpperCase();
  const list = pool.filter(u => (f.t === 'all' || u.t === f.t) && (f.a === 'all' || u.a === f.a) && (!f.max || u.p <= f.max) && (!q || u.id.includes(q))).sort(sorter(f.sort));
  view.innerHTML = '<section class="band ivory top"><div class="wrap"><h1>' + t('Find a unit') + '</h1><p class="muted">' + t('Price list updated {d}', {d:fdate(UPD)}) + '</p><div class="filters"><label>' + t('Project') + '<select id="f-p">' + opt('all', t('All'), f.p) + D.projects.map(p => opt(p.id, p.name + ' (' + avail(p).length + ')', f.p)).join('') + '</select></label><label>' + t('Type') + '<select id="f-t">' + opt('all', t('All'), f.t) + types.map(x => opt(x, tlab(x), f.t)).join('') + '</select></label>' + (attrs.length ? '<label>' + t('Feature') + '<select id="f-a">' + opt('all', t('All'), f.a) + attrs.map(x => opt(x, t(x), f.a)).join('') + '</select></label>' : '') + '<label>' + t('Max price') + '<select id="f-m">' + opt(0, t('All'), f.max) + [150000, 175000, 200000, 250000, 300000, 400000, 600000, 1000000].map(v => opt(v, money(v), f.max)).join('') + '</select></label><label>' + t('Sort') + '<select id="f-s">' + [['pa', 'Price ↑'], ['pd', 'Price ↓'], ['ad', 'Area ↓'], ['fd', 'Floor ↓']].map(([v, l]) => opt(v, t(l), f.sort)).join('') + '</select></label><label>' + t('Search code') + '<input id="f-q" value="' + esc(f.q) + '" placeholder="BL-02-21" autocomplete="off"></label><span class="count">' + t('{n} units found', {n:list.length}) + '</span></div><div id="ftab">' + table(list, 1, f.lim) + '</div></div></section>';
  [['#f-p', 'p'], ['#f-t', 't'], ['#f-a', 'a'], ['#f-m', 'max'], ['#f-s', 'sort']].forEach(([s, k]) => {const e = $(s); if (e) e.onchange = () => {f[k] = k === 'max' ? +e.value : e.value; if (k === 'p') {f.t = 'all'; f.a = 'all'} f.lim = 60; renderFind()}});
  const qi = $('#f-q'); qi.oninput = () => {f.q = qi.value; clearTimeout(qi._t); qi._t = setTimeout(() => {renderFind(); const n = $('#f-q'); n.focus(); n.setSelectionRange(n.value.length, n.value.length)}, 250)};
  bindTable($('#ftab'), () => {f.lim += 120; const y = scrollY; renderFind(); scrollTo(0, y)});
}

/* ---------- offers ---------- */
let EX = {p:'blu', t:'1+1'};
function renderOffers(){
  const ps = D.projects.filter(p => p.camps.length);
  const p = PBY[EX.p], types = [...new Set(avail(p).filter(u => u.t !== 'Shop').map(u => u.t))].sort((x, y) => TORD(x) - TORD(y));
  if (!types.includes(EX.t)) EX.t = types[0];
  const pool = avail(p).filter(u => u.t === EX.t).sort((a, b) => a.p - b.p), u = pool.find(c45) && EX.t === '1+1' && EX.p === 'blu' ? pool.find(c45) : pool[0];
  const cmp = compare(u).sort((a, b) => b.s.benefit - a.s.benefit), mx = Math.max(...cmp.map(r => r.s.benefit), 1);
  const rule = c => c === 'gen' ? '<li>' + t('Studio and 1+1: 8% a year · 2+1: 7% a year') + ' (BLU) · ' + t('Studio and 1+1: 8% a year') + ' (Casa del Mare)</li>' : c.startsWith('rg') ? '<li>' + esc(D.company.rgTerms[LANG]) + '</li>' : c === 'c4' || c === 'c5' ? '<li>' + t('BLU 1+1 facing west and 2+1 north-west in blocks 4 and 5') + '</li>' : '';
  const cards = Object.entries(D.campaigns).map(([id, c]) => {const where = D.projects.filter(p => p.camps.includes(id)).map(p => p.name).join(', ');
    return '<article class="camp"><header><h3>' + esc(c.title[LANG]) + '</h3><span>' + esc(where) + '</span></header><ul class="opts">' + c.plans.map(x => {const pl = {...x, post:typeof x.post === 'object' ? x.post.blu + '/' + x.post.cdm : x.post || 0}; return '<li><b>' + (x.disc ? '−' + x.disc + '%' : x.post ? (typeof x.post === 'object' ? x.post.blu + '–' + x.post.cdm : x.post) + '%' : '') + '</b><span>' + esc(planName({...x, post:typeof x.post === 'object' ? x.post.blu : x.post || 0, rgR:x.rgR || '7–8'})) + '</span></li>'}).join('') + '</ul><ul class="cond">' + rule(id) + (c.only ? '<li>' + t('Eligible units only') + '</li>' : '') + '</ul></article>'}).join('');
  view.innerHTML = '<section class="band teal top"><div class="wrap"><h1>' + t('Offers') + '</h1><p class="sub">' + t('Campaigns from the developer\'s Offers folder, October 2026. Confirm eligibility with NorthernLAND sales before signing.') + '</p></div></section>' +
    '<section class="band"><div class="wrap"><div class="h2row"><h2>' + t('Benefit on this unit by option') + '</h2></div><div class="filters"><label>' + t('Project') + '<select id="e-p">' + ps.map(x => opt(x.id, x.name, EX.p)).join('') + '</select></label><label>' + t('Type') + '<select id="e-t">' + types.map(x => opt(x, tlab(x), EX.t)).join('') + '</select></label><span class="count">' + t('Example unit') + ': <b>' + esc(typeL(u)) + '</b> · ' + esc(unitName(u)) + ' · ' + money(u.p) + ' <button class="btn line sm" id="e-open">' + t('Open calculator') + '</button></span></div>' +
    '<div class="bars">' + cmp.map(r => '<div class="obar"><span class="lab"><b>' + esc(campTitle(r.pl)) + '</b><small>' + esc(planName(r.pl)) + '</small></span><span class="trk"><i style="width:' + (r.s.benefit / mx * 100).toFixed(1) + '%"></i></span><span class="val">' + money(r.s.benefit) + (r.pl.furn ? ' <em>' + ic('gift') + '</em>' : '') + '</span></div>').join('') + '</div><p class="muted small">' + t('Benefit') + ' = ' + t('Saving on price').toLowerCase() + ' + ' + t('Deduction at handover').toLowerCase() + ' + ' + t('Rental income {y} yrs', {y:'N'}).toLowerCase() + '. ' + ic('gift') + ' ' + t('Full furniture included') + '.</p></div></section>' +
    '<section class="band ivory"><div class="wrap"><div class="campgrid">' + cards + '</div></div></section>';
  $('#e-p').onchange = e => {EX.p = e.target.value; renderOffers()}; $('#e-t').onchange = e => {EX.t = e.target.value; renderOffers()};
  $('#e-open').onclick = () => openUnit(u);
}

/* ---------- unit modal + calculator ---------- */
const dlg = $('#dlg');
let CAL = null;
function openUnit(u){
  const it = OFFER.items.find(i => i.id === u.id);
  CAL = {u, sel:it ? it.pl.id : null, custom:it && it.pl.id === 'custom' ? it.pl : CUSTOM0(u)};
  if (!CAL.sel) {const c = compare(u); CAL.sel = (c.find(r => r.tags.includes('Best benefit')) || c[0]).pl.id}
  drawUnit(); if (!dlg.open) dlg.showModal(); $('.dbody', dlg).scrollTop = 0;
}
function drawUnit(){
  const u = CAL.u, p = PBY[u.pid], ti = tinfo(u), pics = [...(ti.ints || []), ...p.gallery.slice(0, 3)].filter((v, i, a) => a.indexOf(v) === i);
  const rows = compare(u), cur = CAL.sel === 'custom' ? {pl:findPlan(u, 'custom', CAL.custom)} : rows.find(r => r.pl.id === CAL.sel) || rows[0];
  const s = schedule(u, cur.pl), sp = [[t('Type'), typeL(u)], [t('Total area'), area(u)], [t('Net'), u.net ? u.net + ' m²' : '—'], [t('Balcony') + ' / ' + t('Terrace'), (u.bal || 0) + ' / ' + (u.ter || 0) + ' m²'], [t('Floor'), u.f], [t('Facing'), dirL(u.d)], [t('Handover'), handover(u)], [t('Unit code'), u.id + (u.deed ? ' · ' + t('Deed no.') + ' ' + u.deed : '')]];
  const sc = compress(s);
  const c = CAL.custom, kd = keysDate(u);
  $('.dbody', dlg).innerHTML = '<div class="uhead"><div><p class="kick">' + esc(p.name) + ' · ' + esc(p.place[LANG]) + '</p><h2>' + esc(typeL(u)) + '</h2><p class="muted">' + esc(unitName(u)) + '</p></div><div class="uprice"><b>' + money(u.p) + '</b><span>' + t('List price, 100% payment').split(',')[0] + '</span></div></div>' +
    '<div class="umedia"><div class="ugal">' + (ti.plan ? '<figure class="plan"><img src="' + img(ti.plan) + '" alt=""></figure>' : '') + pics.map(k => '<figure><img src="' + img(k) + '" alt="" loading="lazy"></figure>').join('') + '</div></div>' +
    '<dl class="specs">' + sp.map(x => '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>').join('') + '</dl>' +
    '<h3>' + t('Compare offers') + '</h3><div class="cmp" role="radiogroup">' + rows.map(r => {const on = r.pl.id === CAL.sel; return '<button class="opt' + (on ? ' on' : '') + '" role="radio" aria-checked="' + on + '" data-pl="' + r.pl.id + '"><span class="o1"><b>' + esc(campTitle(r.pl)) + '</b>' + r.tags.map(x => '<i class="tag">' + t(x) + '</i>').join('') + '<small>' + esc(planName(r.pl)) + '</small></span><span class="o2"><small>' + t('You pay') + '</small><b>' + money(r.s.pay) + '</b></span><span class="o3"><small>' + t('Benefit') + '</small><b class="gold">' + money(r.s.benefit) + '</b></span></button>'}).join('') +
    '<button class="opt' + (CAL.sel === 'custom' ? ' on' : '') + '" role="radio" aria-checked="' + (CAL.sel === 'custom') + '" data-pl="custom"><span class="o1"><b>' + t('Custom plan') + '</b><small>' + t('Custom plans and discounts need the developer\'s approval.') + '</small></span></button></div>' +
    (CAL.sel === 'custom' ? '<div class="custom"><label>' + t('Down payment') + ', %<input type="number" id="c-down" min="0" max="100" value="' + c.down + '"></label><label>' + t('Discount') + ', %<input type="number" id="c-disc" min="0" max="40" step="0.5" value="' + c.disc + '"></label>' + (kd ? '' : '<label>' + t('Instalments (months)') + '<input type="number" id="c-n" min="0" max="120" value="' + c.n + '"></label>') + '<label>' + t('Post-handover %') + '<input type="number" id="c-post" min="0" max="80" value="' + c.post + '"></label><label>' + t('Months after keys') + '<input type="number" id="c-pn" min="0" max="120" value="' + (c.postN || 0) + '"></label></div>' : '') +
    '<div class="res"><div class="kp4"><div><span>' + t('Price after discount') + '</span><b>' + money(s.fin) + '</b>' + (s.fin < s.price ? '<s>' + money(s.price) + '</s>' : '') + '</div><div><span>' + t('Down payment') + ' ' + cur.pl.down + '%</span><b>' + money(s.downA) + '</b></div><div><span>' + (s.monthly ? t('Monthly') + ' × ' + s.n : s.postM ? t('After keys') : t('On handover (keys)')) + '</span><b>' + money(s.monthly || s.postM || s.keysA) + '</b></div><div class="hl"><span>' + t('Your benefit') + '</span><b>' + money(s.benefit) + '</b></div></div>' +
    (extras(cur.pl, s).length || s.rgA ? '<ul class="ex">' + (s.fin < s.price ? '<li>' + t('Saving on price') + ': <b>' + money(s.price - s.fin) + '</b></li>' : '') + (s.dedA ? '<li>' + t('Deduction at handover') + ': <b>' + money(s.dedA) + '</b></li>' : '') + (s.rgA ? '<li>' + t('Rental income {y} yrs', {y:cur.pl.rgY}) + ': <b>' + money(s.rgA) + '</b></li>' : '') + extras(cur.pl, s).map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
    '<div class="tw"><table class="sched"><thead><tr><th>' + t('Date') + '</th><th>' + t('Payment') + '</th><th class="num">' + t('Amount') + '</th></tr></thead><tbody>' + sc.map(r => '<tr class="g' + r.g + '"><td>' + esc(r.d) + '</td><td>' + esc(r.t) + '</td><td class="num">' + money(r.a) + '</td></tr>').join('') + '<tr class="tot"><td></td><td>' + t('Total') + '</td><td class="num">' + money(s.pay) + '</td></tr></tbody></table></div></div>' + costsHTML(u, s.fin) +
    '<div class="uact">' + (stOf(u) !== 'a' && !inOffer(u) ? '<span class="stag ' + stOf(u) + '">' + t(stOf(u) === 'r' ? 'Reserved' : 'Sold') + '</span>' : '<button class="btn gold" id="u-add">' + ic('plus') + ' ' + t(inOffer(u) ? 'In offer' : 'Add the unit with this plan') + '</button>') + (inOffer(u) ? '<a class="btn wa" href="#kp" id="u-go">' + ic('wa') + ' ' + t('Go to offer') + '</a>' : '') + '</div>';
  $$('.opt', dlg).forEach(b => b.onclick = () => {CAL.sel = b.dataset.pl; const y = $('.dbody', dlg).scrollTop; drawUnit(); $('.dbody', dlg).scrollTop = y});
  [['#c-down', 'down'], ['#c-disc', 'disc'], ['#c-n', 'n'], ['#c-post', 'post'], ['#c-pn', 'postN']].forEach(([s, k]) => {const e = $(s, dlg); if (e) e.onchange = () => {let v = Math.max(0, +e.value || 0); c[k] = v; if (c.down + c.post > 100) c.post = 100 - c.down; if (c.post && !c.postN) c.postN = 12; const y = $('.dbody', dlg).scrollTop; drawUnit(); $('.dbody', dlg).scrollTop = y}});
  if ($('#u-add', dlg)) $('#u-add', dlg).onclick = () => {const pl = CAL.sel === 'custom' ? {...findPlan(u, 'custom', c)} : {id:CAL.sel}; toggleOffer(u, pl); drawUnit()};
  const go = $('#u-go', dlg); if (go) go.onclick = () => dlg.close();
}
$('#dlg-x').onclick = () => dlg.close();
dlg.addEventListener('close', () => {const h = location.hash.slice(1); if (h !== 'kp') route()});
dlg.addEventListener('click', e => {if (e.target === dlg) dlg.close()});

/* ---------- offer builder ---------- */
const itemPlan = it => {const u = UBY[it.id]; return u ? findPlan(u, it.pl.id, it.pl) : null};
function waText(l = OFFER.lang){
  const items = OFFER.items.map(it => ({u:UBY[it.id], pl:itemPlan(it)})).filter(x => x.u), many = items.length > 1, L = [];
  L.push('*' + TL(l, 'Commercial offer') + '*'); L.push('NorthernLAND · ' + TL(l, 'Northern Cyprus'));
  if (OFFER.client && OFFER.client.trim()) {L.push(''); L.push(TL(l, 'Hello, {n}!', {n:OFFER.client.trim().split(/\s+/)[0]}))}
  let total = 0;
  items.forEach(({u, pl}, i) => {const p = PBY[u.pid], sc = schedule(u, pl); total += sc.pay;
    L.push('');
    L.push((many ? (i + 1) + '. ' : '🏠 ') + '*' + p.name + ' · ' + typeL(u, l) + '*');
    L.push(unitName(u, l) + (u.tot ? ' · ' + u.tot + ' m²' : '') + (u.d ? ' · ' + dirL(u.d, l) : ''));
    L.push('📍 ' + p.place[l] + ' · 🔑 ' + TL(l, 'Handover') + ': ' + handover(u, l));
    L.push('');
    L.push('💷 ' + TL(l, 'Price') + ': ' + (sc.fin < sc.price ? '~' + money(sc.price) + '~ *' + money(sc.fin) + '*' + (pl.disc ? ' (−' + pl.disc + '%)' : '') : '*' + money(sc.fin) + '*'));
    L.push('💳 ' + campTitle(pl, l) + ':');
    compress(sc, l).forEach(r => L.push(/ – /.test(r.d) ? '• ' + r.t + ' (' + r.d + ')' : '• ' + r.t + ': ' + money(r.a) + ' — ' + r.d));
    if (sc.dedA > .5) L.push('• ' + TL(l, 'You pay') + ': *' + money(sc.pay) + '*');
    if (sc.benefit > .5) L.push('🎁 ' + TL(l, 'Your benefit') + ': *' + money(sc.benefit) + '*');
    extras(pl, sc, l).forEach(x => L.push('✓ ' + x));
    {const cs = costs(u, sc.fin), ct = cs.reduce((a, c) => a + c.amt, 0); L.push(''); L.push('🧾 ' + TL(l, "Buyer's costs") + ' ≈ *' + money(ct) + '*:'); cs.forEach(c => L.push('• ' + TL(l, c.k) + (c.pct ? ' ' + pctL(c.pct, l) : '') + ': ' + money(c.amt) + ' — ' + TL(l, c.w))); L.push(TL(l, 'Price + costs') + ': *' + money(sc.fin + ct) + '*')}
  });
  if (many) {L.push(''); L.push(TL(l, 'Total for the offer') + ': *' + money(total) + '*')}
  if (OFFER.note && OFFER.note.trim()) {L.push(''); L.push('💬 ' + OFFER.note.trim())}
  L.push(''); L.push('📎 ' + TL(l, 'Photos, layouts and the full payment schedule are in the PDF.'));
  if (AGENT.name) {L.push(''); L.push(TL(l, 'Your agent') + ': *' + AGENT.name + '*' + (AGENT.agency ? ', ' + AGENT.agency : '')); if (AGENT.phone) L.push('📞 ' + AGENT.phone)}
  return FX.wa(L.join('\n'), OFFER, {main:x => /^💷/.test(x) || x.startsWith(TL(l, 'Total for the offer'))});
}
const waLink = () => 'https://wa.me/' + (OFFER.phone || '').replace(/\D/g, '') + '?text=' + encodeURIComponent(waText());
function renderKP(){
  const its = OFFER.items, sec = OFFER.sec;
  const itemHTML = its.map((it, i) => {const u = UBY[it.id]; if (!u) return '<li class="kit gone"><span>' + esc(it.id) + ' — ' + t('No longer in the price list') + '</span><button class="mini" data-rm="' + i + '">' + t('Remove') + '</button></li>';
    const p = PBY[u.pid], pl = itemPlan(it), s = schedule(u, pl), ti = tinfo(u);
    return '<li class="kit"><img src="' + img(ti.plan || (ti.ints || [])[0] || p.hero, 1) + '" alt=""><div class="ki"><b>' + esc(p.name) + ' · ' + esc(typeL(u)) + '</b><small>' + esc(unitName(u)) + ' · ' + area(u) + ' · ' + esc(u.id) + '</small>' + (stOf(u) !== 'a' ? '<span class="stag ' + stOf(u) + '">' + t(stOf(u) === 'r' ? 'Reserved' : 'Sold') + ' · ' + t('check with the developer before sending') + '</span>' : '') + '<label>' + t('Payment plan') + '<select data-pl="' + i + '">' + plansFor(u).map(x => opt(x.id, campTitle(x) + ' — ' + planName(x), pl.id)).join('') + opt('custom', t('Custom plan') + (pl.id === 'custom' ? ' — ' + planName(pl) : ''), pl.id) + '</select></label></div><div class="kn"><s>' + (s.fin < s.price ? money(s.price) : '') + '</s><b>' + money(s.pay) + '</b><small class="gold">' + t('Benefit') + ' ' + money(s.benefit) + '</small><span><button class="mini" data-ed="' + i + '">' + t('Calculate') + '</button><button class="mini" data-rm="' + i + '">' + t('Remove') + '</button></span></div></li>'}).join('');
  const L = KPL;
  view.innerHTML = '<section class="band ivory top"><div class="wrap kpw"' + FX.attr(OFFER) + '><div class="kpmain"><div class="h2row"><h1>' + t('Offer builder') + '</h1><p class="cta"><a class="btn line sm" href="#me">' + t('My offers') + '</a>' + (its.length ? '<button class="btn line sm" id="k-save">' + t('Save offer') + '</button><button class="btn line sm" id="k-new">' + t('New offer') + '</button>' : '') + '</p></div>' + (its.length ? '<ul class="kits">' + itemHTML + '</ul>' : '<p class="empty">' + t('The offer is empty. Add units from the catalogue.') + ' <a class="btn line sm" href="#find">' + t('Open the catalogue') + '</a></p>') +
    '<h3>' + t('Include') + '</h3><p class="toggles">' + [['plan', 'Floor plan'], ['ints', 'Interiors'], ['sched', 'Payment schedule'], ['cmp', 'Offer comparison'], ['about', 'About the project']].map(([k, l]) => '<label class="tg"><input type="checkbox" data-sec="' + k + '"' + (sec[k] ? ' checked' : '') + '><span>' + t(l) + '</span></label>').join('') + '</p>' +
    '<h3>' + t('Message') + '</h3><textarea id="k-msg" rows="9" readonly>' + esc(waText()) + '</textarea></div>' +
    '<aside class="kpside"><h3>' + t('Client') + '</h3><label>' + t('Client name') + '<input id="k-client" value="' + esc(OFFER.client) + '" autocomplete="off"></label><label>' + t('Client WhatsApp') + '<input id="k-phone" type="tel" inputmode="tel" value="' + esc(OFFER.phone) + '" placeholder="+7 900 000 00 00"></label><label>' + t('Offer language') + '<span class="seg">' + L.map(([v, n]) => '<button data-kl="' + v + '" aria-pressed="' + (OFFER.lang === v) + '">' + n + '</button>').join('') + '</span></label>' + FX.box(OFFER) + '<label>' + t('Note to the client') + '<textarea id="k-note" rows="3">' + esc(OFFER.note) + '</textarea></label>' +
    '<h3>' + t('Your details') + '</h3><label>' + t('Your name') + '<input id="a-name" value="' + esc(AGENT.name) + '" autocomplete="name"></label><label>' + t('Your phone') + '<input id="a-phone" type="tel" value="' + esc(AGENT.phone) + '"></label><label>' + t('Agency') + '<input id="a-ag" value="' + esc(AGENT.agency) + '"></label>' +
    '<div class="kbtn"><button class="btn wa" id="k-send"' + (its.length ? '' : ' disabled') + '>' + ic('wa') + ' ' + t('Send to WhatsApp') + '</button><button class="btn line" id="k-prev"' + (its.length ? '' : ' disabled') + '>' + ic('eye') + ' ' + t('Preview PDF') + '</button><button class="btn line" id="k-dl"' + (its.length ? '' : ' disabled') + '>' + ic('dl') + ' ' + t('Download PDF') + '</button><button class="btn line" id="k-copy">' + ic('copy') + ' ' + t('Copy message') + '</button></div><p class="muted small">' + t('On a phone the PDF goes straight into WhatsApp. On a computer it downloads and WhatsApp opens with the message — attach the file.') + '</p><p id="k-st" class="muted small" role="status"></p></aside></div></section>' + (its.length ? '<div class="kpfab"><button class="btn wa" id="k-send2">' + ic('wa') + ' ' + t('Send to WhatsApp') + '</button></div>' : '');
  const upd = () => {saveDraft(); store.set('nl-agent', AGENT); $('#k-msg').value = waText()};
  if ($('#k-save')) $('#k-save').onclick = () => {storeOffer(OFFER.status || 'draft'); toast(t('Offer saved in “My offers”'))};
  if ($('#k-new')) $('#k-new').onclick = () => {if (OFFER.items.length && !OFFER.id) storeOffer('draft'); newOffer(); renderKP(); toast(t('New offer'))};
  $('#k-client').oninput = e => {OFFER.client = e.target.value; upd()}; $('#k-phone').oninput = e => {OFFER.phone = e.target.value; upd()}; $('#k-note').oninput = e => {OFFER.note = e.target.value; upd()};
  $('#a-name').oninput = e => {AGENT.name = e.target.value; upd()}; $('#a-phone').oninput = e => {AGENT.phone = e.target.value; upd()}; $('#a-ag').oninput = e => {AGENT.agency = e.target.value; upd()};
  $$('[data-kl]').forEach(b => b.onclick = () => {OFFER.lang = b.dataset.kl; saveDraft(); renderKP()});
  $$('[data-sec]').forEach(c => c.onchange = () => {OFFER.sec[c.dataset.sec] = c.checked ? 1 : 0; saveOffer()});
  $$('[data-rm]').forEach(b => b.onclick = () => {OFFER.items.splice(+b.dataset.rm, 1); saveDraft(); renderKP()});
  $$('[data-ed]').forEach(b => b.onclick = () => openUnit(UBY[OFFER.items[+b.dataset.ed].id]));
  $$('select[data-pl]').forEach(s => s.onchange = () => {const it = OFFER.items[+s.dataset.pl], u = UBY[it.id]; it.pl = s.value === 'custom' ? {...CUSTOM0(u)} : {id:s.value}; saveDraft(); renderKP(); if (s.value === 'custom') openUnit(u)});
  $('#k-copy').onclick = async () => {try {await navigator.clipboard.writeText(waText()); toast(t('Copied'))} catch (e) {const ta = $('#k-msg'); ta.select(); toast(t('Copied'))}};
  if (its.length) {$('#k-prev').onclick = preview; $('#k-dl').onclick = () => build().then(async b => {if (b && await save(b)) {storeOffer('sent'); toast(t('PDF downloaded and saved in “My offers”'))}}); $('#k-send').onclick = send; $('#k-send2').onclick = send}
}
const fname = () => 'NorthernLAND-' + (OFFER.client ? OFFER.client.trim().replace(/[^\p{L}\p{N}]+/gu, '-') : 'offer') + '.pdf';
async function build(){
  const st = $('#k-st'); st.textContent = t('Building PDF…');
  try {const {canvases, links} = await window.PDFK.pages(OFFER, AGENT, H); const b = window.PDFK.pdf(canvases, links); st.textContent = canvases.length + ' ' + t('pages') + ' · ' + Math.round(b.size / 1024) + ' KB'; build.last = canvases; return b}
  catch (e) {console.error(e); st.textContent = String(e); return null}
}
let DL = null; try {if (window.claude && window.claude.use) window.claude.use('downloads').then(x => DL = x).catch(() => {})} catch (e) {}
const framed = (() => {try {return window.top !== window} catch (e) {return true}})();
async function save(blob){
  if (DL) {try {await DL.save({filename:fname(), data:blob}); return true} catch (e) {if (e && e.code === 'declined') return false}}
  if (framed && !DL) {toast(t('Downloads are blocked in this preview. Open the portal from its own address to download.'), 6000); preview(); return false}
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname(); document.body.appendChild(a); a.click(); setTimeout(() => {URL.revokeObjectURL(a.href); a.remove()}, 4000); return true;
}
async function send(){
  const blob = await build(); if (!blob) return;
  storeOffer('sent');
  const file = new File([blob], fname(), {type:'application/pdf'});
  const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  if (mobile && navigator.canShare && navigator.canShare({files:[file]})) {try {await navigator.share({files:[file], text:waText()}); return} catch (e) {if (e.name === 'AbortError') return}}
  const ok = await save(blob);
  showDlg('<h2>' + t('Send to WhatsApp') + '</h2><p>' + (ok ? t('PDF downloaded. Now open WhatsApp and attach it:') : '') + '</p><p><a class="btn wa" href="' + esc(waLink()) + '" target="_blank" rel="noopener">' + ic('wa') + ' ' + t('Open WhatsApp') + '</a></p>');
}
async function preview(){
  if (!build.last) {const b = await build(); if (!b) return}
  const cs = build.last; build.last = null;
  showDlg('<div class="pv">' + cs.map(c => '<img src="' + c.toDataURL('image/jpeg', .7) + '" alt="">').join('') + '</div>');
}
function showDlg(html){CAL = null; $('.dbody', dlg).innerHTML = html; if (!dlg.open) dlg.showModal(); $('.dbody', dlg).scrollTop = 0}
function toast(s, ms = 2200){const e = $('#toast'); e.textContent = s; e.hidden = false; clearTimeout(e._t); e._t = setTimeout(() => e.hidden = true, ms)}

/* ---------- accounts, server, saved offers, admin ---------- */
const API = window.NL_API || '';
let ME = store.get('nl-me', null);
const uid = p => p + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
const pad = n => String(n).padStart(2, '0');
const fdt = v => {if (!v) return '—'; const d = new Date(v); return isNaN(d) ? esc(v) : pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes())};
const phoneKey = p => {let d = String(p || '').replace(/\D/g, ''); if (d.length === 11 && d[0] === '8') d = '7' + d.slice(1); return d};
async function sha(s){
  try {const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('nl:' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')}
  catch (e) {let h = 0; for (const c of 'nl:' + s) h = (h * 31 + c.charCodeAt(0)) | 0; return 'x' + h}
}
const ERR = {
  net:'No connection to the server. Check the internet and try again.', server:'The server is temporarily unavailable. Try again in a minute.',
  exists:'This number is already registered. Press “Sign in” and enter your password.', not_found:'No agent with this number. Check the number or register.',
  password:'Wrong password. If you forgot it, write to the NorthernLAND manager: they will reset it.', blocked:'Access to the portal is suspended. Contact the administrator.',
  phone:'Enter the full phone number with the country code.', fields:'Fill in your name and agency.', auth:'Your session has expired. Please sign in again.', admin:'Wrong administrator password.'
};
const errText = r => t(ERR[r && r.error] || ERR.server);
async function api(action, body = {}, tries = 2){
  if (!API) return null;
  for (let i = 0; i < tries; i++) {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 25000);
    try {
      const r = await fetch(API, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify({action, ...body}), signal:ctl.signal, redirect:'follow'});
      clearTimeout(timer); const j = await r.json();
      if (j && j.error === 'server' && i < tries - 1) {await new Promise(r => setTimeout(r, 1200)); continue}
      return j;
    } catch (e) {clearTimeout(timer); if (i < tries - 1) {await new Promise(r => setTimeout(r, 1200)); continue} return {ok:false, error:'net'}}
  }
}

/* unit statuses set in the admin panel: a = free, r = reserved, s = sold */
function applyStatus(map){if (!map || typeof map !== 'object') return; STATUS = map; store.set('nl-status', map); for (const k in BEST) delete BEST[k]}

/* saved offers (Мои КП) */
const okey = () => 'nl-offers-' + (ME ? phoneKey(ME.phone) : '');
let OFFERS = [];
const loadOffers = () => {OFFERS = store.get(okey(), [])};
const saveOffers = () => store.set(okey(), OFFERS);
function mergeOffers(list){if (!Array.isArray(list)) return; loadOffers(); const ids = new Set(OFFERS.map(o => o.id)); OFFERS = [...OFFERS, ...list.filter(o => o && o.id && !ids.has(o.id))]; saveOffers()}
const offerTotal = o => (o.items || []).reduce((a, it) => {const u = UBY[it.id]; return u ? a + schedule(u, findPlan(u, it.pl.id, it.pl)).pay : a}, 0);
const offerUnits = o => (o.items || []).map(it => it.id).join(', ');
const offerTitle = o => (o.client ? o.client + ' · ' : '') + ((o.items || []).map(it => {const u = UBY[it.id]; return u ? PBY[u.pid].name + ' ' + typeL(u) : it.id}).join(', ') || t('Empty offer'));
function storeOffer(status){
  if (!ME || !OFFER.items.length) return;
  if (!OFFER.id) OFFER.id = uid('KP');
  const now = new Date().toISOString();
  OFFER.created = OFFER.created || now; OFFER.updated = now; if (status) OFFER.status = status;
  saveOffer(); loadOffers();
  const copy = JSON.parse(JSON.stringify(OFFER)), i = OFFERS.findIndex(o => o.id === copy.id);
  if (i >= 0) OFFERS[i] = copy; else OFFERS.unshift(copy);
  saveOffers();
  api('saveOffer', {phone:ME.phone, token:ME.token, offer:copy, summary:{name:offerTitle(copy), units:offerUnits(copy), total:Math.round(offerTotal(copy))}}, 1);
}
function newOffer(){OFFER = {id:'', items:[], client:'', phone:'', lang:LANG, note:'', sec:{plan:1, ints:1, sched:1, cmp:1, about:1}}; saveOffer()}

function agentFromMe(){if (ME) {AGENT = {name:[ME.fn, ME.ln].filter(Boolean).join(' '), phone:ME.phone || '', agency:ME.agency || ''}; store.set('nl-agent', AGENT)}}
function setMe(m){ME = m; store.set('nl-me', m); agentFromMe(); acct()}
async function register(f){
  const phone = '+' + phoneKey(f.phone), hash = await sha(phoneKey(f.phone) + ':' + f.pass);
  const prof = {fn:f.fn.trim(), ln:(f.ln || '').trim(), agency:f.agency.trim(), city:(f.city || '').trim(), email:(f.email || '').trim(), phone};
  if (API) {const r = await api('register', {agent:prof, hash}); if (!r || !r.ok) return errText(r); setMe({...prof, ...r.agent, phone}); applyStatus(r.units); return ''}
  const users = store.get('nl-users', {}); if (users[phone]) return errText({error:'exists'});
  users[phone] = {hash, prof}; store.set('nl-users', users); setMe(prof); return '';
}
async function login(phoneIn, pass){
  const phone = '+' + phoneKey(phoneIn), hash = await sha(phoneKey(phoneIn) + ':' + pass);
  if (API) {const r = await api('login', {phone, hash}); if (!r || !r.ok) return errText(r); setMe({...r.agent, phone}); mergeOffers(r.offers); applyStatus(r.units); return ''}
  const u = store.get('nl-users', {})[phone]; if (!u) return errText({error:'not_found'}); if (u.hash !== hash) return errText({error:'password'});
  setMe(u.prof); return '';
}
function logout(){ME = null; localStorage.removeItem('nl-me'); AGENT = {name:'', phone:'', agency:''}; store.set('nl-agent', AGENT); acct(); location.hash = ''; route()}
async function sync(){
  if (!API) return;
  if (ME && ME.token) {
    const r = await api('me', {phone:ME.phone, token:ME.token}, 1);
    if (r && r.ok) {setMe({...ME, ...r.agent}); mergeOffers(r.offers); applyStatus(r.units); rerender()}
    else if (r && (r.error === 'auth' || r.error === 'blocked')) {toast(errText(r), 5000); logout()}
  } else {const r = await api('status', {}, 1); if (r && r.ok) {applyStatus(r.units); rerender()}}
}
function rerender(){const h = location.hash.slice(1); if (h === 'admin' || dlg.open || document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return; const y = scrollY; route(); scrollTo(0, y)}
let lastSync = Date.now();
document.addEventListener('visibilitychange', () => {if (!document.hidden && Date.now() - lastSync > 120000) {lastSync = Date.now(); sync()}});

/* header account button */
function acct(){
  const e = $('#acct'); if (!e) return;
  e.innerHTML = ME ? '<a href="#me" class="acc">' + ic('user') + '<span>' + esc(ME.fn || t('Profile')) + '</span></a>' : '<a href="#login" class="acc">' + ic('user') + '<span>' + t('Sign in') + '</span></a>';
}

/* ---------- sign-in / registration screen ---------- */
let AUTH = 'login';
function renderGate(){
  const reg = AUTH === 'reg', all = D.units.filter(live);
  view.innerHTML = '<section class="hero gate" style="--bg:url(' + img('blu-hero') + ')"><div class="in gin"><div class="gtxt"><p class="kick">' + t('Agent portal') + ' · NorthernLAND</p><h1>' + t('Build a commercial offer in a minute') + '</h1><p class="sub">' + t('Pick a unit, compare every developer campaign, and send the client a branded PDF with renders, layout and the full payment schedule straight to WhatsApp.') + '</p>' +
    '<ul class="gl"><li>' + t('Live prices and availability') + '</li><li>' + t('Instalment calculator for every campaign') + '</li><li>' + t('PDF offer and WhatsApp message in 5 languages') + '</li></ul></div>' +
    '<form class="authf" id="authf" novalidate><div class="seg2"><button type="button" data-am="login" aria-pressed="' + !reg + '">' + t('Sign in') + '</button><button type="button" data-am="reg" aria-pressed="' + reg + '">' + t('Registration') + '</button></div>' +
    '<h2>' + t(reg ? 'Create your agent account' : 'Sign in for agents') + '</h2>' +
    (reg ? '<div class="two2"><label>' + t('First name') + '<input name="fn" autocomplete="given-name" required></label><label>' + t('Last name') + '<input name="ln" autocomplete="family-name"></label></div><label>' + t('Agency') + '<input name="agency" autocomplete="organization" placeholder="' + esc(t('If you work on your own: “private agent”')) + '" required></label><div class="two2"><label>' + t('City / country') + '<input name="city"></label><label>Email<input name="email" type="email" autocomplete="email" required></label></div>' : '') +
    '<label>' + t('Phone / WhatsApp') + '<input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+90 533 000 00 00" required></label>' +
    '<label>' + t('Password') + (reg ? ' (' + t('at least 6 characters') + ')' : '') + '<input name="pass" type="password" autocomplete="' + (reg ? 'new-password' : 'current-password') + '" minlength="6" required></label>' +
    (reg ? '<label class="cons"><input type="checkbox" name="ok" checked> <span>' + t('I agree to share my contacts with NorthernLAND') + '</span></label>' : '') +
    '<p class="err" id="autherr" role="alert"></p><button class="btn gold wide">' + t(reg ? 'Create account' : 'Sign in') + '</button>' +
    (reg ? '' : '<p class="muted small">' + t('Forgot your password? Write to the NorthernLAND manager: they will reset it and you will sign in with the new one.') + '</p>') + '</form></div>' +
    '<div class="stats"><div><b>' + all.length + '</b><span>' + t('Available units') + '</span></div><div><b>' + D.projects.length + '</b><span>' + t('Projects') + '</span></div><div><b>' + money(minP(all)) + '</b><span>' + t('From') + '</span></div><div><b>5</b><span>' + t('Languages') + '</span></div></div></section>';
  $$('[data-am]').forEach(b => b.onclick = () => {AUTH = b.dataset.am; renderGate()});
  const f = $('#authf');
  f.onsubmit = async e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(f)), err = $('#autherr'), btn = $('button.wide', f); err.textContent = '';
    if (phoneKey(fd.phone).length < 9) return err.textContent = t('Enter the full phone number with the country code, e.g. +90 533 123 45 67.');
    if ((fd.pass || '').length < 6) return err.textContent = t('The password needs at least 6 characters.');
    if (reg && (!fd.fn.trim() || !fd.agency.trim())) return err.textContent = t(ERR.fields);
    if (reg && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test((fd.email || '').trim())) return err.textContent = t('Enter your email: the manager will use it to contact you.');
    if (reg && !fd.ok) return err.textContent = t('Your consent to share contacts is needed.');
    btn.disabled = true; btn.textContent = t('Please wait…');
    const m = reg ? await register(fd) : await login(fd.phone, fd.pass);
    btn.disabled = false; btn.textContent = t(reg ? 'Create account' : 'Sign in');
    if (m) return err.textContent = m;
    loadOffers(); toast(reg ? t('Account created. Welcome!') : t('Hello, {n}!', {n:ME.fn}));
    if (location.hash === '#login' || !location.hash) location.hash = ''; route();
  };
}

/* ---------- profile and saved offers ---------- */
function renderMe(){
  loadOffers();
  const list = [...OFFERS].sort((a, b) => String(b.updated).localeCompare(String(a.updated)));
  view.innerHTML = '<section class="band ivory top"><div class="wrap two"><div><h1>' + t('My offers') + '</h1>' +
    (list.length ? '<ul class="kits saved">' + list.map(o => '<li class="kit"><div class="ki"><b>' + esc(offerTitle(o)) + '</b><small>' + fdt(o.updated) + ' · ' + t('Units') + ': ' + (o.items || []).length + ' · ' + t(o.status === 'sent' ? 'sent' : 'draft') + '</small></div><div class="kn"' + FX.attr(o) + '><b>' + money(offerTotal(o)) + '</b><span><button class="mini" data-open="' + esc(o.id) + '">' + t('Open') + '</button><button class="mini" data-del="' + esc(o.id) + '">' + t('Delete') + '</button></span></div></li>').join('') + '</ul>' : '<p class="empty">' + t('Offers you send or download are saved here and on the server, so they open on any device.') + ' <a class="btn line sm" href="#find">' + t('Open the catalogue') + '</a></p>') +
    '</div><form class="authf prof" id="proff"><h2>' + t('Profile') + '</h2><div class="two2"><label>' + t('First name') + '<input name="fn" value="' + esc(ME.fn) + '" required></label><label>' + t('Last name') + '<input name="ln" value="' + esc(ME.ln) + '"></label></div><label>' + t('Agency') + '<input name="agency" value="' + esc(ME.agency) + '" required></label><div class="two2"><label>' + t('City / country') + '<input name="city" value="' + esc(ME.city) + '"></label><label>Email<input name="email" type="email" value="' + esc(ME.email) + '"></label></div><label>' + t('Phone / WhatsApp') + '<input value="' + esc(ME.phone) + '" disabled></label><p class="muted small">' + t('Your name, agency and phone go into every PDF and WhatsApp message.') + '</p><p class="cta"><button class="btn gold">' + t('Save') + '</button><button type="button" class="btn line" id="lo">' + t('Sign out') + '</button></p></form></div></section>';
  $('#lo').onclick = logout;
  $('#proff').onsubmit = e => {e.preventDefault(); const fd = Object.fromEntries(new FormData(e.target)); const p = {}; ['fn', 'ln', 'agency', 'city', 'email'].forEach(k => p[k] = String(fd[k] || '').trim()); if (!p.fn || !p.agency) return toast(t(ERR.fields)); setMe({...ME, ...p}); const us = store.get('nl-users', {}); if (us[ME.phone]) {us[ME.phone].prof = ME; store.set('nl-users', us)} api('profile', {phone:ME.phone, token:ME.token, agent:p}, 1); toast(t('Saved'))};
  $$('[data-open]').forEach(b => b.onclick = () => {const o = OFFERS.find(x => x.id === b.dataset.open); if (!o) return; OFFER = JSON.parse(JSON.stringify(o)); OFFER.sec = OFFER.sec || {plan:1, ints:1, sched:1, cmp:1, about:1}; saveOffer(); location.hash = 'kp'});
  $$('[data-del]').forEach(b => b.onclick = () => {if (!b.classList.contains('sure')) {b.classList.add('sure'); b.textContent = t('Delete?'); return} OFFERS = OFFERS.filter(o => o.id !== b.dataset.del); saveOffers(); api('deleteOffer', {phone:ME.phone, token:ME.token, id:b.dataset.del}, 1); if (OFFER.id === b.dataset.del) OFFER.id = ''; renderMe()});
}

/* ---------- admin ---------- */
let ADM = {key:sessionStorage.getItem('nl-admin') || '', tab:'agents', data:null, q:'', p:'all', st:'all', uq:'', busy:false, err:''};
const STN = {a:'Free', r:'Reserved', s:'Sold'};
async function adminLoad(){
  ADM.busy = true; ADM.err = ''; renderAdmin();
  const r = await api('admin', {admin:ADM.key});
  ADM.busy = false;
  if (r && r.ok) {ADM.data = r; applyStatus(r.units); sessionStorage.setItem('nl-admin', ADM.key)}
  else {ADM.err = errText(r); if (r && r.error === 'admin') {ADM.key = ''; sessionStorage.removeItem('nl-admin')}}
  if (location.hash === '#admin') renderAdmin();
}
const tsv = rows => rows.map(r => r.map(c => String(c ?? '').replace(/[\t\n]+/g, ' ')).join('\t')).join('\n');
function renderAdmin(){
  if (!ADM.data) {
    if (ADM.key && !ADM.busy && !ADM.err && API) {adminLoad(); return}
    view.innerHTML = '<section class="band ivory top"><div class="wrap"><form class="authf adml" id="admf"><p class="kick">NorthernLAND · ' + t('Agent portal') + '</p><h2>' + t('Administrator sign-in') + '</h2><label>' + t('Manager password') + '<input name="key" type="password" autocomplete="current-password" required value="' + esc(ADM.key) + '"></label><p class="err" role="alert">' + esc(ADM.err) + '</p><button class="btn gold wide"' + (ADM.busy ? ' disabled' : '') + '>' + t(ADM.busy ? 'Checking…' : 'Sign in') + '</button></form></div></section>';
    $('#admf').onsubmit = e => {e.preventDefault(); ADM.key = new FormData(e.target).get('key'); adminLoad()};
    return;
  }
  const d = ADM.data, ag = d.agents || [], of = d.offers || [], wk = Date.now() - 7 * 864e5, q = ADM.q.toLowerCase();
  const stOf2 = u => STATUS[u.id] || 'a', sold = D.units.filter(u => stOf2(u) === 's').length, res = D.units.filter(u => stOf2(u) === 'r').length;
  const tabs = [['agents', 'Agents'], ['offers', 'Offers (KP)'], ['units', 'Units'], ['stats', 'Statistics']];
  let body = '';
  if (ADM.tab === 'agents') {
    const list = ag.filter(a => !q || Object.values(a).join(' ').toLowerCase().includes(q)).sort((a, b) => String(b.created).localeCompare(String(a.created)));
    body = '<div class="filters"><label>' + t('Search') + '<input type="search" id="aq" value="' + esc(ADM.q) + '" placeholder="' + esc(t('Name, agency, phone, email')) + '"></label><button class="btn line sm" id="acsv">' + ic('copy') + ' ' + t('Copy table') + '</button></div>' +
      '<div class="tw"><table class="units adm"><thead><tr><th>' + t('Agent') + '</th><th>' + t('Agency') + '</th><th>' + t('Phone') + '</th><th>Email</th><th>' + t('Registered') + '</th><th>' + t('Last sign-in') + '</th><th>' + t('Offers (KP)') + '</th><th></th></tr></thead><tbody>' +
      (list.map(a => {const ph = String(a.phone || '').replace(/\D/g, ''); return '<tr class="' + (a.blocked ? 'blk' : '') + '"><td><b>' + esc(a.fn + ' ' + a.ln) + '</b>' + (a.city ? '<small>' + esc(a.city) + '</small>' : '') + (a.blocked ? '<small class="red">' + t('Blocked') + '</small>' : '') + '</td><td>' + esc(a.agency) + '</td><td class="nw"><a href="https://wa.me/' + ph + '" target="_blank" rel="noopener">' + esc(a.phone) + '</a></td><td>' + (a.email ? '<a href="mailto:' + esc(a.email) + '">' + esc(a.email) + '</a>' : '—') + '</td><td class="nw">' + fdt(a.created) + '</td><td class="nw">' + fdt(a.lastLogin) + (a.logins ? '<small>' + t('{n} sign-ins', {n:esc(a.logins)}) + '</small>' : '') + '</td><td>' + esc(a.offers || 0) + '</td><td class="nw"><button class="mini" data-ar="' + esc(a.id) + '">' + t('Reset password') + '</button> <button class="mini' + (a.blocked ? ' on' : '') + '" data-ab="' + esc(a.id) + '" data-b="' + (a.blocked ? 0 : 1) + '">' + t(a.blocked ? 'Unblock' : 'Block access') + '</button> <button class="mini" data-ad="' + esc(a.id) + '">' + t('Delete') + '</button></td></tr>'}).join('') || '<tr><td colspan="8" class="muted">' + t('No agents have registered yet.') + '</td></tr>') + '</tbody></table></div>';
  } else if (ADM.tab === 'offers') {
    const list = of.filter(o => !q || Object.values(o).join(' ').toLowerCase().includes(q)).sort((a, b) => String(b.updated).localeCompare(String(a.updated)));
    body = '<div class="filters"><label>' + t('Search') + '<input type="search" id="aq" value="' + esc(ADM.q) + '" placeholder="' + esc(t('Agent, unit, client')) + '"></label><button class="btn line sm" id="ocsv">' + ic('copy') + ' ' + t('Copy table') + '</button></div>' +
      '<div class="tw"><table class="units adm"><thead><tr><th>' + t('Updated') + '</th><th>' + t('Agent') + '</th><th>' + t('Offer') + '</th><th>' + t('Units') + '</th><th class="num">' + t('Total') + '</th><th>' + t('Status') + '</th></tr></thead><tbody>' +
      (list.map(o => '<tr><td class="nw">' + fdt(o.updated) + '</td><td><b>' + esc(o.agent) + '</b><small>' + esc(o.phone) + '</small></td><td>' + esc(o.name) + '</td><td>' + String(o.units || '').split(', ').map(k => {const u = UBY[k]; return u ? esc(PBY[u.pid].name + ' · ' + unitName(u) + ' · ' + typeL(u)) + ' <small>' + esc(k) + '</small>' : esc(k)}).join('<br>') + '</td><td class="num nw">' + money(o.total) + '</td><td>' + esc(o.status) + '</td></tr>').join('') || '<tr><td colspan="6" class="muted">' + t('No offers yet.') + '</td></tr>') + '</tbody></table></div>';
  } else if (ADM.tab === 'stats') {
    const hot = {}; of.forEach(o => String(o.units || '').split(', ').filter(Boolean).forEach(k => hot[k] = (hot[k] || 0) + 1));
    const top = Object.entries(hot).sort((a, b) => b[1] - a[1]).slice(0, 12), agTop = [...ag].sort((a, b) => (+b.offers || 0) - (+a.offers || 0)).slice(0, 10);
    body = '<div class="tw"><table class="units adm"><thead><tr><th>' + t('Project') + '</th><th>' + t('Free') + '</th><th>' + t('Reserved') + '</th><th>' + t('Sold') + '</th><th>' + t('In the price list') + '</th><th>' + t('Offers (KP)') + '</th></tr></thead><tbody>' +
      D.projects.map(p => {const us = p.units; return '<tr><td><b>' + esc(p.name) + '</b></td><td>' + us.filter(u => stOf2(u) === 'a').length + '</td><td>' + us.filter(u => stOf2(u) === 'r').length + '</td><td>' + us.filter(u => stOf2(u) === 's').length + '</td><td>' + us.length + '</td><td>' + of.filter(o => String(o.units || '').split(', ').some(k => UBY[k] && UBY[k].pid === p.id)).length + '</td></tr>'}).join('') + '</tbody></table></div>' +
      '<div class="two"><div><h3>' + t('Most often in offers') + '</h3><table class="units adm"><tbody>' + (top.map(([k, n]) => {const u = UBY[k]; return '<tr><td>' + (u ? esc(PBY[u.pid].name + ' · ' + typeL(u) + ' · ' + unitName(u)) : esc(k)) + '</td><td><b>' + n + '</b></td></tr>'}).join('') || '<tr><td class="muted">' + t('No offers yet.') + '</td></tr>') + '</tbody></table></div>' +
      '<div><h3>' + t('Most active agents') + '</h3><table class="units adm"><tbody>' + (agTop.map(a => '<tr><td><b>' + esc(a.fn + ' ' + a.ln) + '</b><small>' + esc(a.agency) + '</small></td><td class="nw">' + esc(a.phone) + '</td><td><b>' + esc(a.offers || 0) + '</b></td></tr>').join('') || '<tr><td class="muted">' + t('No agents have registered yet.') + '</td></tr>') + '</tbody></table></div></div>';
  } else {
    const uq = ADM.uq.trim().toUpperCase();
    const list = D.units.filter(u => (ADM.p === 'all' || u.pid === ADM.p) && (ADM.st === 'all' || stOf2(u) === ADM.st) && (!uq || u.id.includes(uq))).sort((a, b) => a.id.localeCompare(b.id));
    body = '<div class="filters"><label>' + t('Project') + '<select id="ap">' + opt('all', t('All'), ADM.p) + D.projects.map(p => opt(p.id, p.name + ' (' + p.units.length + ')', ADM.p)).join('') + '</select></label><label>' + t('Status') + '<select id="ast">' + opt('all', t('All'), ADM.st) + ['a', 'r', 's'].map(k => opt(k, t(STN[k]), ADM.st)).join('') + '</select></label><label>' + t('Search code') + '<input type="search" id="auq" value="' + esc(ADM.uq) + '" placeholder="BL-02-21" autocomplete="off"></label><span class="count">' + t('{n} units found', {n:list.length}) + '</span></div>' +
      '<p class="muted small">' + t('A status changes at once for every agent. Sold units disappear from the catalogue; reserved ones stay visible but cannot be added to an offer. After the weekly price-list refresh the statuses stay.') + '</p>' +
      '<div class="tw"><table class="units adm"><thead><tr><th>' + t('Unit') + '</th><th>' + t('Type') + '</th><th class="hm">' + t('Area') + '</th><th class="num">' + t('Price') + '</th><th>' + t('Status on the site') + '</th></tr></thead><tbody>' +
      (list.slice(0, 300).map(u => {const s = stOf2(u); return '<tr class="st-' + s + '"><td><b>' + esc(u.id) + '</b><small>' + esc(PBY[u.pid].name + ' · ' + unitName(u)) + '</small></td><td>' + esc(typeL(u)) + '</td><td class="hm nw">' + area(u) + '</td><td class="num nw">' + money(u.p) + '</td><td><span class="stb">' + ['a', 'r', 's'].map(k => '<button class="st-' + k + '" aria-pressed="' + (s === k) + '" data-key="' + esc(u.id) + '" data-v="' + k + '">' + t(STN[k]) + '</button>').join('') + '</span></td></tr>'}).join('') || '<tr><td colspan="5" class="muted">' + t('No units match the filter.') + '</td></tr>') + '</tbody></table></div>' + (list.length > 300 ? '<p class="muted">' + t('Showing 300 of {n}: narrow the filter.', {n:list.length}) + '</p>' : '');
  }
  view.innerHTML = '<section class="band ivory top admin"><div class="wrap"><div class="h2row"><h1>' + t('Admin panel') + '</h1><p class="cta"><button class="btn line sm" id="arel">' + t('Refresh') + '</button><button class="btn line sm" id="aout">' + t('Sign out') + '</button></p></div>' +
    '<div class="stats adk"><div><b>' + ag.length + '</b><span>' + t('Agents') + '</span></div><div><b>' + ag.filter(a => new Date(a.created) > wk).length + '</b><span>' + t('New in 7 days') + '</span></div><div><b>' + of.length + '</b><span>' + t('Offers (KP)') + '</span></div><div><b>' + (D.units.length - sold - res) + '</b><span>' + t('Free') + ' · ' + t('Reserved') + ' ' + res + ' · ' + t('Sold') + ' ' + sold + '</span></div></div>' +
    '<p class="seg atabs">' + tabs.map(([k, n]) => '<button data-tab="' + k + '" aria-pressed="' + (ADM.tab === k) + '">' + t(n) + '</button>').join('') + '</p>' + body + '</div></section>';
  $$('[data-tab]').forEach(b => b.onclick = () => {ADM.tab = b.dataset.tab; ADM.q = ''; renderAdmin()});
  $('#arel').onclick = adminLoad;
  $('#aout').onclick = () => {ADM = {...ADM, key:'', data:null, err:''}; sessionStorage.removeItem('nl-admin'); renderAdmin()};
  const aq = $('#aq'); if (aq) aq.oninput = () => {ADM.q = aq.value; clearTimeout(aq._t); aq._t = setTimeout(() => {renderAdmin(); const n = $('#aq'); n.focus(); n.setSelectionRange(n.value.length, n.value.length)}, 300)};
  const auq = $('#auq'); if (auq) auq.oninput = () => {ADM.uq = auq.value; clearTimeout(auq._t); auq._t = setTimeout(() => {renderAdmin(); const n = $('#auq'); n.focus(); n.setSelectionRange(n.value.length, n.value.length)}, 300)};
  [['#ap', 'p'], ['#ast', 'st']].forEach(([s, k]) => {const e = $(s); if (e) e.onchange = () => {ADM[k] = e.value; renderAdmin()}});
  const copy = async s => {try {await navigator.clipboard.writeText(s); toast(t('Table copied: paste it into Excel or Google Sheets'))} catch (e) {toast(t('Could not copy'))}};
  const ac = $('#acsv'); if (ac) ac.onclick = () => copy(tsv([[t('First name'), t('Last name'), t('Agency'), t('City / country'), t('Phone'), 'Email', t('Registered'), t('Last sign-in'), t('Offers (KP)')], ...ag.map(a => [a.fn, a.ln, a.agency, a.city, a.phone, a.email, fdt(a.created), fdt(a.lastLogin), a.offers || 0])]));
  const oc = $('#ocsv'); if (oc) oc.onclick = () => copy(tsv([[t('Updated'), t('Agent'), t('Phone'), t('Offer'), t('Units'), t('Total'), t('Status')], ...of.map(o => [fdt(o.updated), o.agent, o.phone, o.name, o.units, Math.round(o.total || 0), o.status])]));
  $$('[data-key]').forEach(b => b.onclick = async () => {
    const k = b.dataset.key, v = b.dataset.v; if ((STATUS[k] || 'a') === v) return;
    $$('[data-key="' + k + '"]').forEach(x => x.disabled = true);
    const r = await api('setStatus', {admin:ADM.key, key:k, status:v});
    if (r && r.ok) {applyStatus(r.units); toast(k + ': ' + t(STN[v]))} else toast(errText(r));
    const y = scrollY; renderAdmin(); scrollTo(0, y);
  });
  const who = id => ag.find(a => a.id === id);
  $$('[data-ar]').forEach(b => b.onclick = () => {
    const a = who(b.dataset.ar); if (!a) return;
    showDlg('<form class="authf" id="resetf"><h2>' + t('New password') + '</h2><p><b>' + esc(a.fn + ' ' + a.ln) + '</b>, ' + esc(a.phone) + '</p><p class="muted small">' + t('Send the agent the new password: they sign in with it from any device.') + '</p><label>' + t('New password') + ' (' + t('at least 6 characters') + ')<input name="np" minlength="6" required value="' + Math.random().toString(36).slice(2, 10) + '"></label><p class="err" id="reseterr" role="alert"></p><button class="btn gold wide">' + t('Save password') + '</button></form>');
    $('#resetf').onsubmit = async e => {
      e.preventDefault(); const np = new FormData(e.target).get('np').trim(); if (np.length < 6) return $('#reseterr').textContent = t('The password needs at least 6 characters.');
      const r = await api('resetPassword', {admin:ADM.key, id:a.id, hash:await sha(phoneKey(a.phone) + ':' + np)});
      if (!r || !r.ok) return $('#reseterr').textContent = errText(r);
      $('.dbody', dlg).innerHTML = '<h2>' + t('Password changed') + '</h2><p>' + esc(a.fn + ' ' + a.ln) + ': <b class="pw">' + esc(np) + '</b></p><p><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/' + String(a.phone).replace(/\D/g, '') + '?text=' + encodeURIComponent(t('Your new password for the NorthernLAND agent portal: {p}', {p:np}) + '\n' + location.href.split('#')[0]) + '">' + ic('wa') + ' ' + t('Send on WhatsApp') + '</a></p>';
    };
  });
  $$('[data-ab]').forEach(b => b.onclick = async () => {const r = await api('block', {admin:ADM.key, id:b.dataset.ab, blocked:b.dataset.b === '1'}); toast(r && r.ok ? t(b.dataset.b === '1' ? 'Agent blocked' : 'Agent unblocked') : errText(r)); adminLoad()});
  $$('[data-ad]').forEach(b => b.onclick = async () => {if (!b.classList.contains('sure')) {b.classList.add('sure'); b.textContent = t('Delete?'); return} const r = await api('deleteAgent', {admin:ADM.key, id:b.dataset.ad}); toast(r && r.ok ? t('Agent deleted') : errText(r)); adminLoad()});
}

FX.init({offer:() => OFFER, save:saveDraft, render(){build.last = null; const y = window.scrollY; renderKP(); window.scrollTo(0, y)}, lang:() => LANG, kpLang:() => OFFER.lang, sep:() => ',', toast});
agentFromMe(); loadOffers(); badge(); acct(); setLang(LANG); sync();
}
