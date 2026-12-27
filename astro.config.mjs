import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const rawSiteUrl = (process.env.SITE_URL || '').trim();
const resolvedSiteUrl = rawSiteUrl
  ? /^https?:\/\//i.test(rawSiteUrl)
    ? rawSiteUrl
    : `https://${rawSiteUrl}`
  : 'https://patrickgreenan.com';

// https://astro.build/config
export default defineConfig({
  // Set SITE_URL in GitHub Repository Variables (e.g. https://yourdomain.com)
  // or update the fallback URL above once your custom domain is live.
  site: resolvedSiteUrl,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
