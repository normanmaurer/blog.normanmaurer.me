import { getPosts, postUrl } from './posts';
import { site } from '../site.config';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Atom feed of all posts (full content). Served at /blog.atom and /feed.atom. */
export async function atomFeed(self: string): Promise<Response> {
  const posts = await getPosts();
  const updated = posts[0]?.data.updated ?? posts[0]?.data.date ?? new Date();
  const abs = (p: string) => new URL(p, site.url).href;

  const entries = posts
    .map((p) => {
      const url = abs(postUrl(p));
      // Make root-relative links/images absolute so they work in feed readers.
      const html = (p.rendered?.html ?? '').replace(/(src|href)="\/(?!\/)/g, `$1="${site.url}/`);
      return `  <entry>
    <id>${url}</id>
    <title>${esc(p.data.title)}</title>
    <link rel="alternate" href="${url}"/>
    <published>${p.data.date.toISOString()}</published>
    <updated>${(p.data.updated ?? p.data.date).toISOString()}</updated>
    ${p.data.description ? `<summary>${esc(p.data.description)}</summary>` : ''}
    <content type="html">${esc(html)}</content>
  </entry>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${abs('/blog/')}</id>
  <title>${esc(site.name)}: writing</title>
  <link rel="alternate" href="${abs('/blog/')}"/>
  <link rel="self" href="${abs(self)}"/>
  <updated>${updated.toISOString()}</updated>
  <author><name>${esc(site.name)}</name><uri>${site.url}</uri></author>
${entries}
</feed>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
}
