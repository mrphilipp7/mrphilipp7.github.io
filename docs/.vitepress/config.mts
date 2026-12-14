import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Zach Philipp',
  description: 'Developer building open-source tools for Node.js, React, and Vue.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
  ],
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'About', link: '/about' },
      { text: 'Projects', link: '/projects/', activeMatch: '/projects/' },
    ],
    // No sidebar: a personal site, not a docs site.
    sidebar: false,
    aside: false,
    socialLinks: [
      { icon: 'github', link: 'https://github.com/mrphilipp7' },
      { icon: 'npm', link: 'https://www.npmjs.com/~mrphilipp7' },
    ],
    footer: {
      copyright: `© ${new Date().getFullYear()} Zachary Philipp. All Rights Reserved.`,
    },
    docFooter: { prev: false, next: false },
  },
});
