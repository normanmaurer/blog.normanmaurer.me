import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** All published posts, newest first. Drafts are visible in `npm run dev` only. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** `2014-10-09-Bye-Bye-Red-Hat` → `Bye-Bye-Red-Hat` */
export function postSlug(post: Post): string {
  return post.id.replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

/** URL scheme kept from the Awestruct days: /blog/YYYY/MM/DD/Slug/ */
export function postParams(post: Post) {
  const d = post.data.date;
  return {
    year: String(d.getUTCFullYear()),
    month: String(d.getUTCMonth() + 1).padStart(2, '0'),
    day: String(d.getUTCDate()).padStart(2, '0'),
    slug: postSlug(post),
  };
}

export function postUrl(post: Post): string {
  const { year, month, day, slug } = postParams(post);
  return `/blog/${year}/${month}/${day}/${slug}/`;
}

export function readingTime(post: Post): number {
  const words = (post.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

const long = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});
const short = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  timeZone: 'UTC',
});

export const formatDate = (d: Date) => long.format(d);
export const formatMonth = (d: Date) => short.format(d);

/** `2014-07` → `Jul 2014` */
export function formatYearMonth(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  return short.format(new Date(Date.UTC(y, (m ?? 1) - 1, 1)));
}
