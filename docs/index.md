---
layout: home

hero:
  name: Zach Philipp
  text: Building cool things, one semicolon at a time.
  tagline: Developer working mostly in Node.js and TypeScript. I build open-source tools for Node, React, and Vue.
  image:
    src: /images/profile.webp
    alt: Zach Philipp
  actions:
    - theme: brand
      text: See my projects
      link: /projects/
    - theme: alt
      text: About me
      link: /about

features:
  - icon: 🔐
    title: active-directory
    details: A TypeScript-first Active Directory client for Node.js. Log users in, look up users and groups, and check group membership over LDAP.
    link: /projects/active-directory
    linkText: Learn more
  - icon: 📦
    title: headless-upload
    details: A headless React hook and Vue 3 composable for file uploads with real progress, retries, cancellation, and chunked uploads.
    link: /projects/headless-upload
    linkText: Learn more
  - icon: 📅
    title: DateTime Picker
    details: A date and time picker for shadcn/ui, built on React Aria. Pick down to the day, minute, or second.
    link: /projects/datetime-picker
    linkText: Learn more
---

<div class="vp-doc home-stack">

## Tech stack

<div class="chips">
  <span>TypeScript</span>
  <span>JavaScript</span>
  <span>Node.js</span>
  <span>React</span>
  <span>Vue</span>
  <span>Python</span>
  <span>SQL</span>
  <span>HTML &amp; CSS</span>
</div>

These days I spend most of my time in Node.js. It's where I feel most at home, and I love how fast you can build something useful from scratch.

</div>

<style>
.home-stack {
  max-width: 1152px;
  margin: 48px auto 0;
  padding: 0 24px;
}
@media (min-width: 640px) {
  .home-stack { padding: 0 48px; }
}
@media (min-width: 960px) {
  .home-stack { padding: 0 64px; }
}
</style>
