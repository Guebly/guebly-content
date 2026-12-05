#!/usr/bin/env node
// Roda a cada hora via cron. Publica posts do linkedin-calendar.json no horário certo.

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const CALENDAR_PATH = path.join(__dirname, 'linkedin-calendar.json');
const LOG_PATH = path.join(__dirname, '.linkedin-posted.json');

const calendar = JSON.parse(fs.readFileSync(CALENDAR_PATH, 'utf8'));
const posted = fs.existsSync(LOG_PATH) ? JSON.parse(fs.readFileSync(LOG_PATH, 'utf8')) : {};

const now = new Date();
const todayDate = now.toISOString().slice(0, 10);
const currentHour = now.getUTCHours();

for (const post of calendar) {
  const key = `${post.date}_${post.time}`;
  if (posted[key]) continue;

  const [postHour] = post.time.split(':').map(Number);
  if (post.date !== todayDate) continue;
  if (postHour !== currentHour) continue;

  console.log(`Publicando: ${post.product} — ${post.date} ${post.time}`);
  try {
    const imgArg = post.image ? ` "${path.join(__dirname, post.image)}"` : '';
    const text = post.text.replace(/"/g, '\\"');
    execSync(`node "${path.join(__dirname, 'linkedin-post.js')}" "${text}"${imgArg}`, { stdio: 'inherit' });
    posted[key] = new Date().toISOString();
    fs.writeFileSync(LOG_PATH, JSON.stringify(posted, null, 2));
    console.log(`OK: ${key}`);
  } catch (e) {
    console.error(`ERRO ao publicar ${key}:`, e.message);
  }
}
