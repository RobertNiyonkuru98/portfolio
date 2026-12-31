import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://portfolio-ubwenges-projects.vercel.app',
  // Keeps the existing /work.html style URLs working.
  build: { format: 'file' },
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
