import {chromium, expect} from '@playwright/test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';

const base = process.env.ADS_CHECK_URL || 'http://127.0.0.1:3001';
const paths = Object.keys(JSON.parse(readFileSync('artifacts/ads-landings-before.json', 'utf8'))).filter(path => path.startsWith('/'));
const browser = await chromium.launch();
const enquiryOnly = process.argv.includes('--enquiry-only');
const report = enquiryOnly
  ? JSON.parse(readFileSync('artifacts/ads-landings-browser.json', 'utf8'))
  : {pages: [], layoutProblems: [], enquiry: {}, ads: {requests: []}, errors: []};
try {
  const context = await browser.newContext({reducedMotion: 'reduce'});
  // Isolate the audit from external services; no real leads or emails are sent.
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin === new URL(base).origin) return route.continue();
    if (/googleadservices|googletagmanager|doubleclick/.test(url.hostname)) report.ads.requests.push(url.href);
    return route.abort();
  });
  await context.addInitScript(() => sessionStorage.setItem('park-epp-events:updates-v1', 'dismissed'));
  const page = await context.newPage();
  page.on('pageerror', error => report.errors.push(error.message));
  for (const width of enquiryOnly ? [] : [390, 1440]) {
    await page.setViewportSize({width, height: 900});
    for (const path of paths) {
      const response = await page.goto(base + path, {waitUntil: 'domcontentloaded'});
      await page.waitForTimeout(100);
      assert.equal(response.status(), 200, path);
      await expect(page.locator('main h1')).toHaveCount(1);
      const result = await page.evaluate(() => {
        const candidates = [...document.querySelectorAll('main a')].filter(a => /quote|quotation|enquir|requirement/i.test(a.textContent));
        return {
          title: document.title,
          description: document.querySelector('meta[name="description"]')?.content,
          h1: document.querySelector('main h1')?.textContent,
          overflow: document.documentElement.scrollWidth > innerWidth,
          quoteLinks: candidates.map(a => ({text: a.textContent.trim(), href: a.getAttribute('href'), top: Math.round(a.getBoundingClientRect().top), aboveFold: a.getBoundingClientRect().top >= 0 && a.getBoundingClientRect().bottom <= innerHeight})),
          domContentLoadedMs: Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd),
          adsScripts: [...document.scripts].map(s => s.src).filter(src => /googletagmanager|googleadservices|doubleclick/.test(src)),
        };
      });
      assert.ok(result.title && result.description && result.h1, path);
      if (result.overflow) {
        // Wait for existing entrance animations and image sizing before reporting overflow.
        await page.waitForTimeout(1200);
        result.overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
        if (result.overflow) report.layoutProblems.push({path, width});
      }
      assert.ok(result.adsScripts.length <= 1, `Duplicate Ads script: ${path}`);
      report.pages.push({path, width, ...result});
    }
    console.log(`Checked ${paths.length} landing pages at ${width}px.`);
  }
  // Exercise the real iframe/postMessage confirmation path with simulated responses.
  let accepted = false, submissions = 0, notifications = 0;
  await context.route('https://script.google.com/macros/**', async route => {
    const payload = JSON.parse(new URLSearchParams(route.request().postData()).get('payload'));
    submissions++;
    await route.fulfill({status: 200, contentType: 'text/html', body: `<script>parent.postMessage(${JSON.stringify({type:'park-enquiry-result', requestId:payload.requestId, success:accepted, message:'Test submission rejected'})}, ${JSON.stringify(new URL(base).origin)})</script>`});
  });
  await context.route('https://formsubmit.co/ajax/**', async route => {
    if (route.request().method() === 'POST') notifications++;
    await route.fulfill({status:200, headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type, Accept'}, contentType:'application/json', body:'{"success":true}'});
  });
  await page.goto(base + '/products/lithium-ion-battery-packaging/', {waitUntil:'load'});
  await page.getByLabel('Your name', {exact:true}).fill('Audit Buyer');
  await page.getByLabel('Work email', {exact:true}).fill('audit@example.com');
  await page.getByLabel('Quantity', {exact:true}).fill('100');
  await page.getByRole('button', {name:'Request a quote',exact:true}).click();
  await expect(page.locator('main form').getByRole('alert')).toContainText('Test submission rejected');
  assert.equal(notifications, 0, 'Rejected enquiries must not send success notifications');
  assert.equal(await page.getByLabel('Your name',{exact:true}).inputValue(), 'Audit Buyer');
  accepted = true;
  await page.getByRole('button', {name:'Request a quote',exact:true}).click();
  await expect(page.locator('main form').getByRole('status')).toContainText('submitted to PARK');
  await expect(page.getByRole('button', {name:'Request a quote',exact:true})).toBeDisabled();
  await expect.poll(() => notifications).toBe(1);
  report.enquiry = {submissions, notifications, rejectedRetainsFields:true, successfulSubmissionConfirmed:true, duplicateSubmitDisabled:true, liveSubmissions:0};
  report.ads.status = report.ads.requests.some(url => url.includes('gtag/js?id=AW-17104297762'))
    ? 'Google Ads base tag requested; enquiry conversion tracking awaits the conversion label'
    : 'No Google Ads base-tag request observed';
  assert.deepEqual(report.errors, []);
  mkdirSync('artifacts', {recursive:true});
  console.log(`${paths.length} routes at 390/1440px: HTTP 200, one H1 and metadata; ${report.layoutProblems.length} overflow observations. Enquiry rejection/success/retry verified without live submissions. ${report.ads.status}.`);
} finally {
  mkdirSync('artifacts', {recursive:true});
  writeFileSync('artifacts/ads-landings-browser.json', JSON.stringify(report,null,2));
  await browser.close();
}
