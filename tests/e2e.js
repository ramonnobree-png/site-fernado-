// Teste ponta a ponta: percorre todos os links internos em desktop e celular.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = http.createServer((q, r) => {
  const f = path.join(root, q.url.split('?')[0] === '/' ? 'index.html' : q.url.split('?')[0]);
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'text/plain' }); fs.createReadStream(f).pipe(r);
}).listen(0);
const base = `http://localhost:${srv.address().port}/`;
const errs = [];
(async () => {
  const b = await chromium.launch();
  for (const vp of [{ width: 1280, height: 800 }, { width: 375, height: 740 }]) {
    const p = await b.newPage({ viewport: vp });
    p.on('pageerror', e => errs.push(`[${vp.width}] JS: ${e.message}`));
    p.on('console', m => m.type() === 'error' && !m.text().includes('500') && errs.push(`[${vp.width}] console: ${m.text()}`));
    p.on('requestfailed', r => errs.push(`[${vp.width}] request: ${r.url()}`));
    p.on('response', r => r.status() >= 400 && !r.url().includes('wikipedia.org') && errs.push(`[${vp.width}] HTTP ${r.status()} ${r.url()}`));
    // Simula a API da Wikipédia e o Wikimedia Commons (sem rede no teste)
    let wikiCalls = 0;
    await p.route('https://pt.wikipedia.org/**', r => {
      wikiCalls++;
      const titles = new URL(r.request().url()).searchParams.get('titles').split('|');
      const pages = {}; titles.forEach((t, i) => pages[i + 1] = { title: t, pageimage: 'Teste.jpg', thumbnail: { source: 'https://upload.wikimedia.org/teste/' + i + '.svg' } });
      r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ query: { pages } }) });
    });
    await p.route('https://upload.wikimedia.org/**', r => r.fulfill({ status: 200, contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#c9a"/></svg>' }));
    p.wikiCalls = () => wikiCalls;
    await p.goto(base);
    const seen = new Set(), queue = ['#/'];
    while (queue.length) {
      const h = queue.shift(); if (seen.has(h)) continue; seen.add(h);
      await p.evaluate(x => location.hash = x, h); await p.waitForTimeout(30);
      const info = await p.evaluate(() => ({
        h1: document.querySelectorAll('main h1').length, title: document.querySelector('main h1')?.textContent,
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        links: [...document.querySelectorAll('a[href^="#/"]')].map(a => a.getAttribute('href')),
        noAlt: document.querySelectorAll('img:not([alt])').length,
        dupIds: (() => { const ids = [...document.querySelectorAll('[id]')].map(e => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i); })()
      }));
      if (info.h1 !== 1) errs.push(`[${vp.width}] ${h}: ${info.h1} h1`);
      if (info.title === 'Página não encontrada' && !h.includes('nao-existe')) errs.push(`[${vp.width}] link quebrado: ${h}`);
      if (info.overflow) errs.push(`[${vp.width}] ${h}: rolagem horizontal da página`);
      if (info.noAlt) errs.push(`${h}: imagem sem alt`);
      if (info.dupIds.length) errs.push(`${h}: ids duplicados ${info.dupIds}`);
      info.links.forEach(l => seen.has(l) || queue.push(l));
    }
    console.log(`[${vp.width}px] ${seen.size} páginas percorridas`);
    // 404, busca, XSS, menu móvel, link de pular
    await p.evaluate(() => location.hash = '#/nao-existe'); await p.waitForTimeout(30);
    if (await p.textContent('main h1') !== 'Página não encontrada') errs.push('404 não aparece');
    await p.evaluate(() => location.hash = '#/'); await p.waitForTimeout(30);
    await p.fill('#q', 'EF08ER05'); await p.press('#q', 'Enter'); await p.waitForTimeout(50);
    if (!(await p.textContent('main')).includes('Debater possibilidades')) errs.push('busca por código falhou');
    await p.evaluate(() => location.hash = '#/busca?q=' + encodeURIComponent('estado laico')); await p.waitForTimeout(30);
    if (!(await p.$('.results a'))) errs.push('busca sem acento falhou');
    await p.evaluate(() => location.hash = '#/busca?q=' + encodeURIComponent('<img src=x onerror=window.__x=1>')); await p.waitForTimeout(50);
    if (await p.evaluate(() => window.__x || document.querySelector('main img'))) errs.push('XSS na busca');
    if (vp.width < 800) {
      if (await p.isVisible('#nav a')) errs.push('menu móvel deveria começar fechado');
      await p.click('.menu-btn'); if (!(await p.isVisible('#nav a'))) errs.push('menu móvel não abre');
      await p.click('#nav a[href="#/filosofia"]'); await p.waitForTimeout(30);
      if (await p.isVisible('#nav a')) errs.push('menu móvel não fecha após navegar');
    } else {
      await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(30);
      if (await p.evaluate(() => document.activeElement.id) !== 'main') errs.push('link "pular para o conteúdo" falhou');
      if (await p.textContent('main h1') === 'Página não encontrada') errs.push('pular conteúdo gera 404');
    }
    await p.evaluate(() => location.hash = '#/filosofia/1/4'); await p.waitForTimeout(300);
    const figs = await p.evaluate(() => [...document.querySelectorAll('main figure img')].filter(i => i.complete && i.naturalWidth > 0).length);
    if (figs !== 3) errs.push(`[${vp.width}] capítulo Sócrates/Platão/Aristóteles: ${figs} imagens carregadas (esperado 3)`);
    if (!(await p.$('.book .dropcap'))) errs.push('capítulo sem letra capitular');
    await p.screenshot({ path: `/tmp/claude-0/s/book-${vp.width}.png`, fullPage: true });
    await p.route('https://pt.wikipedia.org/**', r => r.fulfill({ status: 500, body: '' }));
    await p.evaluate(() => location.hash = '#/filosofia/1/5'); await p.waitForTimeout(300);
    if (await p.$('main figure')) errs.push('figura sem imagem deveria sumir quando a Wikipédia falha');
    await p.evaluate(() => location.hash = '#/ensino-religioso/progressao'); await p.waitForTimeout(30);
    await p.screenshot({ path: `/tmp/claude-0/s/shot-${vp.width}.png`, fullPage: false });
  }
  await b.close(); srv.close();
  console.log(errs.length ? 'FALHAS:\n' + errs.join('\n') : 'OK: nenhum erro encontrado');
  process.exit(errs.length ? 1 : 0);
})();
