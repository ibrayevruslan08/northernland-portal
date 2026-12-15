/* NorthernLAND agent portal */
{
const D = window.NL, T = window.NLT, T2 = window.NLT2 || {};
const LANGS = ['ru', 'en', 'pl', 'de'], KPL = [['ru', 'Русский'], ['en', 'English'], ['pl', 'Polski'], ['de', 'Deutsch'], ['tr', 'Türkçe']];
const store = {get(k, d){try {const v = localStorage.getItem(k); return v ? JSON.parse(v) : d} catch (e) {return d}}, set(k, v){try {localStorage.setItem(k, JSON.stringify(v))} catch (e) {}}};
let LANG = store.get('nl-lang', 'ru'); if (!['ru', 'en', 'pl', 'de'].includes(LANG)) LANG = 'ru';
const TL = (l, k, v) => {let s = l === 'en' ? k : l === 'pl' || l === 'de' ? ((T2[k] || [])[l === 'pl' ? 0 : 1] || k) : ((T[k] || [])[l === 'ru' ? 0 : 1] || k); if (v) for (const x in v) s = s.split('{' + x + '}').join(v[x]); return s};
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
const avail = p => p.units;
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
const extras = (pl, s, l = LANG) => [pl.furn ? TL(l, 'Full furniture included') : '', pl.rgY ? TL(l, '{y}-year rental guarantee {r}% a year', {y:pl.rgY, r:pl.rgR}) : '', pl.ded ? TL(l, '{p}% deducted from instalments at handover', {p:pl.ded}) : '', pl.mng ? TL(l, 'NorthernLAND manages the property for {y} years after keys', {y:pl.mng}) : ''].filter(Boolean);
function compare(u){
  const rows = plansFor(u).map(pl => ({pl, s:schedule(u, pl)}));
  const best = Math.max(...rows.map(r => r.s.benefit)), minDown = Math.min(...rows.map(r => r.s.downA)), maxPost = Math.max(...rows.map(r => r.pl.post || 0));
  rows.forEach(r => {r.tags = []; if (rows.length > 1 && r.s.benefit === best && best > 0) r.tags.push('Best benefit'); if (rows.length > 1 && r.pl.post && r.pl.post === maxPost && r.s.downA === minDown) r.tags.push('Longest plan')});
  return rows;
}
const H = {D, PBY, UBY, TL, money, img, typeL, dirL, unitName, area, handover, tinfo, plansFor, findPlan, campTitle, planName, schedule, compress, extras, compare, fdate, mYF, today, UPD, stageL, keysDate};
window.NLH = H;

/* ---------- state ---------- */
let OFFER = store.get('nl-offer', {items:[], client:'', phone:'', lang:'ru', note:'', sec:{plan:1, ints:1, sched:1, cmp:1, about:1}});
OFFER.items = OFFER.items.filter(i => i && i.id);
let AGENT = store.get('nl-agent', {name:'', phone:'', agency:''});
const saveOffer = () => {store.set('nl-offer', OFFER); badge()};
const inOffer = u => OFFER.items.some(i => i.id === u.id);
let FIND = {p:'all', t:'all', b:'all', a:'all', max:0, q:'', sort:'pa', lim:60};
let PF = {}; // per project filters

/* ---------- icons ---------- */
const I = {
  wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1.2-1.2 2 1-.4 1.6c-3.6.4-8-4-7.6-7.6L10.3 7l1 2z"/>',
  doc:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>', plus:'<path d="M12 5v14M5 12h14"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
  dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>', copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  l:'<path d="M15 5l-7 7 7 7"/>', r:'<path d="M9 5l7 7-7 7"/>', gift:'<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1"/>', key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>'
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
  $$('nav.top a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h || (h.startsWith('p-') && a.getAttribute('href') === '#')));
  if (h.startsWith('p-') && PBY[h.slice(2)]) renderProject(PBY[h.slice(2)]);
  else if (h === 'find') renderFind();
  else if (h === 'offers') renderOffers();
  else if (h === 'kp') renderKP();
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
  const all = D.units, best = Math.max(...Object.values(D.campaigns).flatMap(c => c.plans.map(x => x.disc || 0)));
  view.innerHTML = '<section class="hero" style="--bg:url(' + img('blu-hero') + ')"><div class="in"><p class="kick">' + t('Agent portal') + ' · NorthernLAND</p><h1>' + t('Build a commercial offer in a minute') + '</h1><p class="sub">' + t('Pick a unit, compare every developer campaign, and send the client a branded PDF with renders, layout and the full payment schedule straight to WhatsApp.') + '</p><p class="cta"><a class="btn gold" href="#find">' + t('Open the catalogue') + '</a><a class="btn ghost" href="#offers">' + t('See current offers') + '</a></p></div>' +
    '<div class="stats"><div><b>' + all.length + '</b><span>' + t('Available units') + '</span></div><div><b>' + D.projects.length + '</b><span>' + t('Projects') + '</span></div><div><b>' + money(minP(all)) + '</b><span>' + t('From') + '</span></div><div><b>−' + best + '%</b><span>' + t('Offers') + '</span></div></div></section>' +
    '<section class="band"><div class="wrap"><div class="h2row"><h2>' + t('Projects') + '</h2><p class="muted">' + t('Price list updated {d}', {d:fdate(UPD)}) + ' · ' + t('Updated weekly from the developer\'s Drive') + '</p></div><div class="pgrid">' + D.projects.map(projCard).join('') + '</div></div></section>' +
    '<section class="band teal"><div class="wrap"><h2>' + t('How it works') + '</h2><ol class="steps"><li><b>1</b><span>' + t('Pick a unit from the live price list') + '</span></li><li><b>2</b><span>' + t('Compare campaigns and pick the best') + '</span></li><li><b>3</b><span>' + t('Send a branded PDF to WhatsApp') + '</span></li></ol></div></section>';
}

/* ---------- unit table ---------- */
function unitRows(list, showP){
  return list.map(u => {const best = bestOf(u); return '<tr data-u="' + esc(u.id) + '" tabindex="0">' + (showP ? '<td class="hm">' + esc(PBY[u.pid].name) + '</td>' : '') + '<td class="tc"><b>' + esc(typeL(u)) + '</b><small>' + esc(u.id) + '</small><small class="meta">' + esc((showP ? PBY[u.pid].name + ' · ' : '') + unitName(u) + ' · ' + dirL(u.d) + ' · ' + area(u)) + '</small></td><td class="hm">' + esc(u.b) + '</td><td class="hm">' + u.f + '</td><td class="hm">' + esc(dirL(u.d)) + '</td><td class="hm">' + area(u) + '</td><td class="num">' + money(u.p) + (best ? '<small class="ben">' + t('Benefit') + ' ' + money(best) + '</small>' : '') + '</td><td class="act"><button class="mini' + (inOffer(u) ? ' on' : '') + '" data-add="' + esc(u.id) + '">' + (inOffer(u) ? t('In offer') : t('Add to offer')) + '</button></td></tr>'}).join('');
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
  if (i >= 0 && !plan) OFFER.items.splice(i, 1);
  else if (i >= 0) OFFER.items[i].pl = plan;
  else {const c = compare(u), b = c.find(r => r.tags.includes('Best benefit')) || c[0]; OFFER.items.push({id:u.id, pl:plan || {id:b.pl.id}})}
  saveOffer(); toast(inOffer(u) ? t('In offer') : t('Remove'));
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
  const f = FIND, all = D.units;
  const pool = all.filter(u => f.p === 'all' || u.pid === f.p);
  const types = [...new Set(pool.map(u => u.t))].sort((x, y) => TORD(x) - TORD(y)), attrs = [...new Set(pool.map(u => u.a).filter(Boolean))];
  const q = f.q.trim().toUpperCase();
  const list = pool.filter(u => (f.t === 'all' || u.t === f.t) && (f.a === 'all' || u.a === f.a) && (!f.max || u.p <= f.max) && (!q || u.id.includes(q))).sort(sorter(f.sort));
  view.innerHTML = '<section class="band ivory top"><div class="wrap"><h1>' + t('Find a unit') + '</h1><p class="muted">' + t('Price list updated {d}', {d:fdate(UPD)}) + '</p><div class="filters"><label>' + t('Project') + '<select id="f-p">' + opt('all', t('All'), f.p) + D.projects.map(p => opt(p.id, p.name + ' (' + p.units.length + ')', f.p)).join('') + '</select></label><label>' + t('Type') + '<select id="f-t">' + opt('all', t('All'), f.t) + types.map(x => opt(x, tlab(x), f.t)).join('') + '</select></label>' + (attrs.length ? '<label>' + t('Feature') + '<select id="f-a">' + opt('all', t('All'), f.a) + attrs.map(x => opt(x, t(x), f.a)).join('') + '</select></label>' : '') + '<label>' + t('Max price') + '<select id="f-m">' + opt(0, t('All'), f.max) + [150000, 175000, 200000, 250000, 300000, 400000, 600000, 1000000].map(v => opt(v, money(v), f.max)).join('') + '</select></label><label>' + t('Sort') + '<select id="f-s">' + [['pa', 'Price ↑'], ['pd', 'Price ↓'], ['ad', 'Area ↓'], ['fd', 'Floor ↓']].map(([v, l]) => opt(v, t(l), f.sort)).join('') + '</select></label><label>' + t('Search code') + '<input id="f-q" value="' + esc(f.q) + '" placeholder="BL-02-21" autocomplete="off"></label><span class="count">' + t('{n} units found', {n:list.length}) + '</span></div><div id="ftab">' + table(list, 1, f.lim) + '</div></div></section>';
  [['#f-p', 'p'], ['#f-t', 't'], ['#f-a', 'a'], ['#f-m', 'max'], ['#f-s', 'sort']].forEach(([s, k]) => {const e = $(s); if (e) e.onchange = () => {f[k] = k === 'max' ? +e.value : e.value; if (k === 'p') {f.t = 'all'; f.a = 'all'} f.lim = 60; renderFind()}});
  const qi = $('#f-q'); qi.oninput = () => {f.q = qi.value; clearTimeout(qi._t); qi._t = setTimeout(() => {renderFind(); const n = $('#f-q'); n.focus(); n.setSelectionRange(n.value.length, n.value.length)}, 250)};
  bindTable($('#ftab'), () => {f.lim += 120; const y = scrollY; renderFind(); scrollTo(0, y)});
}

/* ---------- offers ---------- */
let EX = {p:'blu', t:'1+1'};
function renderOffers(){
  const ps = D.projects.filter(p => p.camps.length);
  const p = PBY[EX.p], types = [...new Set(p.units.filter(u => u.t !== 'Shop').map(u => u.t))].sort((x, y) => TORD(x) - TORD(y));
  if (!types.includes(EX.t)) EX.t = types[0];
  const pool = p.units.filter(u => u.t === EX.t).sort((a, b) => a.p - b.p), u = pool.find(c45) && EX.t === '1+1' && EX.p === 'blu' ? pool.find(c45) : pool[0];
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
    '<div class="tw"><table class="sched"><thead><tr><th>' + t('Date') + '</th><th>' + t('Payment') + '</th><th class="num">' + t('Amount') + '</th></tr></thead><tbody>' + sc.map(r => '<tr class="g' + r.g + '"><td>' + esc(r.d) + '</td><td>' + esc(r.t) + '</td><td class="num">' + money(r.a) + '</td></tr>').join('') + '<tr class="tot"><td></td><td>' + t('Total') + '</td><td class="num">' + money(s.pay) + '</td></tr></tbody></table></div></div>' +
    '<div class="uact"><button class="btn gold" id="u-add">' + ic('plus') + ' ' + t(inOffer(u) ? 'In offer' : 'Add the unit with this plan') + '</button>' + (inOffer(u) ? '<a class="btn wa" href="#kp" id="u-go">' + ic('wa') + ' ' + t('Go to offer') + '</a>' : '') + '</div>';
  $$('.opt', dlg).forEach(b => b.onclick = () => {CAL.sel = b.dataset.pl; const y = $('.dbody', dlg).scrollTop; drawUnit(); $('.dbody', dlg).scrollTop = y});
  [['#c-down', 'down'], ['#c-disc', 'disc'], ['#c-n', 'n'], ['#c-post', 'post'], ['#c-pn', 'postN']].forEach(([s, k]) => {const e = $(s, dlg); if (e) e.onchange = () => {let v = Math.max(0, +e.value || 0); c[k] = v; if (c.down + c.post > 100) c.post = 100 - c.down; if (c.post && !c.postN) c.postN = 12; const y = $('.dbody', dlg).scrollTop; drawUnit(); $('.dbody', dlg).scrollTop = y}});
  $('#u-add', dlg).onclick = () => {const pl = CAL.sel === 'custom' ? {...findPlan(u, 'custom', c)} : {id:CAL.sel}; toggleOffer(u, pl); drawUnit()};
  const go = $('#u-go', dlg); if (go) go.onclick = () => dlg.close();
}
$('#dlg-x').onclick = () => dlg.close();
dlg.addEventListener('close', () => {const h = location.hash.slice(1); if (h !== 'kp') route()});
dlg.addEventListener('click', e => {if (e.target === dlg) dlg.close()});

/* ---------- offer builder ---------- */
const itemPlan = it => {const u = UBY[it.id]; return u ? findPlan(u, it.pl.id, it.pl) : null};
function waText(l = OFFER.lang){
  const items = OFFER.items.map(it => ({u:UBY[it.id], pl:itemPlan(it)})).filter(x => x.u);
  const nm = OFFER.client ? ', ' + OFFER.client.trim().split(/\s+/)[0] : '';
  let s = TL(l, 'Hello{n}! Here is your personal offer from NorthernLAND:', {n:nm}) + '\n';
  items.forEach(({u, pl}) => {const p = PBY[u.pid], sc = schedule(u, pl);
    s += '\n• *' + p.name + '* — ' + typeL(u, l) + ', ' + unitName(u, l) + (u.tot ? ' (' + u.tot + ' m²)' : '') + '\n';
    s += '  ' + TL(l, 'Total price') + ': ' + (sc.fin < sc.price ? '~' + money(sc.price) + '~ → *' + money(sc.fin) + '*' : '*' + money(sc.fin) + '*') + (pl.disc ? ' (−' + pl.disc + '%)' : '') + '\n';
    s += '  ' + (pl.down >= 100 ? TL(l, '100% payment') : TL(l, 'Down payment') + ' ' + pl.down + '%: ' + money(sc.downA)) + (sc.monthly ? ' · ' + money(sc.monthly) + ' ' + TL(l, 'monthly') : '') + (sc.postM ? ' · ' + TL(l, '{p}% over {n} months after keys', {p:pl.post, n:pl.postN}) : '') + '\n';
    if (sc.benefit > 0 || pl.furn) s += '  ' + TL(l, 'Your benefit') + ': *' + money(sc.benefit) + '*' + (pl.furn ? ' + ' + TL(l, 'Full furniture').toLowerCase() : '') + '\n';
  });
  s += '\n' + TL(l, 'Details and payment schedule are in the attached PDF.');
  if (AGENT.name) s += '\n\n' + AGENT.name + (AGENT.agency ? ', ' + AGENT.agency : '') + (AGENT.phone ? '\n' + AGENT.phone : '');
  return s;
}
const waLink = () => 'https://wa.me/' + (OFFER.phone || '').replace(/\D/g, '') + '?text=' + encodeURIComponent(waText());
function renderKP(){
  const its = OFFER.items, sec = OFFER.sec;
  const itemHTML = its.map((it, i) => {const u = UBY[it.id]; if (!u) return '<li class="kit gone"><span>' + esc(it.id) + ' — ' + t('No longer in the price list') + '</span><button class="mini" data-rm="' + i + '">' + t('Remove') + '</button></li>';
    const p = PBY[u.pid], pl = itemPlan(it), s = schedule(u, pl), ti = tinfo(u);
    return '<li class="kit"><img src="' + img(ti.plan || (ti.ints || [])[0] || p.hero, 1) + '" alt=""><div class="ki"><b>' + esc(p.name) + ' · ' + esc(typeL(u)) + '</b><small>' + esc(unitName(u)) + ' · ' + area(u) + ' · ' + esc(u.id) + '</small><label>' + t('Payment plan') + '<select data-pl="' + i + '">' + plansFor(u).map(x => opt(x.id, campTitle(x) + ' — ' + planName(x), pl.id)).join('') + opt('custom', t('Custom plan') + (pl.id === 'custom' ? ' — ' + planName(pl) : ''), pl.id) + '</select></label></div><div class="kn"><s>' + (s.fin < s.price ? money(s.price) : '') + '</s><b>' + money(s.pay) + '</b><small class="gold">' + t('Benefit') + ' ' + money(s.benefit) + '</small><span><button class="mini" data-ed="' + i + '">' + t('Calculate') + '</button><button class="mini" data-rm="' + i + '">' + t('Remove') + '</button></span></div></li>'}).join('');
  const L = KPL;
  view.innerHTML = '<section class="band ivory top"><div class="wrap kpw"><div class="kpmain"><h1>' + t('Offer builder') + '</h1>' + (its.length ? '<ul class="kits">' + itemHTML + '</ul>' : '<p class="empty">' + t('The offer is empty. Add units from the catalogue.') + ' <a class="btn line sm" href="#find">' + t('Open the catalogue') + '</a></p>') +
    '<h3>' + t('Include') + '</h3><p class="toggles">' + [['plan', 'Floor plan'], ['ints', 'Interiors'], ['sched', 'Payment schedule'], ['cmp', 'Offer comparison'], ['about', 'About the project']].map(([k, l]) => '<label class="tg"><input type="checkbox" data-sec="' + k + '"' + (sec[k] ? ' checked' : '') + '><span>' + t(l) + '</span></label>').join('') + '</p>' +
    '<h3>' + t('Message') + '</h3><textarea id="k-msg" rows="9" readonly>' + esc(waText()) + '</textarea></div>' +
    '<aside class="kpside"><h3>' + t('Client') + '</h3><label>' + t('Client name') + '<input id="k-client" value="' + esc(OFFER.client) + '" autocomplete="off"></label><label>' + t('Client WhatsApp') + '<input id="k-phone" type="tel" inputmode="tel" value="' + esc(OFFER.phone) + '" placeholder="+7 900 000 00 00"></label><label>' + t('Offer language') + '<span class="seg">' + L.map(([v, n]) => '<button data-kl="' + v + '" aria-pressed="' + (OFFER.lang === v) + '">' + n + '</button>').join('') + '</span></label><label>' + t('Note to the client') + '<textarea id="k-note" rows="3">' + esc(OFFER.note) + '</textarea></label>' +
    '<h3>' + t('Your details') + '</h3><label>' + t('Your name') + '<input id="a-name" value="' + esc(AGENT.name) + '" autocomplete="name"></label><label>' + t('Your phone') + '<input id="a-phone" type="tel" value="' + esc(AGENT.phone) + '"></label><label>' + t('Agency') + '<input id="a-ag" value="' + esc(AGENT.agency) + '"></label>' +
    '<div class="kbtn"><button class="btn wa" id="k-send"' + (its.length ? '' : ' disabled') + '>' + ic('wa') + ' ' + t('Send to WhatsApp') + '</button><button class="btn line" id="k-prev"' + (its.length ? '' : ' disabled') + '>' + ic('eye') + ' ' + t('Preview PDF') + '</button><button class="btn line" id="k-dl"' + (its.length ? '' : ' disabled') + '>' + ic('dl') + ' ' + t('Download PDF') + '</button><button class="btn line" id="k-copy">' + ic('copy') + ' ' + t('Copy message') + '</button></div><p class="muted small">' + t('On a phone the PDF goes straight into WhatsApp. On a computer it downloads and WhatsApp opens with the message — attach the file.') + '</p><p id="k-st" class="muted small" role="status"></p></aside></div></section>' + (its.length ? '<div class="kpfab"><button class="btn wa" id="k-send2">' + ic('wa') + ' ' + t('Send to WhatsApp') + '</button></div>' : '');
  const upd = () => {saveOffer(); store.set('nl-agent', AGENT); $('#k-msg').value = waText()};
  $('#k-client').oninput = e => {OFFER.client = e.target.value; upd()}; $('#k-phone').oninput = e => {OFFER.phone = e.target.value; upd()}; $('#k-note').oninput = e => {OFFER.note = e.target.value; upd()};
  $('#a-name').oninput = e => {AGENT.name = e.target.value; upd()}; $('#a-phone').oninput = e => {AGENT.phone = e.target.value; upd()}; $('#a-ag').oninput = e => {AGENT.agency = e.target.value; upd()};
  $$('[data-kl]').forEach(b => b.onclick = () => {OFFER.lang = b.dataset.kl; saveOffer(); renderKP()});
  $$('[data-sec]').forEach(c => c.onchange = () => {OFFER.sec[c.dataset.sec] = c.checked ? 1 : 0; saveOffer()});
  $$('[data-rm]').forEach(b => b.onclick = () => {OFFER.items.splice(+b.dataset.rm, 1); saveOffer(); renderKP()});
  $$('[data-ed]').forEach(b => b.onclick = () => openUnit(UBY[OFFER.items[+b.dataset.ed].id]));
  $$('select[data-pl]').forEach(s => s.onchange = () => {const it = OFFER.items[+s.dataset.pl], u = UBY[it.id]; it.pl = s.value === 'custom' ? {...CUSTOM0(u)} : {id:s.value}; saveOffer(); renderKP(); if (s.value === 'custom') openUnit(u)});
  $('#k-copy').onclick = async () => {try {await navigator.clipboard.writeText(waText()); toast(t('Copied'))} catch (e) {const ta = $('#k-msg'); ta.select(); toast(t('Copied'))}};
  if (its.length) {$('#k-prev').onclick = preview; $('#k-dl').onclick = () => build().then(b => b && save(b)); $('#k-send').onclick = send; $('#k-send2').onclick = send}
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

badge(); setLang(LANG);
}
