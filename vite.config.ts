import { defineConfig } from 'vite';

// Relative base so the build works on GitHub Pages (served from /krill/) and from a plain folder.
export default defineConfig({
  base: './',
});
