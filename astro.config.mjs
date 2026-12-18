import { defineConfig } from 'astro/config';

// Statyczny build → GitHub Actions → SFTP na home.pl
export default defineConfig({
  site: 'https://oleastudio.pl',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
});
