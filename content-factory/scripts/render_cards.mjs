// 카드뉴스 JSON → 1080x1350 PNG
// 사용법: node scripts/render_cards.mjs campaigns/<폴더>/instagram/cards.json
// 결과: 같은 폴더의 cards/01.png, 02.png ...
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// 이 폴더에서 npm install 했거나 전역 설치된 playwright 를 모두 찾도록 require 사용
const { chromium } = createRequire(import.meta.url)('playwright');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const jsonPath = process.argv[2];
if (!jsonPath) { console.error('사용법: node scripts/render_cards.mjs <cards.json>'); process.exit(1); }

const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
const tpl = fs.readFileSync(path.join(root, 'templates/card.html'), 'utf8');
const fontDir = pathToFileURL(path.join(root, 'assets/fonts')).href;
const outDir = path.join(path.dirname(jsonPath), 'cards');
fs.mkdirSync(outDir, { recursive: true });

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// **굵게** 표시만 허용
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const DISCLAIMER = '이 내용은 일반적인 안내이며 개별 사건의 결과는 사정에 따라 다릅니다.';

function content(c) {
  if (c.type === 'cover') return `<h1>${rich(c.title)}</h1><div class="bar"></div><div class="sub">${rich(c.sub)}</div>`;
  if (c.type === 'summary') return `<div class="summary"><h2>${rich(c.title)}</h2><ul>${(c.items||[]).map(i => `<li>${rich(i)}</li>`).join('')}</ul><p class="disc">${DISCLAIMER}</p></div>`;
  return `<div class="point"><div class="no">${esc(c.no)}</div><h2>${rich(c.title)}</h2><div class="body">${(c.body||[]).map(b => `<p>${rich(b)}</p>`).join('')}</div>${c.source ? `<div class="src">근거 · ${esc(c.source)}</div>` : ''}</div>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
const total = data.cards.length;
for (const [i, c] of data.cards.entries()) {
  const html = tpl
    .replaceAll('{{FONT_DIR}}', fontDir)
    .replace('{{TYPE}}', c.type === 'cover' ? 'cover' : '')
    .replace('{{SERIES}}', esc(data.series || ''))
    .replace('{{PAGE}}', `${i + 1} / ${total}`)
    .replace('{{CONTENT}}', content(c));
  const tmp = path.join(outDir, `.card-${i}.html`);
  fs.writeFileSync(tmp, html);
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  const file = path.join(outDir, `${String(i + 1).padStart(2, '0')}.png`);
  await page.screenshot({ path: file });
  fs.unlinkSync(tmp);
  console.log('저장:', path.relative(process.cwd(), file));
}
await browser.close();
