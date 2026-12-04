cat << 'EOF' > astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://vishwassingh09.github.io',
  base: '/invitation',
  vite: {
    plugins: [tailwindcss()],
  },
});
EOF
