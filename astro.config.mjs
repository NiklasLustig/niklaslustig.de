import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Vorschau aller Entwürfe unter /entwurf/<name>. Der Live-Build auf Vercel lässt
// sie weg, dort gibt es nur den in src/designs/aktiv.ts gewählten.
const entwuerfe = {
  name: 'entwuerfe',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      if (process.env.VERCEL_ENV === 'production') return;
      for (const name of ['dirigat', 'saeulen', 'treppe']) {
        injectRoute({ pattern: `/entwurf/${name}`, entrypoint: `./src/designs/${name}/Home.astro` });
      }
    },
  },
};

export default defineConfig({
  // Drives canonical URLs, the sitemap and the absolute og:image URL, so it has
  // to match the host that actually serves. Vercel redirects the apex to www
  // (308), so www is that host. If the apex is ever made primary in Vercel,
  // change this back — a canonical that redirects is the bug this avoids.
  site: 'https://www.niklaslustig.de',
  integrations: [entwuerfe, sitemap({ filter: (page) => !page.includes('/entwurf/') })],
});
