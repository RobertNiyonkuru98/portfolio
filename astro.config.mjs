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
      provider: fontProviders.google(), name: 'Geist', cssVariable: '--font-sans',
      weights: ['400 700'], styles: ['normal'], subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(), name: 'Instrument Serif', cssVariable: '--font-serif',
      weights: [400], styles: ['italic'], subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.google(), name: 'Geist Mono', cssVariable: '--font-mono',
      weights: [500], styles: ['normal'], subsets: ['latin'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],
  vite: { plugins: [tailwindcss()] },
});
