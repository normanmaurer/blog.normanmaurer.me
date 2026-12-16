/**
 * Open source projects. `featured` ones are shown on the start page.
 */
import type { IconName } from '../components/Icon.astro';

export type Project = {
  name: string;
  href: string;
  description: string;
  role?: string;
  icon?: IconName;
  featured?: boolean;
  /** Projects that are no longer actively worked on. */
  archived?: boolean;
};

export const projects: Project[] = [
  {
    name: 'Netty',
    href: 'https://github.com/netty/netty',
    description:
      'Asynchronous, event-driven network application framework for building high-performance protocol servers and clients on the JVM.',
    role: 'Project lead',
    icon: 'netty',
    featured: true,
  },
  {
    name: 'SwiftNIO',
    href: 'https://github.com/apple/swift-nio',
    description:
      'Cross-platform, event-driven network application framework for Swift, inspired by Netty.',
    role: 'Founder',
    icon: 'swift',
    featured: true,
  },
  {
    name: 'netty-tcnative',
    href: 'https://github.com/netty/netty-tcnative',
    description:
      'Fork of Tomcat Native that gives Netty fast OpenSSL and BoringSSL-based TLS.',
    role: 'Maintainer',
    icon: 'netty',
    featured: true,
  },
  {
    name: 'Apache Software Foundation',
    href: 'https://www.apache.org',
    description: 'Member of the ASF, which is home to hundreds of open source projects.',
    role: 'Member',
    icon: 'apache',
  },
  {
    name: 'Netty in Action — sample code',
    href: 'https://github.com/normanmaurer/netty-in-action',
    description: 'All the code listings from the book, ready to build and run.',
    role: 'Author',
    icon: 'book',
  },
  {
    name: 'Vert.x',
    href: 'https://vertx.io',
    description:
      'A toolkit for building reactive applications on the JVM. I worked on it during my time at Red Hat.',
    role: 'Former core developer',
    archived: true,
  },
  {
    name: 'Apache James jSPF',
    href: 'https://james.apache.org/jspf/',
    description:
      'A pure Java Sender Policy Framework (SPF) implementation for detecting email spoofing.',
    archived: true,
  },
  {
    name: 'niosmtp',
    href: 'https://github.com/normanmaurer/niosmtp',
    description: 'A NIO implementation of an SMTP/LMTP client.',
    archived: true,
  },
  {
    name: 'Autobahn Testsuite Maven Plugin',
    href: 'https://github.com/normanmaurer/autobahntestsuite-maven-plugin',
    description: 'Runs the Autobahn WebSocket test suite as part of your Maven build.',
    archived: true,
  },
];
