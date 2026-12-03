// Copies the static site into dist/ for hosting (Cloudflare Pages: output directory "dist").
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'dist');
const files = ['index.html', 'favicon.ico', 'assets'];
const skip = new Set(['.DS_Store', 'Thumbs.db', 'desktop.ini', 'README.md']);

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const f of files) {
  fs.cpSync(path.join(root, f), path.join(out, f), { recursive: true, filter: src => !skip.has(path.basename(src)) });
}
console.log('Built site into dist/');
