#!/usr/bin/env node
// Downloads your current GitHub avatar to public/images/norman.jpg.
// Usage: npm run photo [github-username] [--force]
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const force = args.includes('--force');
const user = args.find((a) => !a.startsWith('--')) ?? 'normanmaurer';
const out = path.join('public', 'images', 'norman.jpg');

if (fs.existsSync(out) && !force) {
  console.log(`${out} already exists (use --force to replace it).`);
  process.exit(0);
}

const url = `https://github.com/${user}.png?size=800`;
const res = await fetch(url, { redirect: 'follow' });
if (!res.ok) {
  console.error(`Failed to download ${url}: ${res.status} ${res.statusText}`);
  process.exit(1);
}
const type = res.headers.get('content-type') ?? '';
if (!type.startsWith('image/')) {
  console.error(`Unexpected content type "${type}" from ${url}`);
  process.exit(1);
}
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
console.log(`Saved ${user}'s GitHub avatar to ${out}`);
