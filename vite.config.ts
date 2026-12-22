import { defineConfig } from 'vite';

export default defineConfig({
  // 相対パスで出力し、サブパスでも動くようにする
  base: './',
  build: { target: 'es2022' },
});
