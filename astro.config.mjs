import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
    site: 'https://quorivell.com',
    // Receipt links are private; keep the page out of the sitemap.
    integrations: [sitemap({ filter: (page) => !page.startsWith('https://quorivell.com/receipt') })],
    output: 'static',
    trailingSlash: 'never',
});
