const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const products = [
  {
    id: 'sign',
    name: 'Sign',
    bg: '#0a0a0a',
    accent: '#6366f1',
    headline: 'Assine contratos pelo celular',
    sub: 'ICP-Brasil nativo',
    url: 'sign.guebly.com.br',
    shape: 'circle',
  },
  {
    id: 'converteza',
    name: 'Converteza',
    bg: '#0a0a0f',
    accent: '#6366f1',
    headline: 'CRM de vendas sem treinamento',
    sub: 'Fecha mais, gerencia menos',
    url: 'converteza.guebly.com.br',
    shape: 'triangle',
  },
  {
    id: 'passolab',
    name: 'Passolab',
    bg: '#060f0a',
    accent: '#10b981',
    headline: 'Gestão de clínica ABA',
    sub: 'Protocolos ABLLS-R e VB-MAPP',
    url: 'app.passolab.guebly.com.br',
    shape: 'circle',
  },
  {
    id: 'karda',
    name: 'Karda',
    bg: '#0f0a00',
    accent: '#f59e0b',
    headline: 'Cardápio digital em 5 minutos',
    sub: 'Sem mensalidade de iFood',
    url: 'karda.guebly.com.br',
    shape: 'diamond',
  },
];

function buildShape(p) {
  if (p.shape === 'circle') {
    return `width:600px;height:600px;border-radius:50%;background:${p.accent}18;border:1px solid ${p.accent}22;top:-100px;right:-150px;`;
  }
  if (p.shape === 'triangle') {
    return `width:0;height:0;border-left:400px solid transparent;border-right:0 solid transparent;border-bottom:600px solid ${p.accent}12;top:-80px;right:-80px;`;
  }
  return `width:500px;height:500px;transform:rotate(45deg);background:${p.accent}14;border:1px solid ${p.accent}20;top:-150px;right:-150px;`;
}

function html(p) {
  const shapeStyle = buildShape(p);
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8">
<style>
*{margin:0;padding:0;box-sizing:border-box;}
body{width:1080px;height:1080px;background:${p.bg};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;overflow:hidden;position:relative;}
.shape{position:absolute;${shapeStyle}}
.content{position:absolute;bottom:0;left:0;right:0;padding:80px;display:flex;flex-direction:column;gap:24px;}
.logo{font-size:96px;font-weight:900;color:#ffffff;letter-spacing:-3px;line-height:1;}
.headline{font-size:44px;font-weight:700;color:#ffffff;line-height:1.2;max-width:800px;}
.sub{font-size:30px;font-weight:400;color:rgba(255,255,255,0.55);max-width:700px;}
.url{font-size:26px;font-weight:600;color:${p.accent};letter-spacing:0.5px;margin-top:16px;}
.line{width:60px;height:4px;background:${p.accent};border-radius:2px;}
</style></head>
<body>
<div class="shape"></div>
<div class="content">
  <div class="logo">${p.name}</div>
  <div class="line"></div>
  <div class="headline">${p.headline}</div>
  <div class="sub">${p.sub}</div>
  <div class="url">${p.url}</div>
</div>
</body></html>`;
}

(async () => {
  const browser = await chromium.launch();
  const outDir = '/opt/guebly-content/out';
  for (const p of products) {
    const page = await browser.newPage();
    await page.setViewportSize({ width: 1080, height: 1080 });
    await page.setContent(html(p), { waitUntil: 'networkidle' });
    const out = path.join(outDir, p.id + '-feed.png');
    await page.screenshot({ path: out, type: 'png' });
    await page.close();
    const size = fs.statSync(out).size;
    console.log(p.id + '-feed.png: ' + (size / 1024).toFixed(1) + ' kB');
  }
  await browser.close();
})();
