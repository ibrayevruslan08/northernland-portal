// End-to-end check with a local copy of the server: node tests/flow.js (needs playwright)
const {chromium} = require('playwright'), {spawn} = require('child_process'), path = require('path'), http = require('http'), fs = require('fs');
const ROOT = path.join(__dirname, '..'), OUT = process.env.OUT || '/tmp/nl-shots';
fs.mkdirSync(OUT, {recursive:true});
const mime = {'.js':'text/javascript', '.css':'text/css', '.html':'text/html', '.jpg':'image/jpeg', '.png':'image/png'};
const site = http.createServer((q, r) => {let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html'; const f = path.join(ROOT, p); if (!fs.existsSync(f)) {r.writeHead(404); return r.end()} r.writeHead(200, {'Content-Type':mime[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(r)}).listen(8791);
const mock = spawn('node', [path.join(__dirname, 'mock/server.js'), path.join(ROOT, 'backend/Code.gs'), '8790'], {stdio:'inherit'});
const ok = (c, m) => {if (!c) {console.error('FAIL:', m); process.exitCode = 1} else console.log('ok:', m)};
const errs = [];
async function page(b, w = 1280, h = 860){
  const c = await b.newContext({viewport:{width:w, height:h}, acceptDownloads:true});
  await c.route('**/config.js*', r => r.fulfill({contentType:'text/javascript', body:"window.NL_API = 'http://localhost:8790/';"}));
  await c.route(/accounts\.google|script\.google/, r => r.abort());
  const p = await c.newPage(); p.on('pageerror', e => errs.push(String(e))); p.on('dialog', d => d.dismiss());
  return p;
}
const LOGIN = 'СМЕНИТЕ-ЛОГИН';
(async () => {
  await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch();
  const a = await page(b);
  await a.goto('http://localhost:8791/');
  ok(await a.locator('#authf').isVisible(), 'sign-in screen shown to a guest');
  ok(!(await a.content()).includes('сервер не подключ'), 'no "server not connected" text');
  await a.screenshot({path:OUT + '/1-gate.jpg', quality:70});
  await a.click('[data-am="reg"]');
  await a.fill('[name=fn]', 'Test'); await a.fill('[name=ln]', 'Agent'); await a.fill('[name=agency]', 'QA Realty'); await a.fill('[name=city]', 'Girne'); await a.fill('[name=email]', 'qa@example.com');
  await a.fill('[name=phone]', '+90 533 111 22 33'); await a.fill('[name=pass]', 'secret1');
  await a.click('#authf button.wide');
  await a.waitForSelector('.pgrid');
  ok(await a.locator('#acct').innerText() !== '', 'registered and signed in');
  await a.goto('http://localhost:8791/#find'); await a.waitForSelector('tr[data-u]');
  const first = await a.locator('tr[data-u]').first().getAttribute('data-u');
  await a.locator('tr[data-u] [data-act=add]').first().click();
  await a.waitForSelector('#drw.on .drw');
  await a.fill('.drw [data-o=client]', 'Ivan Petrov');
  await a.waitForSelector('.drw [data-act=kp-copy]:not([disabled])'); await a.waitForTimeout(3500); // the offer saves itself
  await a.context().grantPermissions(['clipboard-read', 'clipboard-write'], {origin:'http://localhost:8791'});
  await a.click('.drw [data-act=kp-copy]'); await a.waitForTimeout(300);
  const msg = await a.evaluate(() => navigator.clipboard.readText());
  ok(msg.includes('Коммерческое предложение') && msg.includes('Test Agent') && msg.includes('💳'), 'WhatsApp text is formatted with agent details');
  console.log(msg);
  const [dl] = await Promise.all([a.waitForEvent('download'), a.click('.drw [data-act=kp-pdf]')]);
  ok(!!dl, 'PDF downloaded');
  await a.waitForTimeout(1500);
  await a.screenshot({path:OUT + '/2-kp.jpg', quality:70, fullPage:true});
  // second device
  const c = await page(b, 390, 844);
  await c.goto('http://localhost:8791/');
  await c.fill('[name=phone]', '+905331112233'); await c.fill('[name=pass]', 'secret1'); await c.click('#authf button.wide');
  await c.waitForSelector('.pgrid');
  await c.goto('http://localhost:8791/#me'); await c.waitForSelector('.saved, .empty');
  ok((await c.locator('.saved .kit').count()) === 1, 'offer visible from a second device');
  await c.screenshot({path:OUT + '/3-me-mobile.jpg', quality:70, fullPage:true});
  // languages
  for (const l of ['tr', 'pl', 'de', 'en']) {await c.goto('http://localhost:8791/#find'); await c.click('.lang [data-l=' + l + ']'); await c.waitForTimeout(200)}
  await c.click('.lang [data-l=tr]'); await c.goto('http://localhost:8791/#kp'); await c.waitForTimeout(300);
  await c.screenshot({path:OUT + '/4-kp-tr-mobile.jpg', quality:70, fullPage:true});
  // admin
  const d = await page(b);
  await d.goto('http://localhost:8791/#admin');
  await d.fill('[name=login]', LOGIN); await d.fill('[name=key]', 'wrong'); await d.click('#admf button'); await d.waitForSelector('#admf .err:not(:empty)');
  ok(true, 'wrong admin password rejected');
  await d.fill('[name=key]', 'СМЕНИТЕ-ПАРОЛЬ'); await d.click('#admf button'); await d.waitForSelector('.atabs');
  ok((await d.locator('tbody').innerText()).includes('qa@example.com'), 'admin sees agent with phone and email');
  await d.screenshot({path:OUT + '/5-admin-agents.jpg', quality:70, fullPage:true});
  await d.click('[data-tab=offers]'); ok((await d.locator('tbody').innerText()).includes(first), 'admin sees the offer');
  await d.screenshot({path:OUT + '/6-admin-offers.jpg', quality:70, fullPage:true});
  await d.click('[data-tab=units]'); await d.fill('#auq', first); await d.waitForTimeout(600);
  await d.click('[data-key="' + first + '"][data-v=s]'); await d.waitForSelector('[data-key="' + first + '"][data-v=s][aria-pressed=true]');
  await d.screenshot({path:OUT + '/7-admin-units.jpg', quality:70});
  await a.goto('http://localhost:8791/#find'); await a.reload(); await a.waitForTimeout(2500); await a.goto('http://localhost:8791/#find'); await a.waitForSelector('tr[data-u]');
  ok(!(await a.locator('tr[data-u="' + first + '"]').count()), 'sold unit hidden for the agent');
  await d.click('[data-key="' + first + '"][data-v=a]'); await d.waitForSelector('[data-key="' + first + '"][data-v=a][aria-pressed=true]');
  await d.click('[data-tab=agents]'); await d.click('[data-ar]'); await d.fill('[name=np]', 'newpass9'); await d.click('#resetf button'); await d.waitForSelector('b.pw');
  ok(true, 'password reset');
  await d.keyboard.press('Escape');
  const e = await page(b);
  await e.goto('http://localhost:8791/'); await e.fill('[name=phone]', '+905331112233'); await e.fill('[name=pass]', 'secret1'); await e.click('#authf button.wide'); await e.waitForSelector('#autherr:not(:empty)');
  ok(true, 'old password refused after reset');
  await e.fill('[name=pass]', 'newpass9'); await e.click('#authf button.wide'); await e.waitForSelector('.pgrid'); ok(true, 'new password works');
  await d.click('[data-ab]'); await d.waitForTimeout(800);
  const f = await page(b);
  await f.goto('http://localhost:8791/'); await f.fill('[name=phone]', '+905331112233'); await f.fill('[name=pass]', 'newpass9'); await f.click('#authf button.wide'); await f.waitForSelector('#autherr:not(:empty)');
  ok((await f.locator('#autherr').innerText()).length > 5, 'blocked agent cannot sign in');
  ok(!errs.length, 'no page errors ' + errs.join(' | '));
  await b.close(); mock.kill(); site.close();
})().catch(e => {console.error(e); process.exitCode = 1; mock.kill(); site.close()});
