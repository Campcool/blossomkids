/** Real browser checks against the GitHub Pages output. Build out/ first. */
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat, mkdir, writeFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from '@playwright/test';

const root = resolve('out');
const evidence = resolve(process.env.EVIDENCE_DIR || 'outputs/editorial');
await mkdir(evidence, { recursive: true });
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.txt': 'text/plain' };
const server = createServer(async (req, res) => {
  try {
    let file = resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://local').pathname));
    if (file !== root && !file.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    // Next 16 also creates /route/ RSC payload folders beside /route.html.
    // Prefer the HTML document for clean URLs, as Pages does.
    if (!extname(file) && (await stat(file + '.html').catch(() => null))?.isFile()) file += '.html';
    else if ((await stat(file).catch(() => null))?.isDirectory()) file = resolve(file, 'index.html');
    res.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream');
    res.end(await readFile(file));
  } catch { res.writeHead(404).end('Not found'); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({
  ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
  args: ['--no-sandbox'],
});
const report = { routes: [], checks: [], externalNetwork: 'Map embeds isolated; external destinations checked as URLs only.' };
const issues = [];
const pageAnchors = new Map();
const internalAnchors = new Set();
try {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  await context.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.fulfill({ contentType: 'text/html', body: '<p>External map isolated for layout test.</p>' }));
  const page = await context.newPage();
  page.on('pageerror', e => issues.push(`JavaScript: ${e.message}`));
  page.on('response', r => { if (r.url().startsWith(origin) && r.status() >= 400) issues.push(`HTTP ${r.status()}: ${r.url()}`); });
  for (const width of [320, 375, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', '/preschool', '/after-school', '/campus', '/admissions', '/parents', '/about', '/privacy']) {
      await page.goto(origin + path, { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        document.querySelectorAll('img[loading="lazy"]').forEach(img => img.loading = 'eager');
        await Promise.all([...document.images].map(img => img.decode().catch(() => {})));
        await document.fonts.ready;
        window.scrollTo(0, 0);
      });
      const result = await page.evaluate(() => {
        const nav = document.querySelector('.reading-nav');
        const links = nav ? [...nav.querySelectorAll('a')] : [];
        const h1 = document.querySelector('h1');
        return {
          anchorIds: [...document.querySelectorAll('[id]')].filter(el => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden').map(el => el.id),
          internalAnchors: [...document.querySelectorAll('a[href]')].map(a => new URL(a.href)).filter(u => u.origin === location.origin && u.hash).map(u => u.pathname + u.hash),
          pendingMedia: document.querySelectorAll('.maintenance-slot').length,
          overflow: document.documentElement.scrollWidth - innerWidth,
          h1Count: document.querySelectorAll('h1').length,
          h1Size: h1 && parseFloat(getComputedStyle(h1).fontSize),
          images: [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src')),
          missingAnchors: links.filter(a => !document.getElementById(a.hash.slice(1))).map(a => a.hash),
          smallLinks: links.filter(a => a.getBoundingClientRect().height < 44).map(a => a.textContent),
          fontLoaded: document.fonts.check('24px Iansui'),
          phone: !!document.querySelector('a[href="tel:+886229761536"]'),
          line: !!document.querySelector('a[href="https://line.me/ti/p/~18250021"]'),
        };
      });
      pageAnchors.set(path, new Set(result.anchorIds));
      result.internalAnchors.forEach(href => internalAnchors.add(href));
      delete result.anchorIds;
      delete result.internalAnchors;
      report.routes.push({ width, path, ...result });
      if (result.pendingMedia || result.overflow > 1 || result.h1Count !== 1 || result.images.length || result.missingAnchors.length || result.smallLinks.length || !result.phone || !result.line || !result.fontLoaded) issues.push({ width, path, result });
      if (path === '/admissions') {
        const form = page.locator('.visit-form');
        const radios = form.getByRole('radio');
        const serviceValues = ['幼兒園', '安親／課後照顧', '寒暑假活動', '還不確定，想先參觀'];
        assert.equal(await radios.count(), 4);
        assert.deepEqual(await radios.evaluateAll(nodes => nodes.map(n => n.value)), serviceValues);
        assert.equal(await form.locator('[name="service"]:checked').count(), 0, 'No service may be preselected');
        assert.ok(await radios.evaluateAll(nodes => nodes.every(n => n.required && n.validity.valueMissing)));
        for (const value of serviceValues) {
          const radio = page.getByRole('radio', { name: value, exact: true });
          await form.locator('.bk-service-card').filter({ has: radio }).click();
          assert.equal(await radio.isChecked(), true);
          assert.equal(await form.evaluate(f => new FormData(f).get('service')), value);
        }
        const first = page.getByRole('radio', { name: serviceValues[0], exact: true });
        await first.focus();
        await page.keyboard.press('ArrowRight');
        assert.equal(await form.evaluate(f => new FormData(f).get('service')), serviceValues[1]);
        const ring = await page.locator('.bk-service-card:has(input:focus-visible)').evaluate(n => getComputedStyle(n).outlineWidth);
        assert.equal(ring, '3px', 'Keyboard focus ring stays visible');
        const boxes = await form.locator('.bk-service-card').evaluateAll(nodes => nodes.map(n => ({width:n.getBoundingClientRect().width,height:n.getBoundingClientRect().height})));
        assert.ok(boxes.every(x => x.width >= 44 && x.height >= 44));
        if (width <= 390) {
          const bounds = await form.boundingBox();
          const fields = await form.locator('.field-grid > label').evaluateAll(nodes => nodes.map(n => ({x:n.getBoundingClientRect().x,width:n.getBoundingClientRect().width})));
          assert.ok(fields.every(f => f.width >= bounds.width - 60), 'Mobile fields remain full width');
          assert.ok(fields.every(f => Math.abs(f.x - fields[0].x) < 1), 'Mobile fields remain in one column');
        }
        if ([375, 768, 1440].includes(width)) {
          await form.locator('.bk-service-card').filter({has:first}).click();
          const visual = await form.screenshot({type:'jpeg',quality:90,style:'.site-header, .contact-dock, .skip-link { visibility: hidden !important; }'});
          await writeFile(`${evidence}/visit-cards-${width}.jpg`, visual);

        }
        report.checks.push(`Visit service cards: ${width}px labels, no default, required, choice values, keyboard and layout`);
      }
      if ([390, 1440].includes(width) && ['/', '/preschool', '/admissions', '/campus', '/about'].includes(path)) {
        const name = path === '/' ? 'home' : path.slice(1);
        await page.screenshot({ path: `${evidence}/${name}-${width}.png`, fullPage: true });
        if (path === '/') {
          await page.screenshot({ path: `${evidence}/home-opening-${width}.png` });
          await page.locator('#learning-themes').screenshot({ path: `${evidence}/themes-${width}.png`, style: '.site-header, .contact-dock, .skip-link { visibility: hidden !important; }' });
        }
      }
    }
  }
  for (const href of internalAnchors) {
    const target = new URL(href, origin);
    const path = target.pathname.replace(/\/$/, '') || '/';
    assert.ok(pageAnchors.get(path)?.has(decodeURIComponent(target.hash.slice(1))), `Internal link must target visible content: ${href}`);
  }
  report.checks.push('Every internal fragment link targets rendered, visible content across all routes');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + '/');
  await page.locator('.theme-idea summary').first().focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('.theme-idea').first().getAttribute('open'), '');
  assert.ok(await page.locator('.theme-idea').first().getByText(/挑一本熟悉/).isVisible());
  report.checks.push('Theme activity expands with the keyboard');
  await page.locator('.reading-nav a[href="#home-rhythm"]').click();
  const anchor = await page.locator('#home-rhythm').boundingBox();
  const header = await page.locator('.site-header').boundingBox();
  assert.ok(anchor.y >= header.height - 1, 'Heading is not obscured by the sticky header');
  report.checks.push('Page anchor clears the sticky mobile header');
  for (const route of ['/preschool', '/after-school', '/campus', '/admissions', '/parents', '/about']) {
    await page.locator(`.play-map a[href="${route}"]`).click();
    await page.waitForURL(origin + route);
    assert.equal(await page.locator('.play-map a[aria-current="page"]').getAttribute('href'), route);
  }
  report.checks.push('All six primary navigation links and current-page states work');
  const submissions = [];
  page.on('request', req => {
    if (!['GET', 'HEAD'].includes(req.method()) || /0900000000|%E6%B8%AC%E8%A9%A6%E5%AE%B6%E9%95%B7/i.test(req.url())) submissions.push(req.method() + ' ' + req.url());
  });
  await page.goto(origin + '/admissions#visit-form');
  await page.locator('[name="parentName"]').fill('測試家長');
  await page.locator('[name="phone"]').fill('0900000000');
  await page.locator('[name="birthMonth"]').fill('2023-04');
  const serviceCard = page.locator('.bk-service-card').filter({has:page.getByRole('radio', {name:'幼兒園',exact:true})});
  await serviceCard.click();
  await page.locator('[name="message"]').fill('測試用資料：想了解參觀安排。');
  await page.locator('.consent-field input').check();
  await page.getByRole('button', { name: '整理預約訊息', exact: true }).click();
  await page.locator('.composed-message').waitFor();
  assert.match(await page.locator('.composed-message').inputValue(), /測試家長[\s\S]*幼兒園/);
  assert.equal(await page.getByRole('link', { name: '開啟 LINE 貼上訊息' }).getAttribute('href'), 'https://line.me/ti/p/~18250021');
  assert.deepEqual(submissions, [], 'The form must not upload personal data automatically');
  report.checks.push('Visit form composes the entered request and never claims automatic submission or uploads data');
  // Public links retain only the explicit service, never the family's draft.
  for (const [route, service] of [['/preschool', 'preschool'], ['/after-school', 'after-school']]) {
    await page.goto(origin + route);
    for (const selector of ['.page-hero .button', '.header-cta', '.dock-visit']) {
      assert.equal(await page.locator(selector).getAttribute('href'), `/admissions?service=${service}#visit-form`);
    }
    await page.locator('.page-hero .button').click();
    await page.locator(`[name="service"][value="${service === 'preschool' ? '幼兒園' : '安親／課後照顧'}"]`).waitFor({state:'attached'});
    await page.waitForFunction(label => document.querySelector('[name="service"]:checked')?.value === label, service === 'preschool' ? '幼兒園' : '安親／課後照顧');
  }
  for (const value of ['__proto__', 'constructor', 'unknown']) {
    await page.goto(origin + '/admissions?service=' + value);
    await page.locator('.play-map').waitFor();
    assert.equal(await page.locator('[name="service"]:checked').count(), 0);
  }
  report.checks.push('Preschool and after-school hero/header/dock links carry allowlisted service; unknown services stay undecided');
  await page.goto(origin + '/parents');
  assert.equal(await page.locator('.page-hero .button').getAttribute('href'), '#meals');
  assert.equal(await page.locator('.dock-visit').getAttribute('href'), '/parents#communication');
  assert.equal(await page.locator('.menu-table-scroll').getAttribute('tabindex'), '0');
  await page.locator('.page-hero .button').click();
  assert.ok((await page.locator('#meals').boundingBox()).y >= (await page.locator('.site-header').boundingBox()).height - 1);
  assert.ok((await page.locator('#meals').innerText()).includes('不是本週或今日菜單'));
  assert.equal(await page.locator('#documents a[href="tel:+886229761536"]').count(), 1);
  report.checks.push('Existing families reach menu, date applicability, accessible table, document requests and direct contact');
  await page.goto(origin + '/');
  assert.equal(await page.locator('.family-paths > a').count(), 3);
  assert.ok((await page.locator('#choose-path').boundingBox()).y < (await page.locator('.fact-strip').boundingBox()).y);
  assert.equal(await page.locator('.record-grid .status-badge').getByText('待補資料', {exact:true}).count(), 0);
  report.checks.push('Homepage has three family paths before facts and accurate resource status');
  await page.goto(origin + '/admissions#visit-form');
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {configurable:true,value:{writeText:async () => {}}});
  });
  await page.locator('[name="parentName"]').fill('測試家長');
  await page.locator('[name="phone"]').fill('0900000000');
  await page.locator('[name="birthMonth"]').fill('2023-04');
  await page.locator('[name="startMonth"]').fill('2027-02');
  await page.locator('[name="contactTime"]').selectOption('13:00–17:00');
  await page.locator('.bk-service-card').filter({has:page.getByRole('radio',{name:'幼兒園',exact:true})}).click();
  await page.locator('[name="message"]').fill('測試：先了解費用與時間');
  await page.locator('.consent-field input').check();
  await page.getByRole('button',{name:'整理預約訊息',exact:true}).click();
  await page.getByText('已複製，尚未傳送給園方。',{exact:true}).waitFor();
  await page.getByRole('button',{name:'返回表單修改',exact:true}).click();
  for (const [name,value] of Object.entries({parentName:'測試家長',phone:'0900000000',birthMonth:'2023-04',startMonth:'2027-02',contactTime:'13:00–17:00',message:'測試：先了解費用與時間'})) assert.equal(await page.locator(`[name="${name}"]`).inputValue(),value);
  assert.ok(await page.locator('.consent-field input').isChecked());
  assert.equal(await page.locator('[name="service"]:checked').inputValue(),'幼兒園');
  assert.equal(await page.locator('[name="parentName"]').evaluate(n=>document.activeElement===n),true);
  // Clipboard denial must retain the readable message and expose a retry, not old success.
  await page.evaluate(() => {
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw new Error('test denial')}}});
    document.execCommand=()=>false;
  });
  await page.locator('[name="phone"]').fill('0900000001');
  await page.getByRole('button',{name:'整理預約訊息',exact:true}).click();
  await page.getByText('尚未複製。可重試，或選取下方完整訊息手動複製。',{exact:true}).waitFor();
  assert.match(await page.locator('.composed-message').inputValue(),/0900000001/);
  assert.ok(await page.getByRole('button',{name:'複製訊息',exact:true}).isEnabled());
  report.checks.push('All fields and consent survive edit; clipboard denial keeps revised message, truthful status and retry');
  // An old result must not overwrite a new pending copy or move editing focus.
  await page.getByRole('button',{name:'返回表單修改',exact:true}).click();
  await page.evaluate(() => { window.__copyCount=0; window.__copies=[]; Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>{window.__copyCount++;return new Promise((resolve,reject)=>window.__copies.push({resolve,reject}))}}}); });
  await page.getByRole('button',{name:'整理預約訊息',exact:true}).click();
  await page.getByRole('button',{name:'正在複製…',exact:true}).waitFor();
  assert.equal(await page.getByRole('button',{name:'正在複製…',exact:true}).isDisabled(),true);
  await page.getByRole('button',{name:'返回表單修改',exact:true}).click();
  await page.locator('[name="message"]').fill('第二版測試');
  await page.getByRole('button',{name:'整理預約訊息',exact:true}).click();
  await page.evaluate(() => window.__copies[0].reject(new Error('late failure')));
  assert.equal(await page.getByRole('button',{name:'正在複製…',exact:true}).isDisabled(),true);
  assert.match(await page.locator('.composed-message').inputValue(),/第二版測試/);
  await page.evaluate(() => window.__copies[1].resolve());
  await page.getByText('已複製，尚未傳送給園方。',{exact:true}).waitFor();
  assert.equal(await page.evaluate(()=>window.__copyCount),2);
  await page.getByRole('button',{name:'返回表單修改',exact:true}).click();
  await page.getByRole('button',{name:'整理預約訊息',exact:true}).click();
  await page.getByRole('button',{name:'返回表單修改',exact:true}).click();
  await page.locator('[name="parentName"]').fill('修改中的測試家長');
  await page.evaluate(()=>window.__copies[2].resolve());
  assert.equal(await page.locator('.form-success').count(),0);
  assert.equal(await page.locator('[name="parentName"]').evaluate(n=>document.activeElement===n),true);
  assert.equal(await page.locator('[name="parentName"]').inputValue(),'修改中的測試家長');
  assert.deepEqual(await page.evaluate(()=>({local:Object.keys(localStorage),session:Object.keys(sessionStorage)})),{local:[],session:[]});
  assert.deepEqual(submissions,[], 'Private form values never leave through HTTP');
  report.checks.push('Pending copies prevent duplicates; late success/failure cannot overwrite revised data, steal focus or write storage');
  await page.setViewportSize({width:320,height:900});
  await page.goto(origin+'/parents');
  await page.addStyleTag({content:'html { font-size: 200% !important; }'});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=1,'200% text must not overflow the parents page');
  report.checks.push('Parents page remains readable at 320px and 200% root font');
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await noJs.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort());
  const fallback = await noJs.newPage();
  await fallback.goto(origin + '/');
  await fallback.locator('.theme-idea summary').first().click();
  assert.equal(await fallback.locator('.theme-idea').first().getAttribute('open'), '');
  await fallback.locator('.faq-list summary').first().click();
  assert.equal(await fallback.locator('.faq-list details').first().getAttribute('open'), '');
  assert.ok(await fallback.locator('.contact-dock a[href="tel:+886229761536"]').isVisible());
  report.checks.push('Without JavaScript: theme activities, FAQ and phone contact remain usable');
  await fallback.goto(origin+'/admissions');
  assert.equal(await fallback.locator('.visit-form').isVisible(),false,'No-JS form must not submit private fields with native GET');
  assert.ok(await fallback.locator('.family-nojs a[href="tel:+886229761536"]').isVisible());
  assert.ok(await fallback.locator('.family-nojs a[href="https://line.me/ti/p/~18250021"]').isVisible());
  report.checks.push('Without JavaScript: form is safely unavailable, with readable phone/LINE alternatives');
  await noJs.close();
  assert.deepEqual(issues, []);
} catch (error) {
  report.failure = error.message;
  throw error;
} finally {
  report.issues = issues;
  await writeFile(`${evidence}/results.json`, JSON.stringify(report, null, 2) + '\n');
  await browser.close();
  await new Promise(r => server.close(r));
}
console.log(`PASS: ${report.routes.length} route/viewport combinations; ${report.checks.length} interaction checks. Evidence: ${evidence}`);
