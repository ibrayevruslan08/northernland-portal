/* NorthernLAND commercial offer: A4 pages drawn on canvas, written into a PDF without libraries.
   PDFK.make(offer, agent, H) → {blob, pages, thumbs}. offer.show: the sections; offer.brand 'agent': the agency's logo, the developer is not named.
   agent: whose contacts go to the client, null for the developer's only. H: the portal's functions (app.js). */
{
const W = 1240, HH = 1754, M = 84;
const C = {teal:'#033536', teal2:'#0c4b4c', brass:'#b8925a', brass2:'#dcc08f', brass3:'#8e6a33', ivory:'#f5f1e8', paper:'#ffffff', ink:'#14201f', mute:'#5d6967', line:'#e3ddd0', wa:'#1fa855'};
const SERIF = '"Cormorant Garamond", Georgia, serif', SANS = 'Manrope, "Segoe UI", Arial, sans-serif';
const IMG = {};
let FX = null; /* currency of the KP (fx.js); null when the offer is in pounds */
const load = src => IMG[src] || (IMG[src] = new Promise(res => {const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src}));
let fontsReady = null;
const fonts = () => fontsReady || (fontsReady = (async () => {
  if (!document.fonts || !document.fonts.load) return;
  const probe = 'AaŞşİıĞğ Яя Жж £€$₺₸0';
  try {await Promise.race([Promise.all(['500 40px "Cormorant Garamond"', '600 40px "Cormorant Garamond"', '700 40px "Cormorant Garamond"', 'italic 500 40px "Cormorant Garamond"', '400 20px Manrope', '500 20px Manrope', '600 20px Manrope', '700 20px Manrope', '800 20px Manrope'].map(f => document.fonts.load(f, probe))), new Promise(r => setTimeout(r, 4000))])} catch (e) {}
})());
const font = (ctx, w, s, fam = SANS, it = '') => ctx.font = it + w + ' ' + s + 'px ' + fam;
function text(ctx, s, x, y, o = {}){
  ctx.save(); font(ctx, o.w || 400, o.s || 24, o.f || SANS, o.i ? 'italic ' : ''); ctx.fillStyle = o.c || C.ink; ctx.textAlign = o.a || 'left'; ctx.textBaseline = 'alphabetic';
  s = String(s ?? ''); if (FX && !o.raw) s = FX.lt(s);
  if (o.max) {let sz = o.s || 24; while (ctx.measureText(s).width > o.max && sz > (o.min || 12)) {sz -= 1; font(ctx, o.w || 400, sz, o.f || SANS, o.i ? 'italic ' : '')} if (ctx.measureText(s).width > o.max) {while (s.length > 1 && ctx.measureText(s + '…').width > o.max) s = s.slice(0, -1); s += '…'}}
  ctx.fillText(s, x, y); const w = ctx.measureText(s).width; ctx.restore(); return w;
}
function wrap(ctx, s, x, y, maxW, lh, o = {}){
  ctx.save(); font(ctx, o.w || 400, o.s || 24, o.f || SANS, o.i ? 'italic ' : ''); ctx.fillStyle = o.c || C.ink;
  const lines = []; (FX && !o.raw ? FX.lt(String(s ?? '')) : String(s ?? '')).split('\n').forEach(par => {let cur = ''; par.split(FX ? FX.sp : /\s+/).forEach(wd => {const tt = cur ? cur + ' ' + wd : wd; if (ctx.measureText(tt).width > maxW && cur) {lines.push(cur); cur = wd} else cur = tt}); lines.push(cur)});
  const ml = o.lines || 99, out = lines.slice(0, ml); if (lines.length > ml) out[ml - 1] = out[ml - 1].replace(/\s*\S*$/, '') + '…';
  out.forEach((l, i) => ctx.fillText(l, x, y + i * lh)); ctx.restore(); return y + out.length * lh;
}
const rr = (ctx, x, y, w, h, r) => {ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath()};
function box(ctx, x, y, w, h, r, fill, stroke){rr(ctx, x, y, w, h, r); if (fill) {ctx.fillStyle = fill; ctx.fill()} if (stroke) {ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke()}}
function cover(ctx, im, x, y, w, h, r = 0, fy = .5){
  if (!im) {box(ctx, x, y, w, h, r, C.ivory); return}
  ctx.save(); if (r) {rr(ctx, x, y, w, h, r); ctx.clip()} else {ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip()}
  const s = Math.max(w / im.width, h / im.height), dw = im.width * s, dh = im.height * s;
  ctx.drawImage(im, x + (w - dw) / 2, y + (h - dh) * fy, dw, dh); ctx.restore();
}
function contain(ctx, im, x, y, w, h){if (!im) return; const s = Math.min(w / im.width, h / im.height), dw = im.width * s, dh = im.height * s; ctx.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh)}
const page = (bg = C.paper) => {const c = document.createElement('canvas'); c.width = W; c.height = HH; const ctx = c.getContext('2d'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, HH); return [c, ctx]};
const kicker = (ctx, s, x, y, c = C.brass3) => text(ctx, s, x, y, {s:19, w:800, c});
function button(ctx, links, pg, s, x, y, url, o = {}){
  ctx.save(); font(ctx, 700, 22, SANS); const w = ctx.measureText(s).width + 64; ctx.restore();
  const bx = o.a === 'right' ? x - w : x;
  box(ctx, bx, y, w, 62, 31, o.bg || C.brass); text(ctx, s, bx + w / 2, y + 40, {a:'center', s:22, w:700, c:o.c || C.ink});
  if (url) links.push({pg, x:bx, y, w, h:62, url}); return w;
}
function strike(ctx, s, x, y, o){const w = text(ctx, s, x, y, o); ctx.save(); ctx.fillStyle = o.c; const x0 = o.a === 'right' ? x - w : x; ctx.fillRect(x0, y - (o.s || 24) * .32, w, 2); ctx.restore()}

async function pages(OFFER, ME, H){
  const l = OFFER.lang || 'ru', wl = OFFER.brand === 'agent', own = s => wl ? H.noName(s, l) : s, sec = OFFER.show || {};
  const TL = (k, v) => own(H.TL(l, k, v)), money = v => FX ? FX.lt(H.money(v)) : H.money(v);
  const AGENT = ME ? {name:[ME.fn, ME.ln].filter(Boolean).join(' '), agency:ME.agency || '', phone:ME.phone || ''} : {};
  /* the project as the client sees it */
  const PR = {}, proj = id => PR[id] || (PR[id] = (p => wl ? {...p, name:own(p.name), lead:{[l]:own(p.lead[l])}, desc:{[l]:own(p.desc[l])}, facts:p.facts.map(f => ({[l]:own(f[l])})), tour:''} : p)(H.PBY[id]));
  const items = OFFER.items.map(it => {const u = H.UBY[it.key]; if (!u) return null; const pl = H.findPlan(u, it.plan.id, it.plan); return {u, p:proj(u.pid), pl, s:H.schedule(u, pl), ti:H.tinfo(u)}}).filter(Boolean);
  if (!items.length) return {canvases:[], links:[]};
  const keys = new Set(['logo-w', 'logo-d', 'map-cyprus']);
  items.forEach(({p, ti}) => {keys.add(p.hero); p.gallery.slice(0, 4).forEach(k => keys.add(k)); (ti.ints || []).forEach(k => keys.add(k)); if (ti.plan) keys.add(ti.plan); if (p.site) keys.add(p.site)});
  const src = k => k === 'logo-w' ? 'img/nl-logo-white.png' : k === 'logo-d' ? 'img/nl-logo-dark.png' : H.img(k);
  const im = {}; let mark = null;
  await Promise.all([fonts(), ...[...keys].map(async k => im[k] = await load(src(k))), wl && ME && ME.logo ? load(ME.logo).then(i => mark = i) : 0]);
  FX = window.KPFX ? window.KPFX.pdf(OFFER) : null;
  /* the agency's logo stands on a white plate on dark pages; without a logo its name is written */
  const agency = (ctx, x, y, h, dark) => {
    if (!mark) return text(ctx, ME ? ME.agency : '', x, y + h * .86, {s:h, w:700, f:SERIF, c:dark ? C.teal : '#fff', max:560, min:18});
    const bh = dark ? h * 1.7 : h * 2.1, k = Math.min(bh / mark.height, bh * 4.4 / mark.width), w = mark.width * k, ih = mark.height * k, cy = y + h / 2;
    if (dark) {ctx.drawImage(mark, x, cy - ih / 2, w, ih); return w}
    box(ctx, x, cy - bh / 2 - 12, w + 40, bh + 24, 14, '#fff'); ctx.drawImage(mark, x + 20, cy - ih / 2, w, ih); return w + 40;
  };
  const logo = (ctx, x, y, h, dark) => {if (wl) return agency(ctx, x, y, h, dark); const g = im[dark ? 'logo-d' : 'logo-w']; if (g) ctx.drawImage(g, x, y, h * g.width / g.height, h); else text(ctx, 'NorthernLAND', x, y + h, {s:h, w:700, f:SERIF, c:dark ? C.teal : '#fff'})};
  const out = [], links = [], D = H.D.company, dateS = H.fdate(H.today(), l), upd = H.fdate(H.UPD, l);
  const projs = [...new Set(items.map(i => i.p))];
  const header = (ctx, right) => {logo(ctx, M, 54, 30, 1); text(ctx, right, W - M, 80, {a:'right', s:18, w:700, c:C.mute, max:620}); ctx.fillStyle = C.brass; ctx.fillRect(M, 116, W - 2 * M, 2)};

  /* cover */
  {
    const [c, ctx] = page(C.teal); const pg = out.length; out.push(c);
    cover(ctx, im[items[0].p.hero], 0, 0, W, 1080, 0, .5);
    let g = ctx.createLinearGradient(0, 0, 0, 240); g.addColorStop(0, 'rgba(3,53,54,.85)'); g.addColorStop(1, 'rgba(3,53,54,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 240);
    g = ctx.createLinearGradient(0, 700, 0, 1080); g.addColorStop(0, 'rgba(3,53,54,0)'); g.addColorStop(1, C.teal); ctx.fillStyle = g; ctx.fillRect(0, 700, W, 382);
    logo(ctx, M, 66, 44);
    text(ctx, TL('Commercial offer'), W - M, 100, {a:'right', s:22, w:700, c:C.brass2});
    let y = 960;
    kicker(ctx, OFFER.client ? TL('Prepared for {n}', {n:OFFER.client}) : TL('Personal offer'), M, y, C.brass2);
    text(ctx, projs.map(p => p.name).join(' · '), M, y + 104, {s:108, w:600, f:SERIF, c:'#fff', max:W - 2 * M, min:56});
    text(ctx, projs.map(p => p.place[l]).join(' · '), M, y + 156, {s:27, w:500, c:'#cfe0dd', max:W - 2 * M});
    y += 210; ctx.fillStyle = 'rgba(220,192,143,.5)'; ctx.fillRect(M, y, W - 2 * M, 2); y += 18;
    const show = items.slice(0, 4);
    show.forEach(({p, u, s, pl}) => {
      text(ctx, (projs.length > 1 ? p.name + ' · ' : '') + H.typeL(u, l), M, y + 50, {s:42, w:600, f:SERIF, c:'#fff', max:620});
      text(ctx, H.unitName(u, l) + (u.tot ? ' · ' + u.tot + ' m²' : ''), M, y + 88, {s:21, w:500, c:'#a9c0bd', max:620});
      if (s.pay < s.price) strike(ctx, money(s.price), W - M, y + 20, {a:'right', s:22, w:500, c:'#8fa9a6'});
      text(ctx, money(s.pay), W - M, y + 68, {a:'right', s:54, w:700, f:SERIF, c:C.brass2});
      const sub = [s.benefit > 0 ? TL('Benefit') + ' ' + money(s.benefit) : '', pl.furn ? TL('Full furniture') : ''].filter(Boolean).join(' + ');
      if (sub) text(ctx, sub, W - M, y + 98, {a:'right', s:20, w:700, c:'#e9dcc2', max:520});
      y += 124;
    });
    if (items.length > show.length) text(ctx, TL('and {n} more', {n:items.length - show.length}), M, y + 30, {s:22, w:600, c:'#a9c0bd'});
    if (FX && items.length < 4) text(ctx, FX.cover(H.money(items.reduce((a, i) => a + i.s.pay, 0)), items.length > 1), M, HH - 104, {s:18, w:500, c:'#a9c0bd', max:W - 2 * M, raw:1});
    text(ctx, dateS + (AGENT.name ? '  ·  ' + AGENT.name + (AGENT.agency ? ', ' + AGENT.agency : '') : '') + (FX && items.length > 3 ? '  ·  ' + FX.rate : ''), M, HH - 64, {s:20, w:500, c:'#8fa9a6', max:W - 2 * M - 320});
    if (!wl) {text(ctx, D.web, W - M, HH - 64, {a:'right', s:20, w:700, c:C.brass2}); links.push({pg, x:W - M - 300, y:HH - 94, w:300, h:44, url:'https://' + D.web})}
  }

  for (const {p, u, pl, s, ti} of items) {
    const right = p.name + ' · ' + H.typeL(u, l);
    /* unit page */
    {
      const [c, ctx] = page(); out.push(c);
      header(ctx, right);
      kicker(ctx, p.name + ' · ' + p.place[l], M, 178);
      text(ctx, H.typeL(u, l), M, 250, {s:66, w:600, f:SERIF, max:W - 2 * M - 300, min:40});
      text(ctx, H.unitName(u, l), M, 292, {s:22, w:600, c:C.mute, max:W - 2 * M});
      const hero = (ti.ints || []).find(k => im[k]) && sec.real ? ti.ints[0] : p.gallery[0];
      cover(ctx, im[hero] || im[p.hero], M, 322, W - 2 * M, 470, 20, .5);
      // price tag
      const has = s.pay < s.price, bh = has ? 138 : 112;
      ctx.save(); font(ctx, 700, 58, SERIF); const pw = Math.max(ctx.measureText(money(s.pay)).width, 240) + 70; ctx.restore();
      const by = 792 - 26 - bh;
      box(ctx, M + 26, by, pw, bh, 16, 'rgba(3,53,54,.93)');
      const pn = text(ctx, TL('Price') + (pl.disc ? ' · −' + pl.disc + '%' : ''), M + 61, by + 36, {s:17, w:800, c:C.brass2});
      if (FX) text(ctx, H.money(s.pay), M + 26 + pw - 35, by + 36, {a:'right', s:17, w:700, c:'#cfe0dd', max:pw - 82 - pn, raw:1});
      text(ctx, money(s.pay), M + 61, by + 92, {s:58, w:700, f:SERIF, c:'#fff'});
      if (has) text(ctx, TL('instead of') + ' ' + money(s.price), M + 61, by + 124, {s:18, w:500, c:'#a9c0bd'});
      // specs
      const sp = [[TL('Type'), H.typeL(u, l)], [TL('Total area'), H.area(u)], u.net ? [TL('Net'), u.net + ' m²'] : null, u.bal || u.ter ? [TL('Balcony') + ' / ' + TL('Terrace'), (u.bal || 0) + ' / ' + (u.ter || 0) + ' m²'] : null, [TL('Floor'), String(u.f)], u.d ? [TL('Orientation'), H.dirL(u.d, l)] : null, [TL('Handover'), H.handover(u, l)], [TL('Unit code'), u.id]].filter(Boolean).slice(0, 8);
      const cols = 4, gw = 14, bw = (W - 2 * M - gw * (cols - 1)) / cols, bhh = 96;
      let y = 818;
      sp.forEach((x, i) => {const cx = M + (i % cols) * (bw + gw), cy = y + Math.floor(i / cols) * (bhh + gw); box(ctx, cx, cy, bw, bhh, 14, C.ivory); text(ctx, x[0], cx + 20, cy + 34, {s:16, w:700, c:C.mute, max:bw - 36}); text(ctx, x[1], cx + 20, cy + 74, {s:26, w:700, max:bw - 36, min:15})});
      y += Math.ceil(sp.length / cols) * (bhh + gw) + 12;
      y = wrap(ctx, p.desc[l], M, y + 26, W - 2 * M, 33, {s:21, w:500, c:C.ink, lines:4}) + 6;
      const avail = HH - 96 - y, ints = sec.real ? (ti.ints || []).filter(k => im[k] && k !== hero).slice(0, 2) : [];
      if (avail > 220) {
        if (sec.plans && ti.plan && im[ti.plan]) {
          const pwid = ints.length ? Math.round((W - 2 * M) * .6) : W - 2 * M;
          kicker(ctx, TL('Floor plan'), M, y + 22);
          box(ctx, M, y + 40, pwid, avail - 40, 16, '#fff', C.line); contain(ctx, im[ti.plan], M + 16, y + 56, pwid - 32, avail - 72);
          if (ints.length) {const ix = M + pwid + 20, iw = W - M - ix, n = ints.length, ih = (avail - 40 - 14 * (n - 1)) / n; kicker(ctx, TL('Interiors'), ix, y + 22); ints.forEach((k, i) => cover(ctx, im[k], ix, y + 40 + i * (ih + 14), iw, ih, 16))}
        } else {
          const ks = ints.length ? ints : p.gallery.slice(1, 3).filter(k => im[k]);
          if (ks.length) {kicker(ctx, TL(ints.length ? 'Interior design concept' : 'Gallery'), M, y + 22); const iw = (W - 2 * M - 14 * (ks.length - 1)) / ks.length; ks.forEach((k, i) => cover(ctx, im[k], M + i * (iw + 14), y + 40, iw, avail - 40, 16))}
        }
      }
      if (ints.length || (ti.plan && sec.plans)) text(ctx, TL('Renders show the design concept; finishes may differ.'), W - M, HH - 60, {a:'right', s:15, w:500, c:C.mute});
    }

    /* offer & payment page */
    if (sec.schedule) {
      const [c, ctx] = page(); out.push(c);
      header(ctx, right);
      kicker(ctx, TL('Your offer'), M, 178);
      text(ctx, own(H.campTitle(pl, l)), M, 246, {s:60, w:600, f:SERIF, max:W - 2 * M, min:36});
      let y = wrap(ctx, H.planName(pl, l), M, 290, W - 2 * M, 30, {s:21, w:600, c:C.mute, lines:2}) + 10;
      // benefit panel
      const ex = H.extras(pl, s, l).map(own), lines = [s.fin < s.price ? [TL('Saving on price') + ' (−' + pl.disc + '%)', money(s.price - s.fin)] : null, s.dedA ? [TL('Deduction at handover'), money(s.dedA)] : null, s.rgA ? [TL('Rental income {y} yrs', {y:pl.rgY}) + ' · ' + pl.rgR + '%', money(s.rgA)] : null].filter(Boolean);
      const other = ex.filter(x => !/%/.test(x));
      const ph = Math.max(220, 70 + (lines.length + other.length) * 42);
      box(ctx, M, y, W - 2 * M, ph, 22, C.teal);
      text(ctx, TL('Your benefit'), M + 40, y + 62, {s:20, w:800, c:C.brass2});
      text(ctx, money(s.benefit), M + 40, y + 140, {s:88, w:700, f:SERIF, c:'#fff', max:440});
      if (pl.furn) text(ctx, '+ ' + TL('Full furniture'), M + 40, y + 186, {s:22, w:700, c:C.brass2, max:440});
      let ly = y + 62; const lx = M + 520, rx = W - M - 40;
      lines.forEach(([a, b]) => {text(ctx, a, lx, ly, {s:20, w:600, c:'#d7e3e1', max:rx - lx - 170}); text(ctx, b, rx, ly, {a:'right', s:22, w:800, c:'#fff'}); ly += 42});
      other.forEach(x => {ctx.fillStyle = C.brass2; ctx.beginPath(); ctx.arc(lx + 6, ly - 7, 5, 0, 7); ctx.fill(); text(ctx, x, lx + 22, ly, {s:19, w:600, c:'#d7e3e1', max:rx - lx - 22}); ly += 42});
      y += ph + 24;
      // key figures
      const k = [[TL('Price after discount'), money(s.fin), 0], [TL('Down payment') + ' ' + pl.down + '%', money(s.downA), 0], s.monthly ? [TL('Monthly') + ' × ' + s.n, money(s.monthly), 1] : s.keysA > .5 ? [TL('On handover (keys)'), money(s.keysA), 0] : null, s.postM ? [TL('After keys') + ' × ' + (pl.postN || 12), money(s.postM), 1] : null].filter(Boolean);
      const kw = (W - 2 * M - 14 * (k.length - 1)) / k.length;
      k.forEach(([a, b, hl], i) => {const kx = M + i * (kw + 14); box(ctx, kx, y, kw, 116, 16, hl ? '#e9f0ef' : C.ivory); text(ctx, a, kx + 22, y + 40, {s:16, w:700, c:C.mute, max:kw - 40}); text(ctx, b, kx + 22, y + 94, {s:42, w:700, f:SERIF, c:C.ink, max:kw - 40})});
      y += 146;
      // composition bar
      const midP = s.midA ? Math.round(s.midA / s.fin * 100) : 0, keyP = Math.round(s.keysA / s.fin * 100), dedP = pl.ded || 0;
      const seg = [[pl.down, TL('Down'), C.teal, '#fff'], [midP, TL('Until keys'), C.brass, C.ink], [keyP, TL('Keys'), C.brass2, C.ink], [dedP, '−' , '#d8e4e2', C.teal], [pl.post || 0, TL('After keys'), '#c7d8d5', C.teal]].filter(x => x[0] > 0);
      let bx = M; const bwid = W - 2 * M, tot = seg.reduce((a, b) => a + b[0], 0) || 100;
      ctx.save(); rr(ctx, M, y, bwid, 52, 26); ctx.clip();
      seg.forEach(([v, lb, bg, fg]) => {const w = bwid * v / tot; ctx.fillStyle = bg; ctx.fillRect(bx, y, w + 1, 52); text(ctx, (w > 200 ? lb + ' ' : '') + v + '%', bx + w / 2, y + 34, {a:'center', s:18, w:800, c:fg, max:w - 8}); bx += w});
      ctx.restore(); y += 84;
      // table
      const rows = H.compress(s, l), cx = [M + 22, M + 330, W - M - 22];
      box(ctx, M, y, W - 2 * M, 54, 12, C.teal);
      text(ctx, TL('Date'), cx[0], y + 35, {s:16, w:800, c:C.brass2}); text(ctx, TL('Payment'), cx[1], y + 35, {s:16, w:800, c:C.brass2}); text(ctx, TL('Amount'), cx[2], y + 35, {a:'right', s:16, w:800, c:C.brass2});
      y += 54;
      const maxRows = Math.max(3, Math.floor((HH - 300 - y) / 56)), shown = rows.slice(0, maxRows);
      shown.forEach((r, i) => {if (i % 2) {ctx.fillStyle = C.ivory; ctx.fillRect(M, y, W - 2 * M, 56)} const xc = r.g === 'x' ? C.brass3 : C.ink; text(ctx, r.d, cx[0], y + 36, {s:19, w:600, c:xc, max:290}); text(ctx, r.t, cx[1], y + 36, {s:19, w:500, c:xc, max:cx[2] - cx[1] - 170}); text(ctx, money(r.a), cx[2], y + 36, {a:'right', s:21, w:800, c:xc}); y += 56});
      if (rows.length > shown.length) {text(ctx, TL('and {n} more', {n:rows.length - shown.length}), cx[1], y + 34, {s:18, w:600, c:C.mute}); y += 50}
      ctx.fillStyle = C.brass; ctx.fillRect(M, y + 6, W - 2 * M, 2);
      text(ctx, TL('Total'), cx[1], y + 52, {s:24, w:800}); text(ctx, money(s.pay), cx[2], y + 56, {a:'right', s:44, w:700, f:SERIF});
      y += 90;
      const notes = [TL('Prices as of {d}, subject to availability at reservation.', {d:upd}), TL('Dates are indicative and follow the signing date.'), pl.rgY ? TL('Rental income is paid annually at the end of each year.') + ' ' + D.rgTerms[l] : pl.mng ? D.rgTerms[l] : '', pl.id === 'custom' ? TL('Custom plans and discounts need the developer\'s approval.') : ''].filter(Boolean);
      const nh = notes.length * 40 + 44, nb = HH - 76 - nh;
      const gap = nb - 24 - (y + 20);
      const cs = H.costs(u, s.fin), csT = cs.reduce((a, c) => a + c.amt, 0), csH = 172 + cs.length * 46;
      if (sec.extras && gap > csH) {
        const by = y + 20; box(ctx, M, by, W - 2 * M, csH, 18, C.ivory);
        text(ctx, TL("Buyer's additional costs").toUpperCase(), M + 28, by + 44, {s:15, w:800, c:C.brass3});
        text(ctx, '≈ ' + money(csT), W - M - 28, by + 46, {a:'right', s:30, w:700, f:SERIF, c:C.ink});
        let cy = by + 92;
        cs.forEach(c => {text(ctx, TL(c.k), M + 28, cy, {s:19, w:700, c:C.ink, max:360}); text(ctx, TL(c.w), M + 400, cy, {s:16, w:500, c:C.mute, max:400}); text(ctx, c.pct ? H.pctL(c.pct, l) : TL('from {s}', {s:money(c.gbp)}), W - M - 200, cy, {a:'right', s:18, w:700, c:C.mute}); text(ctx, money(c.amt), W - M - 28, cy, {a:'right', s:20, w:800, c:C.ink}); cy += 46});
        text(ctx, TL('Price + costs'), M + 28, cy + 4, {s:19, w:800, c:C.ink}); text(ctx, money(s.fin + csT), W - M - 28, cy + 6, {a:'right', s:28, w:700, f:SERIF, c:C.ink});
        wrap(ctx, H.costsNote(l), M + 28, cy + 38, W - 2 * M - 56, 20, {s:14, w:500, c:C.mute, lines:2});
        const rest = gap - csH - 24; if (rest > 240) {const gk = p.gallery.filter(k => im[k])[2] || p.hero; cover(ctx, im[gk], M, by + csH + 24, W - 2 * M, Math.min(rest, 620), 18, .5)}
      } else if (gap > 240) {const gk = p.gallery.filter(k => im[k])[2] || p.hero; cover(ctx, im[gk], M, y + 20, W - 2 * M, Math.min(gap, 620), 18, .5)}
      let ny = Math.max(y + 40, nb + 50);
      box(ctx, M, ny - 50, W - 2 * M, nh, 16, C.ivory);
      notes.forEach(n => ny = wrap(ctx, '•  ' + n, M + 26, ny, W - 2 * M - 52, 28, {s:18, w:500, c:C.mute, lines:2}) + 8);
    }

    /* comparison */
    const cmp = H.compare(u);
    if (sec.cmp && cmp.length > 1) {
      const [c, ctx] = page(); out.push(c);
      header(ctx, right);
      kicker(ctx, TL('Offer comparison'), M, 178);
      text(ctx, TL('All developer offers for this unit'), M, 246, {s:56, w:600, f:SERIF, max:W - 2 * M, min:34});
      text(ctx, H.typeL(u, l) + ' · ' + H.unitName(u, l) + ' · ' + TL('Price') + ' ' + money(u.p), M, 290, {s:21, w:600, c:C.mute, max:W - 2 * M});
      let y = 330; const cx = [M + 20, W - M - 470, W - M - 250, W - M - 20];
      box(ctx, M, y, W - 2 * M, 54, 12, C.teal);
      [[TL('Option'), 0, 'left'], [TL('Down payment'), 1, 'right'], [TL('You pay'), 2, 'right'], [TL('Benefit'), 3, 'right']].forEach(([s2, i, a]) => text(ctx, s2, cx[i], y + 35, {a, s:16, w:800, c:C.brass2}));
      y += 54;
      const rh = Math.min(96, Math.floor((HH - 140 - y) / cmp.length));
      const best = Math.max(...cmp.map(r => r.s.benefit));
      cmp.forEach((r, i) => {
        const on = r.pl.id === pl.id;
        if (on) box(ctx, M, y + 3, W - 2 * M, rh - 6, 12, '#e9f0ef', C.teal2); else if (i % 2) {ctx.fillStyle = C.ivory; ctx.fillRect(M, y, W - 2 * M, rh)}
        const big = rh >= 70;
        text(ctx, H.campTitle(r.pl, l) + (on ? '  ✓' : ''), cx[0], y + (big ? rh / 2 - 4 : rh / 2 + 7), {s:big ? 21 : 18, w:800, c:C.ink, max:cx[1] - cx[0] - 190});
        if (big) text(ctx, H.planName(r.pl, l), cx[0], y + rh / 2 + 24, {s:16, w:500, c:C.mute, max:cx[1] - cx[0] - 190});
        const my = y + rh / 2 + 8;
        text(ctx, money(r.s.downA), cx[1], my, {a:'right', s:20, w:600}); text(ctx, money(r.s.pay), cx[2], my, {a:'right', s:21, w:700});
        text(ctx, money(r.s.benefit), cx[3], my, {a:'right', s:22, w:800, c:r.s.benefit === best ? C.brass3 : C.ink});
        if (r.pl.furn) text(ctx, '+ ' + TL('Full furniture').toLowerCase(), cx[3], my + 22, {a:'right', s:14, w:600, c:C.mute});
        y += rh;
      });
      text(ctx, TL('Benefit') + ' = ' + TL('Saving on price').toLowerCase() + ' + ' + TL('Deduction at handover').toLowerCase() + ' + ' + TL('Rental income {y} yrs', {y:'N'}).toLowerCase(), M, Math.min(y + 44, HH - 70), {s:16, w:500, c:C.mute, max:W - 2 * M});
    }
  }

  /* project pages */
  if (sec.project) for (const p of projs) {
    const [c, ctx] = page(); const pg = out.length; out.push(c);
    header(ctx, p.name + ' · ' + TL('About the project'));
    kicker(ctx, p.place[l], M, 178);
    text(ctx, p.name, M, 248, {s:66, w:600, f:SERIF, max:W - 2 * M - 360});
    if (p.tour) button(ctx, links, pg, TL('Virtual tour 360°'), W - M, 196, p.tour, {a:'right'});
    const g = p.gallery.filter(k => im[k]);
    cover(ctx, im[g[0]] || im[p.hero], M, 284, 700, 520, 18);
    cover(ctx, im[g[1]] || im[p.hero], M + 716, 284, W - 2 * M - 716, 252, 18);
    cover(ctx, im[g[2]] || im[p.hero], M + 716, 552, W - 2 * M - 716, 252, 18);
    let y = wrap(ctx, p.lead[l], M, 870, W - 2 * M, 44, {s:34, w:600, f:SERIF, i:1, lines:2}) + 16;
    const colW = (W - 2 * M - 50) / 2;
    let yl = y, yr = y;
    kicker(ctx, TL('Amenities'), M, yl); yl += 14;
    let ax = M; yl += 18;
    p.amen.forEach(a => {ctx.save(); font(ctx, 600, 18, SANS); const w = ctx.measureText(TL(a)).width + 32; ctx.restore(); if (ax + w > M + colW) {ax = M; yl += 52} box(ctx, ax, yl, w, 42, 21, null, C.line); text(ctx, TL(a), ax + 16, yl + 28, {s:18, w:600}); ax += w + 10});
    yl += 60;
    p.facts.slice(0, 6).forEach(f => {ctx.fillStyle = C.brass; ctx.beginPath(); ctx.arc(M + 7, yl + 14, 6, 0, 7); ctx.fill(); text(ctx, f[l], M + 26, yl + 21, {s:19, w:600, max:colW - 30}); yl += 38});
    const rx = M + colW + 50;
    kicker(ctx, TL('Nearby') + ' · ' + TL('Driving time, minutes').toLowerCase(), rx, yr); yr += 10;
    p.near.slice(0, 9).forEach(([n, m]) => {yr += 46; text(ctx, TL(n), rx, yr, {s:20, w:600, max:colW - 120}); text(ctx, m + ' ' + TL('min'), rx + colW, yr, {a:'right', s:20, w:800, c:C.brass3}); ctx.fillStyle = C.line; ctx.fillRect(rx, yr + 16, colW, 1)});
    yr += 56;
    if (yr < HH - 120) button(ctx, links, pg, TL('Open in Google Maps'), rx, yr - 10, p.maps, {bg:C.teal, c:'#fff'});
    const my = Math.max(yl, yr + 70) + 10, mh = HH - 90 - my;
    if (mh > 200) {const mk = p.site && im[p.site] ? p.site : wl ? p.gallery.filter(k => im[k])[3] || p.hero : 'map-cyprus'; /* the map names the developer's projects */ box(ctx, M, my, W - 2 * M, mh, 18, '#fff', C.line); ctx.save(); rr(ctx, M, my, W - 2 * M, mh, 18); ctx.clip(); contain(ctx, im[mk], M + 6, my + 6, W - 2 * M - 12, mh - 12); ctx.restore()}
  }

  /* closing */
  {
    const [c, ctx] = page(C.teal); const pg = out.length; out.push(c);
    const p0 = items[0].p; cover(ctx, im[p0.gallery[1]] || im[p0.hero], 0, 0, W, 720, 0, .5);
    const g = ctx.createLinearGradient(0, 380, 0, 720); g.addColorStop(0, 'rgba(3,53,54,0)'); g.addColorStop(1, C.teal); ctx.fillStyle = g; ctx.fillRect(0, 380, W, 342);
    let y = 780;
    if (OFFER.note && OFFER.note.trim()) {y = wrap(ctx, '“' + OFFER.note.trim() + '”', M, y + 30, W - 2 * M, 52, {s:42, w:500, f:SERIF, i:1, c:'#fff', lines:4, raw:1}) + 10; if (AGENT.name) text(ctx, '— ' + AGENT.name, M, y + 10, {s:22, w:700, c:C.brass2}); y += 60}
    else {text(ctx, TL('Thank you for your interest'), M, y + 60, {s:64, w:600, f:SERIF, c:'#fff', max:W - 2 * M}); y += 110}
    ctx.fillStyle = 'rgba(220,192,143,.5)'; ctx.fillRect(M, y, W - 2 * M, 2); y += 64;
    const colW = (W - 2 * M - 60) / 2;
    if (ME) {
      let ya = y; kicker(ctx, TL('Your agent'), M, ya, C.brass2); ya += 58;
      if (AGENT.name) {text(ctx, AGENT.name, M, ya, {s:44, w:600, f:SERIF, c:'#fff', max:colW}); ya += 44}
      if (AGENT.agency) {text(ctx, AGENT.agency, M, ya, {s:21, w:500, c:'#a9c0bd', max:colW}); ya += 40}
      if (AGENT.phone) {text(ctx, AGENT.phone, M, ya + 8, {s:26, w:700, c:'#fff', max:colW}); ya += 36; const ph = AGENT.phone.replace(/\D/g, ''); if (ph) {button(ctx, links, pg, TL('Message on WhatsApp'), M, ya + 6, 'https://wa.me/' + ph, {bg:C.wa, c:'#fff'}); ya += 102}}
      if (ME.email) {text(ctx, ME.email, M, ya, {s:21, w:600, c:C.brass2, max:colW}); links.push({pg, x:M, y:ya - 28, w:colW, h:38, url:'mailto:' + ME.email})}
    }
    if (!wl) {
      const cx = ME ? M + colW + 60 : M; let yc = y;
      kicker(ctx, TL('Developer'), cx, yc, C.brass2); yc += 58;
      text(ctx, D.name, cx, yc, {s:24, w:700, c:'#fff', max:colW}); yc += 46;
      D.phones.forEach(ph => {text(ctx, ph, cx, yc, {s:24, w:700, c:'#fff'}); links.push({pg, x:cx, y:yc - 30, w:320, h:40, url:'tel:' + ph.replace(/\s/g, '')}); yc += 40});
      text(ctx, D.web, cx, yc, {s:22, w:700, c:C.brass2}); links.push({pg, x:cx, y:yc - 28, w:400, h:38, url:'https://' + D.web}); yc += 44;
      if (D.wa) {button(ctx, links, pg, TL('Ask on WhatsApp'), cx, yc - 10, 'https://wa.me/' + D.wa, {bg:C.wa, c:'#fff'}); yc += 82}
      wrap(ctx, D.office[l], cx, yc, colW, 28, {s:17, w:500, c:'#8fa9a6', lines:5});
    }
    if (FX) wrap(ctx, FX.note, M, HH - 228, W - 2 * M, 25, {s:17, w:500, c:'#a9c0bd', lines:2, raw:1});
    if (wl) logo(ctx, M, HH - 150, 46);
    else text(ctx, TL('Building in Northern Cyprus since 2003'), W / 2, HH - 150, {a:'center', s:20, w:600, c:'#a9c0bd'});
    const lw = 46 * (im['logo-w'] ? im['logo-w'].width / im['logo-w'].height : 8.86); if (!wl) logo(ctx, W / 2 - lw / 2, HH - 120, 46);
  }

  out.forEach((cv, i) => {if (i === 0 || i === out.length - 1) return; const ctx = cv.getContext('2d'); text(ctx, (i + 1) + ' / ' + out.length, W - M, HH - 30, {a:'right', s:15, w:700, c:C.mute}); const fw = text(ctx, TL('Commercial offer') + ' · ' + dateS + (OFFER.client ? ' · ' + OFFER.client : ''), M, HH - 30, {s:15, w:500, c:C.mute, max:800}); if (FX) text(ctx, '· ' + FX.rate, M + fw + 6, HH - 30, {s:15, w:500, c:C.mute, raw:1})});
  return {canvases:out, links};
}

/* PDF writer: one JPEG per page + link annotations */
function pdf(jpgs, links = []){
  const PW = 595.28, PH = 841.89, enc = new TextEncoder(), parts = [], offs = []; let len = 0;
  const push = x => {const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length};
  const esc = s => s.replace(/[\\()]/g, m => '\\' + m).replace(/[^\x20-\x7e]/g, c => encodeURIComponent(c));
  push('%PDF-1.4\n'); push(new Uint8Array([37, 226, 227, 207, 211, 10]));
  let id = 3; const pageIds = [], objs = [];
  jpgs.forEach((jpg, i) => {const pid = id++, iid = id++, cid = id++; pageIds.push(pid); objs.push({pid, iid, cid, jpg, lk:links.filter(x => x.pg === i).map(x => ({x, aid:id++}))})});
  const obj = (num, body) => {offs[num] = len; push(num + ' 0 obj\n'); body(); push('\nendobj\n')};
  obj(1, () => push('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2, () => push('<< /Type /Pages /Kids [' + pageIds.map(x => x + ' 0 R').join(' ') + '] /Count ' + jpgs.length + ' >>'));
  const sx = PW / W, sy = PH / HH;
  objs.forEach(({pid, iid, cid, jpg, lk}) => {
    obj(pid, () => push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /XObject << /Im0 ' + iid + ' 0 R >> >> /Contents ' + cid + ' 0 R' + (lk.length ? ' /Annots [' + lk.map(a => a.aid + ' 0 R').join(' ') + ']' : '') + ' >>'));
    obj(iid, () => {push('<< /Type /XObject /Subtype /Image /Width ' + W + ' /Height ' + HH + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpg.length + ' >>\nstream\n'); push(jpg); push('\nendstream')});
    const cs = 'q ' + PW + ' 0 0 ' + PH + ' 0 0 cm /Im0 Do Q';
    obj(cid, () => push('<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream'));
    lk.forEach(({x, aid}) => {const r = [x.x * sx, PH - (x.y + x.h) * sy, (x.x + x.w) * sx, PH - x.y * sy].map(v => v.toFixed(2)).join(' '); obj(aid, () => push('<< /Type /Annot /Subtype /Link /Rect [' + r + '] /Border [0 0 0] /A << /S /URI /URI (' + esc(x.url) + ') >> >>'))});
  });
  const xref = len; let xr = 'xref\n0 ' + id + '\n0000000000 65535 f \n';
  for (let i = 1; i < id; i++) xr += String(offs[i] || 0).padStart(10, '0') + ' 00000 n \n';
  push(xr + 'trailer\n<< /Size ' + id + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF');
  return new Blob(parts, {type:'application/pdf'});
}
const jpeg = (cv, q) => new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error('canvas')), 'image/jpeg', q));
/* tw: width of the small pages for the panel */
async function make(OFFER, ME, H, tw = 480){
  const r = await pages(OFFER, ME, H), jpgs = [], thumbs = [];
  for (const cv of r.canvases) {
    const m = document.createElement('canvas'); m.width = tw; m.height = Math.round(tw * HH / W); const x = m.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, m.width, m.height);
    thumbs.push(await jpeg(m, .82)); jpgs.push(await jpeg(cv, .84)); cv.width = cv.height = m.width = m.height = 0;
  }
  return {blob:pdf(await Promise.all(jpgs.map(async b => new Uint8Array(await b.arrayBuffer()))), r.links), pages:jpgs, thumbs};
}
window.PDFK = {make};
}
