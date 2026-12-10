import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import { ROUTE_SEO_CONFIG, type RouteSeoMeta } from './src/data/seoRoutes.ts';

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildStaticRouteSchema(meta: RouteSeoMeta, siteOrigin: string): string {
  const routeUrl = `${siteOrigin}${meta.path}`;
  const pageType =
    meta.route === 'projects' || meta.route === 'insights'
      ? 'CollectionPage'
      : meta.route === 'firm'
        ? 'AboutPage'
        : meta.route === 'contact'
          ? 'ContactPage'
          : 'WebPage';

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${siteOrigin || ''}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: meta.breadcrumbLabel,
            item: routeUrl,
          },
        ],
      },
      {
        '@type': pageType,
        url: routeUrl,
        name: meta.title,
        description: meta.description,
        primaryImageOfPage: `${siteOrigin}${meta.ogImage}`,
        isPartOf: { '@id': '#website' },
        about: { '@id': '#organization' },
      },
    ],
  };

  return JSON.stringify(schema);
}

function injectRouteMeta(
  html: string,
  meta: RouteSeoMeta,
  siteOrigin: string
): string {
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeKeywords = escapeHtmlAttr(meta.keywords);
  const safeAlt = escapeHtmlAttr(meta.ogImageAlt);
  const routeUrl = `${siteOrigin}${meta.path}`;
  const imageUrl = `${siteOrigin}${meta.ogImage}`;
  const routeJsonLd = buildStaticRouteSchema(meta, siteOrigin);

  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="keywords"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="keywords" content="${safeKeywords}" />`
    )
    .replace(
      /<link\s+rel="manifest"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="manifest" href="/site.webmanifest" />\n    <link rel="canonical" href="${routeUrl}" />\n    <link rel="alternate" hreflang="en-NG" href="${routeUrl}" />\n    <link rel="alternate" hreflang="en" href="${routeUrl}" />\n    <link rel="alternate" hreflang="x-default" href="${routeUrl}" />`
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${routeUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:image"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${imageUrl}" />`
    )
    .replace(
      /<meta\s+property="og:image:alt"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:alt" content="${safeAlt}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${imageUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:image:alt"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image:alt" content="${safeAlt}" />`
    )
    .replace(
      /<\/head>/i,
      `    <script type="application/ld+json" id="route-jsonld">${routeJsonLd}</script>\n  </head>`
    );
}

function buildNotFoundShell(rootHtml: string): string {
  const title = 'Page Not Found (404) | Focal Point Projects';
  const desc =
    'The requested page could not be found. Explore Focal Point Projects civil engineering, structural steel, and turnkey EPC commissions.';
  return rootHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
    .replace(
      /<meta\s+name="robots"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="noindex, follow" />`
    )
    .replace(
      /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${desc}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${title}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${desc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${title}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${desc}" />`
    );
}

const ROOT_DIR = import.meta.dirname;

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(ROOT_DIR, 'dist');
          const srcAssets = path.resolve(ROOT_DIR, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }

          // Emit per-route HTML shells with route-specific SEO/OG/JSON-LD tags + proper noindex 404 fallback
          const indexHtmlPath = path.join(distDir, 'index.html');
          if (fs.existsSync(indexHtmlPath)) {
            const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
            const rawOrigin = (process.env.SITE_URL || process.env.APP_URL || '').replace(
              /\/+$/,
              ''
            );
            const rootCanonical = `${rawOrigin || ''}/`;

            let updatedRoot = baseHtml.replace(
              /<link\s+rel="manifest"\s+href="[^"]*"\s*\/?>/i,
              `<link rel="manifest" href="/site.webmanifest" />\n    <link rel="canonical" href="${rootCanonical}" />\n    <link rel="alternate" hreflang="en-NG" href="${rootCanonical}" />\n    <link rel="alternate" hreflang="en" href="${rootCanonical}" />\n    <link rel="alternate" hreflang="x-default" href="${rootCanonical}" />`
            );
            if (rawOrigin) {
              updatedRoot = updatedRoot
                .replace(
                  /<meta\s+property="og:url"\s+content="\/"\s*\/?>/i,
                  `<meta property="og:url" content="${rawOrigin}/" />`
                )
                .replace(/content="\/(assets\/aistudio\/[^"]+)"/gi, `content="${rawOrigin}/$1"`);

              const sitemapPath = path.join(distDir, 'sitemap.xml');
              if (fs.existsSync(sitemapPath)) {
                const sm = fs
                  .readFileSync(sitemapPath, 'utf8')
                  .replace(/<loc>(\/[^<]*)<\/loc>/g, `<loc>${rawOrigin}$1</loc>`)
                  .replace(/<image:loc>(\/[^<]*)<\/image:loc>/g, `<image:loc>${rawOrigin}$1</image:loc>`);
                fs.writeFileSync(sitemapPath, sm);
              }
              const robotsPath = path.join(distDir, 'robots.txt');
              if (fs.existsSync(robotsPath)) {
                const rb = fs
                  .readFileSync(robotsPath, 'utf8')
                  .replace(/^Sitemap:\s*\/sitemap\.xml/m, `Sitemap: ${rawOrigin}/sitemap.xml`);
                fs.writeFileSync(robotsPath, rb);
              }
            }
            fs.writeFileSync(indexHtmlPath, updatedRoot);

            for (const routeMeta of Object.values(ROUTE_SEO_CONFIG)) {
              if (routeMeta.route === 'home') continue;
              const routeDir = path.join(distDir, routeMeta.route);
              fs.mkdirSync(routeDir, { recursive: true });
              fs.writeFileSync(
                path.join(routeDir, 'index.html'),
                injectRouteMeta(baseHtml, routeMeta, rawOrigin)
              );
            }

            // Static host 404.html fallback with explicit noindex, follow directive
            fs.writeFileSync(path.join(distDir, '404.html'), buildNotFoundShell(updatedRoot));
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(ROOT_DIR, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
