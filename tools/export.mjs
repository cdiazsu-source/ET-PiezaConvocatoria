// Renderiza las piezas a PNG con Playwright (Chromium).
// Uso:  node tools/export.mjs            -> PNG a tamaño nativo (1080 px de ancho)
//       node tools/export.mjs --scale 2  -> PNG al doble de resolución (2160 px de ancho)
//       node tools/export.mjs propuesta-3-feed   -> solo las piezas cuyo nombre contenga el texto
import { chromium } from 'playwright';
import { readdirSync, mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const si = args.indexOf('--scale');
const scale = si >= 0 ? Number(args.splice(si, 2)[1]) : 1;
const filtro = args[0] || '';

const outDir = join(root, 'export');
mkdirSync(outDir, { recursive: true });
const files = readdirSync(join(root, 'piezas')).filter((f) => f.endsWith('.html') && f.includes(filtro));

// Usa el Chromium de Playwright; si no está descargado, recurre a Edge o Chrome instalados.
let browser;
for (const channel of [undefined, 'msedge', 'chrome']) {
  try { browser = await chromium.launch(channel ? { channel } : {}); break; } catch (e) { if (channel === 'chrome') throw e; }
}
let problemas = 0;
for (const file of files) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1080 }, deviceScaleFactor: scale });
  await page.goto(pathToFileURL(join(root, 'piezas', file)).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // Control de calidad: ningún bloque de texto debe quedar recortado.
  const desbordes = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll('#pieza *')) {
      if (el.scrollHeight > el.clientHeight + 1 && getComputedStyle(el).overflow !== 'visible') out.push(el.className);
      const r = el.getBoundingClientRect(), p = document.querySelector('#pieza').getBoundingClientRect();
      if (el.closest('svg') || el.classList.contains('c1') || el.classList.contains('c2')) continue;
      if (r.bottom > p.bottom + 1 || r.right > p.right + 1) out.push('fuera: ' + (el.className || el.tagName));
    }
    // Filas/tarjetas cuyo contenido es más alto que la caja
    for (const el of document.querySelectorAll('.tr,.card,.row')) {
      for (const c of el.children) if (c.getBoundingClientRect().height > el.getBoundingClientRect().height + 1) out.push('alto: ' + el.className);
    }
    return [...new Set(out)];
  });
  const png = join(outDir, file.replace('.html', scale === 1 ? '.png' : `@${scale}x.png`));
  await page.locator('#pieza').screenshot({ path: png });
  console.log(`${desbordes.length ? '⚠' : '✓'} ${png}${desbordes.length ? '  → ' + desbordes.join(', ') : ''}`);
  problemas += desbordes.length;
  await page.close();
}
await browser.close();
process.exit(problemas ? 1 : 0);
