// @ts-check
import { defineConfig, envField } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import preact from '@astrojs/preact';

// https://astro.build/config
export default defineConfig({
  env: {
    schema: {
      API_URL: envField.string({ context: 'server', access: 'public', default: '' }),
    },
  },
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [preact()]
});
