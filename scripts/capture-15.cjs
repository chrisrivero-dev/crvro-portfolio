/* 15 Parcel Reconstruction Workbench replacement evidence: the disk, the GIS card, the case study, the Project World side island and
 * the phone views. Run: BASE=https://www.crvro.com OUT=before node scripts/capture-15.cjs (or BASE=http://localhost:5194 OUT=after) */
const path = require('path'); const fs = require('fs');
const puppeteer = require(path.join(process.env.HOME, '.hermes/cache/scratch/crvro-m1-node/node_modules/puppeteer'));
const BASE = process.env.BASE || 'http://localhost:5194';
const OUT = path.join(__dirname, '..', 'captures', 'parcel', process.env.OUT || 'after'); fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const M = { deviceScaleFactor: 2, isMobile: true, hasTouch: true };
(async () => {
  const b = await puppeteer.launch({ headless: 'new', args: ['--use-angle=metal', '--ignore-gpu-blocklist'] });
  for (const [n, vp] of [['1440', { width: 1440, height: 900 }], ['390', { width: 390, height: 844, ...M }]]) {
    const p = await b.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e))); await p.setViewport(vp);
    const shot = async (name, full) => { await sleep(1200); await p.screenshot({ path: `${OUT}/${n}-${name}.png`, fullPage: !!full }); };
    await p.goto(BASE + '/#disk/parcel-engine', { waitUntil: 'networkidle0' });
    await p.waitForFunction(() => window.__WS__ && window.__WS__.ctl.state.view === 'hold' && !window.__WS__.ctl.state.busy, { timeout: 30000 }).catch(() => {});
    await shot('01-disk');
    await p.goto(BASE + '/projects/parcel-engine', { waitUntil: 'networkidle0' }); await sleep(800);
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } scrollTo(0, 0); });
    await shot('02-case-top'); await shot('03-case-full', true);
    await p.goto(BASE + '/?view=2d#gis-tools', { waitUntil: 'networkidle0' }); await sleep(1500);
    await p.evaluate(() => document.getElementById('gis-tools')?.scrollIntoView()); await shot('04-gis-card');
    if (n === '1440') {
      await p.goto(BASE + '/?view=2d#work', { waitUntil: 'networkidle0' }); await sleep(1500);
      await p.evaluate(() => document.querySelector('.pw-isle--side')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))); await shot('05-world-side');
    } else {
      await p.goto(BASE + '/?view=2d#work', { waitUntil: 'networkidle0' }); await sleep(1500);
      const has = await p.evaluate(() => { const e = [...document.querySelectorAll('*')].find((x) => /SIDE ISLAND|Parcel/i.test(x.textContent) && x.children.length === 0 && x.closest('[id^="pw"], .pwm-journey, .pw-mobile')); e?.scrollIntoView({ block: 'center' }); return !!e; });
      await shot('05-world-mobile');
    }
    console.log(n, 'errors', errs.length); await p.close();
  }
  await b.close();
})();
