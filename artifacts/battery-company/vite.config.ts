import path from 'path';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin, type ResolvedConfig } from 'vite';
import { APPLICATION_SOCIAL_CARDS } from './src/data/application-social-cards';

const rawPort = process.env.PORT;

if (!rawPort) {
  throw new Error(
    'PORT environment variable is required but was not provided.',
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const basePath = process.env.BASE_PATH;

if (!basePath) {
  throw new Error(
    'BASE_PATH environment variable is required but was not provided.',
  );
}

type SocialCard = (typeof APPLICATION_SOCIAL_CARDS)[keyof typeof APPLICATION_SOCIAL_CARDS];

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char] ?? char);
}

function applyApplicationMetadata(html: string, slug: keyof typeof APPLICATION_SOCIAL_CARDS) {
  const card: SocialCard = APPLICATION_SOCIAL_CARDS[slug];
  const canonical = `https://powerionix.com/applications/${slug}`;
  const replacements: Array<[RegExp, string]> = [
    [/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(card.title)}</title>`],
    [/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeHtml(card.description)}" />`],
    [/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonical}" />`],
    [/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonical}" />`],
    [/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(card.title)}" />`],
    [/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeHtml(card.description)}" />`],
    [/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${card.image}" />`],
    [/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeHtml(card.title)}" />`],
    [/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapeHtml(card.description)}" />`],
    [/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${card.image}" />`],
  ];

  return replacements.reduce(
    (document, [pattern, replacement]) => document.replace(pattern, replacement),
    html,
  );
}

function applicationSocialMetadata(): Plugin {
  let config: ResolvedConfig;

  return {
    name: 'application-social-metadata',
    configResolved(resolvedConfig) {
      config = resolvedConfig;
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const pathname = req.url?.split('?')[0] ?? '';
        const slug = pathname.match(/^\/applications\/([^/]+)\/?$/)?.[1] as
          | keyof typeof APPLICATION_SOCIAL_CARDS
          | undefined;

        if (!slug || !Object.hasOwn(APPLICATION_SOCIAL_CARDS, slug)) {
          next();
          return;
        }

        try {
          const indexPath = path.resolve(config.root, 'index.html');
          const html = await readFile(indexPath, 'utf-8');
          const transformedHtml = await server.transformIndexHtml(pathname, html);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html');
          res.end(applyApplicationMetadata(transformedHtml, slug));
        } catch (error) {
          next(error);
        }
      });
    },
    async writeBundle() {
      const indexPath = path.resolve(config.build.outDir, 'index.html');
      const indexHtml = await readFile(indexPath, 'utf-8');

      await Promise.all(
        Object.keys(APPLICATION_SOCIAL_CARDS).map(async (slug) => {
          const routeDirectory = path.resolve(config.build.outDir, 'applications', slug);
          await mkdir(routeDirectory, { recursive: true });
          await writeFile(
            path.resolve(routeDirectory, 'index.html'),
            applyApplicationMetadata(
              indexHtml,
              slug as keyof typeof APPLICATION_SOCIAL_CARDS,
            ),
          );
        }),
      );
    },
  };
}

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    applicationSocialMetadata(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(
        import.meta.dirname,
        '..',
        '..',
        'attached_assets',
      ),
    },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist/public'),
    emptyOutDir: true,
  },
  server: {
    port,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: true,
    fs: {
      strict: true,
    },
  },
  preview: {
    port,
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
