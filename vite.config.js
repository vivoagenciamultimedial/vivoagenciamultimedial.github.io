import { defineConfig } from 'vite';
export default defineConfig(({ mode }) => ({
  base: '/',
  publicDir: mode === 'pages' ? '.pages-public' : 'public',
}));
