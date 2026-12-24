import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['framer-motion', 'gsap'],
          'vendor-three': ['three', '@react-three/fiber'],
        },
      },
    },
  },
  assetsInclude: [
    '**/*.mpeg',
    '**/*.MPEG',
    '**/*.mpg',
    '**/*.MPG',
    '**/*.mp3',
    '**/*.MP3',
    '**/*.m4a',
    '**/*.M4A',
    '**/*.mp4',
    '**/*.MP4',
    '**/*.opus',
    '**/*.OPUS',
    '**/*.flac',
    '**/*.FLAC',
    '**/*.aac',
    '**/*.AAC',
    '**/*.wav',
    '**/*.WAV',
    '**/*.ogg',
    '**/*.OGG',
  ],
  server: {
    watch: {
      ignored: ['**/*.crdownload', '**/*.part', '**/*.tmp'],
    },
  },
});
