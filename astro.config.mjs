import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://portfoliotonyrobert.vercel.app',
  // Keeps the existing /work.html style URLs working.
  build: { format: 'file' },
  devToolbar: { enabled: false },
  integrations: [react()],
  // Served from our own site, with a fallback sized to match so text does not jump.
  fonts: [
    {
      provider: fontProviders.google(), name: 'Fraunces', cssVariable: '--font-serif',
      weights: ['400 600'], styles: ['normal', 'italic'], subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
      options: { experimental: { variableAxis: { opsz: [['9', '144']] } } },
    },
    {
      provider: fontProviders.google(), name: 'Inter', cssVariable: '--font-sans',
      weights: ['400 600'], styles: ['normal'], subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(), name: 'Source Code Pro', cssVariable: '--font-mono',
      weights: [500], styles: ['normal'], subsets: ['latin'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],
  vite: { plugins: [tailwindcss()] },
});
