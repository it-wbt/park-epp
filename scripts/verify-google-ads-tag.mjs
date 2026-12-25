import assert from 'node:assert/strict';
import {readdirSync, readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {chromium, expect} from '@playwright/test';

const base = process.env.ADS_CHECK_URL || 'http://127.0.0.1:3002';
const tagId = 'AW-17104297762';
const analyticsId = 'G-ETBDBDFSPC';
const loader = `https://www.googletagmanager.com/gtag/js?id=${tagId}`;
function htmlFiles(folder) {
  return readdirSync(folder, {withFileTypes:true}).flatMap(entry => {
    const path = join(folder, entry.name);
    return entry.isDirectory() ? htmlFiles(path) : entry.name.endsWith('.html') ? [path] : [];
  });
}
// Search-engine verification tokens are static files, not application pages.
const pages = htmlFiles('out').filter(file => /<html[\s>]/i.test(readFileSync(file, 'utf8')));
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  assert.ok(html.includes('google-ads-init') && html.includes(tagId), `Base tag absent: ${file}`);
  assert.ok(html.includes(analyticsId), `Analytics destination absent: ${file}`);
}
const browser = await chromium.launch();
const report = {tagId, analyticsId, exportedHtmlPages:pages.length, navigations:[], enquiryConversionConfigured:false, liveTrackingRequests:0};
try {
  const context = await browser.newContext({viewport:{width:390,height:900},reducedMotion:'reduce'});
  const requests = [], errors = [];
  await context.route('**/*', route => {
    const url = route.request().url();
    if (url === loader) {
      requests.push(url);
      // Exercise the real script insertion and command queue without sending Ads data.
      return route.fulfill({status:200,contentType:'application/javascript',body:'/* Google tag stub for local verification */'});
    }
    if (new URL(url).origin === new URL(base).origin) return route.continue();
    return route.abort();
  });
  await context.addInitScript(() => sessionStorage.setItem('park-epp-events:updates-v1','dismissed'));
  const page = await context.newPage();
  page.on('pageerror', error => errors.push(error.message));
  async function check(expectedRequests) {
    await expect(page.locator('script#google-ads-loader')).toHaveCount(1);
    await expect(page.locator('script#google-ads-init')).toHaveCount(1);
    await expect.poll(() => page.evaluate(() => (window.dataLayer || []).filter(command => command[0] === 'config').length)).toBe(2);
    const commands = await page.evaluate(() => (window.dataLayer || []).map(command => Array.from(command)));
    assert.equal(commands.filter(command => command[0] === 'js').length, 1);
    assert.deepEqual(commands.filter(command => command[0] === 'config'), [['config',tagId], ['config',analyticsId]]);
    assert.equal(commands.filter(command => command[0] === 'event' && command[1] === 'conversion').length, 0);
    assert.equal(requests.length, expectedRequests);
    report.navigations.push({path:new URL(page.url()).pathname,loaderRequests:requests.length,configCommands:2,conversionEvents:0});
  }
  await page.goto(base + '/', {waitUntil:'domcontentloaded'});
  await check(1);
  // The same document must retain its single tag when Next.js navigates.
  await page.evaluate(() => {window.__tagAuditDocument = 'original';});
  await page.locator('a.park-banner-link').click();
  await expect(page).toHaveURL(base + '/products/');
  await check(1);
  assert.equal(await page.evaluate(() => window.__tagAuditDocument), 'original');
  await page.goto(base + '/products/lithium-ion-battery-packaging/', {waitUntil:'domcontentloaded'});
  await check(2);
  await page.goto(base + '/privacy/', {waitUntil:'domcontentloaded'});
  await check(3);
  await expect(page.locator('main')).toContainText('uses a Google tag for Google Ads and Google Analytics');
  await expect(page.locator('main')).not.toContainText('does not install analytics');
  assert.deepEqual(errors, []);
  report.runtimeErrors = errors;
  mkdirSync('artifacts',{recursive:true});
  writeFileSync('artifacts/google-ads-tag-check.json',JSON.stringify(report,null,2));
  console.log(`Google Ads ${tagId} and Analytics ${analyticsId}: present on ${pages.length} exported HTML files; one loader and one config per destination, retained across client navigation; no conversion events or live tracking requests.`);
  await context.close();
} finally {
  await browser.close();
}
