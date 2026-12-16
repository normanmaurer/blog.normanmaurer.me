/**
 * Talks & presentations. Newest first.
 * `slides` may point to a deck under `public/presentations/` or any external URL.
 */
export type Talk = {
  title: string;
  event: string;
  /** YYYY-MM */
  date: string;
  slides?: string;
  video?: string;
  note?: string;
};

export const talks: Talk[] = [
  {
    title: 'Netty 4: Intro, Changes, HTTP and Lessons learned',
    event: 'Tech talk',
    date: '2014-07',
    slides: '/presentations/2014-http-netty/slides.html',
  },
  {
    title: 'Why Netty',
    event: 'Netflix',
    date: '2014-07',
    slides: '/presentations/2014-netflix-netty/slides.html',
  },
  {
    title: 'Netty Best Practices a.k.a. Faster == Better',
    event: 'Twitter #NettyMeetup',
    date: '2014-07',
    slides: '/presentations/2014-twitter-meetup-netty/slides.html',
  },
  {
    title: 'Performance Optimizations: Squeeze out the last 5%',
    event: 'JAX',
    date: '2014-05',
    slides: '/presentations/2014-jax-performance-optimizations/slides.html',
  },
  {
    title: 'High performance networking on the JVM: Lessons learned',
    event: 'JAX',
    date: '2014-05',
    slides: '/presentations/2014-jax-networking-on-jvm/slides.html',
  },
  {
    title: 'Netty: The async event-driven network application framework',
    event: 'Virtual JUG',
    date: '2014-05',
    slides: '/presentations/2014-virtualjug-netty/slides.html',
  },
  {
    title: 'Netty Best Practices a.k.a. Faster == Better',
    event: 'Facebook',
    date: '2014-03',
    slides: '/presentations/2014-facebook-eng-netty/slides.html',
    video: 'https://www.youtube.com/watch?v=_GRIyCMNGGI',
  },
  {
    title: 'Netty 4: A look behind the scenes',
    event: 'EclipseCon NA',
    date: '2014-03',
    slides: '/presentations/2014-eclipsecon-na-netty/slides.html',
  },
  {
    title: 'Netty 4: Network application development the easy way',
    event: 'JUG Karlsruhe',
    date: '2014-01',
    note: 'German only',
  },
  {
    title: 'Netty 4: Network application development the easy way',
    event: 'W-JAX',
    date: '2013-11',
    slides: '/presentations/2013-wjax-netty/',
  },
  {
    title: 'Vert.x: The next-gen polyglot asynchronous platform',
    event: 'EclipseCon Europe',
    date: '2013-11',
    slides: '/presentations/2013-eclipsecon-eu-vertx/',
  },
  {
    title: 'Vert.x: The next-gen polyglot asynchronous platform',
    event: 'JUG Frankfurt',
    date: '2013-10',
    slides: '/presentations/2013-jugffm-vertx/',
    note: 'Extended version of the EclipseCon EU talk',
  },
  {
    title: 'High performance networking on the JVM: Lessons learned',
    event: 'JAX',
    date: '2013-05',
    slides: '/presentations/2013-jax-networking-on-jvm/',
  },
];
