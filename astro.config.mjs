// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://matthewlee-ailog.com',
  integrations: [
    sitemap({
      // 미완성 섹션은 공개 전까지 사이트맵에서 제외 (docs/planned-sections.md 참고)
      filter: (page) => !/^\/(pricing|browsers|calculator|gov|guides|models)\/?$/.test(new URL(page).pathname),
    }),
  ],
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko', 'en', 'es', 'pt'],
    routing: {
      prefixDefaultLocale: false,
    }
  },
  vite: {
    plugins: [tailwindcss()]
  }
});