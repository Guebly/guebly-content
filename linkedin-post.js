#!/usr/bin/env node
// Posta no LinkedIn pessoal do Gabriel usando cookies salvos.
// Uso: node linkedin-post.js "Texto do post" [caminho-imagem.png]
// Requer: .linkedin-cookies.json (gerado após login manual no noVNC)

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const COOKIES_PATH = path.join(__dirname, '.linkedin-cookies.json');
const TEXT = process.argv[2];
const IMAGE = process.argv[3];

if (!TEXT) { console.error('Uso: node linkedin-post.js "texto" [imagem.png]'); process.exit(1); }
if (!fs.existsSync(COOKIES_PATH)) { console.error('Falta .linkedin-cookies.json — fazer login no noVNC primeiro'); process.exit(1); }

function delay(min, max) {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise(r => setTimeout(r, ms));
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-blink-features=AutomationControlled'],
  });
  const ctx = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    storageState: COOKIES_PATH,
    viewport: { width: 1280, height: 800 },
  });
  const page = await ctx.newPage();

  await page.goto('https://www.linkedin.com/feed/', { waitUntil: 'domcontentloaded' });
  await delay(2000, 4000);

  // Verificar se está logado
  const isLogged = await page.$('div[data-control-name="actor_container"]') !== null
    || await page.$('.global-nav__me') !== null
    || (await page.url()).includes('/feed');
  if (!isLogged || (await page.url()).includes('/login')) {
    console.error('Sessão expirada. Fazer login novamente no noVNC e exportar cookies.');
    await browser.close();
    process.exit(1);
  }

  // Clicar no campo "Começar uma publicação"
  const startPost = await page.$('[data-control-name="share.sharebox_feed_create_article_button"], .share-box-feed-entry__trigger, button[aria-label*="publicação"], button[aria-label*="post"]');
  if (!startPost) {
    // Tentar navegar direto para o modal
    await page.goto('https://www.linkedin.com/post/new/', { waitUntil: 'domcontentloaded' });
    await delay(2000, 3000);
  } else {
    await startPost.click();
    await delay(1500, 2500);
  }

  // Digitar o texto
  const editor = await page.waitForSelector('.ql-editor, [contenteditable="true"][role="textbox"]', { timeout: 10000 });
  await editor.click();
  await delay(500, 1000);
  await editor.fill(TEXT);
  await delay(1000, 2000);

  // Upload de imagem se fornecida
  if (IMAGE && fs.existsSync(IMAGE)) {
    const imgBtn = await page.$('button[aria-label*="foto"], button[aria-label*="imagem"], input[type="file"]');
    if (imgBtn) {
      const fileInput = await page.$('input[type="file"]');
      if (fileInput) {
        await fileInput.setInputFiles(IMAGE);
        await delay(3000, 5000);
      }
    }
  }

  // Publicar
  const publishBtn = await page.$('button[data-control-name="share.post"], button[aria-label*="Publicar"], button[aria-label*="Post"]');
  if (!publishBtn) { console.error('Botão publicar não encontrado'); await browser.close(); process.exit(1); }
  await publishBtn.click();
  await delay(3000, 5000);

  console.log('Post publicado com sucesso:', TEXT.slice(0, 60) + '...');
  await ctx.storageState({ path: COOKIES_PATH }); // atualizar cookies
  await browser.close();
})();
