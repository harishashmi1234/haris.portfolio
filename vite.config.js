import { resolve } from 'node:path';
import { defineConfig } from 'vite';
const r = (f) => resolve(import.meta.dirname, f);
export default defineConfig({
  base: './',
  build: { rollupOptions: { input: { index: r('index.html'), work: r('work.html'), services: r('services.html'), about: r('about.html'), contact: r('contact.html'), project: r('project.html'), cases: r('case-studies.html') } } },
  server: { host: true },
});
