/*
  Builds the 7 standalone pages of the Astor Hotels site from _build/template.html.

  Each page is written as a complete HTML file with all its sections already in the markup
  (rendered from data.js by app.js, then saved), so it can be read, reviewed or ported
  without running JavaScript. app.js still runs on every page for the interactive parts.

  Usage (from the site root):
    python3 -m http.server 8765        # in one terminal
    node _build/build-pages.js         # in another; needs the `playwright` package
*/
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT_DIR = path.resolve(__dirname, '..');
const BASE = process.env.BASE_URL || 'http://localhost:8765/';
const PAGES = ['home', 'astor-kolkata', 'astor-goa', 'casa-anjuna', 'casa-vagator', 'doubletree-agra', 'goa'];

const template = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');

function shell(page) {
  let html = template;
  if (page === 'home') return html.replace(/\s*<div id="property" hidden><\/div>/, '');
  const a = html.indexOf('<div id="home">'), b = html.indexOf('<div id="property" hidden></div>');
  if (a < 0 || b < 0) throw new Error('template markers missing');
  html = html.slice(0, a) + '<main id="property"></main>' + html.slice(b + '<div id="property" hidden></div>'.length);
  return html
    .replace('<body data-page="home" data-view="home">', `<body data-page="${page}" data-root="../" data-view="property">`)
    .replace(/\s*<link rel="preload" as="image"[^>]*>/, '')
    .replace(/<a class="skip label" href="#hotels">Skip to hotels<\/a>/, '<a class="skip label" href="#property">Skip to content</a>')
    .replace(/(href|src)="(styles\.css|data\.js|app\.js|assets\/)/g, '$1="../$2');
}

const out = page => path.join(ROOT_DIR, page === 'home' ? '' : page, 'index.html');

(async () => {
  for (const page of PAGES) {
    fs.mkdirSync(path.dirname(out(page)), { recursive: true });
    fs.writeFileSync(out(page), shell(page));
  }
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  for (const page of PAGES) {
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + (page === 'home' ? '' : page + '/'), { waitUntil: 'networkidle' });
    await p.waitForTimeout(400);
    const html = await p.evaluate(page => {
      const h = HOTELS[page];
      const title = page === 'home' ? 'Astor Hotels | Archer Hospitality | Kolkata, Goa, Agra'
        : page === 'goa' ? 'Goa: Three Astor Hotels | Astor Hotels' : `${full(h)} | Astor Hotels`;
      const desc = page === 'home' ? null
        : page === 'goa' ? 'Three Astor hotels on the North Goa coast: The Astor Goa in Candolim, Casa Anjuna and Casa Vagator.'
        : h.blurb;
      document.title = title;
      if (desc) document.querySelector('meta[name="description"]').setAttribute('content', desc);
      document.querySelectorAll('dialog').forEach(d => d.remove());
      document.querySelectorAll('.rv.in').forEach(e => e.classList.remove('in'));
      document.querySelector('.site-header').classList.remove('scrolled', 'mega-off');
      ['html', 'body', '#driftTrack', '.hero-bar'].forEach(q => document.querySelector(q)?.removeAttribute('style'));
      return '<!DOCTYPE html>\n' + document.documentElement.outerHTML + '\n';
    }, page);
    fs.writeFileSync(out(page), html);
    console.log(`${page.padEnd(16)} ${(html.length / 1024).toFixed(0)} KB  ${errs.length ? 'ERRORS: ' + errs.join(' | ') : 'ok'}`);
    await p.close();
  }
  await browser.close();
})();
