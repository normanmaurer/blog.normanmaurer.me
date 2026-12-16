#!/usr/bin/env node
// Usage: npm run new-post "My shiny new post"
// Creates src/content/blog/YYYY-MM-DD-My-shiny-new-post.md
import fs from 'node:fs';
import path from 'node:path';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Usage: npm run new-post "Title of the post"');
  process.exit(1);
}

const date = new Date().toISOString().slice(0, 10);
const slug = title
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^A-Za-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const file = path.join('src', 'content', 'blog', `${date}-${slug}.md`);
if (fs.existsSync(file)) {
  console.error(`${file} already exists.`);
  process.exit(1);
}

fs.writeFileSync(
  file,
  `---
title: ${JSON.stringify(title)}
date: ${date}
description: "One or two sentences shown in lists, feeds and social previews."
draft: true
---

Start writing here. Markdown, \`code\`, and fenced code blocks with syntax highlighting all work:

\`\`\`java
EventLoopGroup group = new MultiThreadIoEventLoopGroup(NioIoHandler.newFactory());
\`\`\`

Images go into \`public/blog/images/\` and are referenced as \`![alt](/blog/images/file.png)\`.
`,
);
console.log(`Created ${file}`);
console.log('It is marked as draft: true, so it only shows up in `npm run dev` until you remove that line.');
