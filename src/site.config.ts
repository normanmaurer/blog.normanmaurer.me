/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Site configuration — this is the file you most likely want to edit.
 *  Everything on the start page (bio, links, book) is driven from here.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { IconName } from './components/Icon.astro';

/**
 * Which design the whole site uses:
 *  - 'classic' — dark, card-based start page with the animated network background
 *  - 'rfc'     — light "protocol spec" look: blueprint paper, RFC header,
 *                accounts drawn as a packet-header diagram (dark mode = blueprint)
 * Change it, run `npm run dev` / deploy, done. All content below is shared.
 */
export const design: 'classic' | 'rfc' = 'classic';

export const site = {
  name: 'Norman Maurer',
  /** Used for <title> and social previews. */
  title: 'Norman Maurer',
  description:
    'Norman Maurer — Distinguished Engineer at Apple, Netty project lead, SwiftNIO founder, Java Champion, ASF member and author of “Netty in Action”.',
  url: 'https://normanmaurer.me',
  /** Where the source of this site lives (linked in the footer). */
  repo: 'https://github.com/normanmaurer/blog.normanmaurer.me',
  location: 'Germany',
  /**
   * Put a photo at `public/images/norman.jpg` (square works best, ≥ 600px).
   * `npm run photo` downloads your current GitHub avatar for you.
   * If the file is missing, a monogram is shown instead.
   */
  photo: '/images/norman.jpg',
};

export const hero = {
  eyebrow: 'Distinguished Engineer · Apple Cloud Services',
  /** Text wrapped in *asterisks* is highlighted. */
  greeting: 'Hi, I’m *Norman*.',
  intro: [
    'I’ve spent decades building network frameworks and the infrastructure that keeps massive-scale systems fast, scalable and resilient. I’m the project lead of *Netty*, which underpins a lot of JVM-based services and frameworks and is used by millions of people. I’m also the founder of *SwiftNIO*, the de facto standard for server-side Swift.',
    'My work is about open source and technical leadership as much as code: growing teams, mentoring engineers and leaders, and steering projects that critical infrastructure relies on. I’m a *Java Champion*, a member of the Apache Software Foundation and the author of *Netty in Action*. I care about performance at every layer, from JIT inlining down to syscalls and the kernel.',
  ],
};

/** Settings only used by the 'rfc' design. */
export const rfc = {
  /** Shown as "Request for Comments: …". 0x4E4D is "NM" in ASCII. */
  number: '0x4E4D',
  category: 'Human, Standards Track',
  organization: 'Apple',
  /** Big headline on the start page. Text wrapped in *asterisks* is highlighted. */
  headline: 'Keeping massive-scale systems *fast, scalable* & resilient.',
  photoCaption: 'Figure 1: The author.',
};

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
  icon: IconName;
  /** Short line shown on the card. */
  blurb: string;
  /** Single-key shortcut on the start page (press the key to jump). */
  key?: string;
  /** Show this link in the hero and on a big card. */
  featured?: boolean;
  /**
   * 'rfc' design only: width of this field in the packet-header diagram
   * (a row is 32 bits). Fields that don't fill a row are stretched to fit.
   */
  bits?: number;
};

/**
 * Your accounts. Order matters — it's the order on the page.
 * Add, remove or reorder freely. Available icons: see `src/components/Icon.astro`.
 */
export const links: SocialLink[] = [
  {
    label: 'GitHub',
    bits: 16,
    handle: '@normanmaurer',
    href: 'https://github.com/normanmaurer',
    icon: 'github',
    blurb: 'Code, issues and pull requests, mostly Netty and SwiftNIO.',
    key: 'g',
    featured: true,
  },
  {
    label: 'LinkedIn',
    bits: 16,
    handle: 'in/normanmaurer',
    href: 'https://www.linkedin.com/in/normanmaurer',
    icon: 'linkedin',
    blurb: 'Professional background and career history.',
    key: 'l',
    featured: true,
  },
  {
    label: 'X',
    bits: 10,
    handle: '@normanmaurer',
    href: 'https://x.com/normanmaurer',
    icon: 'x',
    blurb: 'Short-form thoughts, release notes and the occasional rant.',
    key: 'x',
    featured: true,
  },
  {
    label: 'Speaker Deck',
    bits: 22,
    handle: 'normanmaurer',
    href: 'https://speakerdeck.com/normanmaurer',
    icon: 'speakerdeck',
    blurb: 'Slides from conference talks and meetups.',
    key: 's',
  },
  {
    label: 'Netty',
    bits: 32,
    handle: 'netty.io',
    href: 'https://netty.io',
    icon: 'netty',
    blurb: 'An asynchronous, event-driven network application framework for the JVM.',
    key: 'n',
  },
  // Uncomment and fill in to add more:
  // {
  //   label: 'Bluesky',
  //   handle: '@you.bsky.social',
  //   href: 'https://bsky.app/profile/you.bsky.social',
  //   icon: 'bluesky',
  //   blurb: '…',
  //   key: 'b',
  // },
  // {
  //   label: 'Mastodon',
  //   handle: '@you@instance',
  //   href: 'https://instance/@you',
  //   icon: 'mastodon',
  //   blurb: '…',
  //   key: 'm',
  // },
];

export const book = {
  title: 'Netty in Action',
  publisher: 'Manning',
  year: 2015,
  coAuthor: 'Marvin Allen Wolfthal',
  cover: '/images/netty-in-action-cover.jpg',
  description:
    'Netty in Action introduces the Netty framework and shows you how to use it in your Java network applications. You learn to write highly scalable applications without working directly with the low-level non-blocking APIs at the core of Java. Hands-on examples teach you to think asynchronously and cover the best practices for large-scale network applications.',
  buyUrl: 'https://www.manning.com/books/netty-in-action',
  codeUrl: 'https://github.com/normanmaurer/netty-in-action',
};

/** Top navigation. */
export const nav = [
  { label: 'Writing', href: '/blog/' },
  { label: 'Talks', href: '/presentations/' },
  { label: 'Projects', href: '/projects/' },
];
