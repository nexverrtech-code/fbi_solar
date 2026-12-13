import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: {
    manifest: !isSsrBuild,
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    // Never inline fonts as data: URIs (keeps the Content-Security-Policy strict).
    assetsInlineLimit: (file: string) => (file.endsWith('.woff2') ? false : undefined),
  },
}));
