import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';

const environment = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const site = new URL(environment.SITE_URL || 'https://inocuar-blond.vercel.app/');
if (site.protocol !== 'https:' || site.pathname !== '/' || site.search || site.hash) {
  throw new Error('SITE_URL debe ser el origen público HTTPS, sin ruta, parámetros ni fragmentos.');
}
const indexable = environment.SITE_NOINDEX !== 'true' && environment.VERCEL_ENV !== 'preview';

export default defineConfig({
  site: site.href,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: () => indexable })],
  devToolbar: {
    enabled: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
