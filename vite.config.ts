import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

// Đọc package.json một lần khi Vite khởi động
const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf-8'));

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  define: {
    // Vite thay mọi chỗ viết __APP_VERSION__ bằng chuỗi này ngay lúc build
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
});
