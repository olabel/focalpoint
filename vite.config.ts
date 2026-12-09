import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

const STATIC_ROUTE_SHELLS = [
  {
    route: 'projects',
    title: 'Delivered Projects & Case Studies | Focal Point Projects',
    description:
      'Inspect delivered structural steel portals, sports stadia, rigid concrete roadways, deep piling cores, and turnkey command interiors across active sectors.',
    ogImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.11_AM_8f78bde0.jpeg',
  },
  {
    route: 'capabilities',
    title: 'Capabilities & EPC Delivery | Focal Point Projects',
    description:
      'Design-build civil engineering, structural steel erection, deep geotechnical piling, value engineering, constructability analysis, and ISO 45001 governance.',
    ogImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.12_AM__1__b8a46617.jpeg',
  },
  {
    route: 'insights',
    title: 'Technical Briefs & Engineering Insights | Focal Point Projects',
    description:
      'Engineering briefs covering deep foundation piling, clear-span portal steel canopies, stormwater road corridors, executive fit-outs, and zero-LTI site safety.',
    ogImage: '/src/assets/images/insight_deep_piling_structural_1796851429235.jpg',
  },
  {
    route: 'firm',
    title: 'About the Firm, Map & ESG Telemetry | Focal Point Projects',
    description:
      'Explore corporate governance, interactive regional operations map, and live sustainability and ISO 45001 safety compliance telemetry for Focal Point Projects.',
    ogImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.37_AM_84944bcf.jpeg',
  },
  {
    route: 'careers',
    title: 'Careers, SIWES & Safety Culture | Focal Point Projects',
    description:
      'Apply for structural, civil, steel erection, HSE, and quantity surveying roles or structured SIWES and graduate engineering fellowships under zero-LTI rules.',
    ogImage: '/src/assets/images/insight_safety_governance_site_1796851431063.jpg',
  },
  {
    route: 'contact',
    title: 'Tender & Engineering Inquiries | Focal Point Projects',
    description:
      'Connect with senior engineering directors for design-build proposals, feasibility studies, industrial steel tenders, and turnkey infrastructure commissions.',
    ogImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.11_AM_8f78bde0.jpeg',
  },
  {
    route: 'ethics',
    title: 'Ethics & Engineering Integrity | Focal Point Projects',
    description:
      'Review our corporate anti-bribery code, laboratory concrete cube verification honesty, transparent vendor procurement rules, and worker safety standards.',
    ogImage: '/src/assets/images/insight_safety_governance_site_1796851431063.jpg',
  },
  {
    route: 'privacy',
    title: 'Privacy Policy & NDPA Notice | Focal Point Projects',
    description:
      'Learn how Focal Point Projects Limited safeguards tender correspondence, recruitment records, and corporate communication data under NDPA rules.',
    ogImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.11_AM_8f78bde0.jpeg',
  },
];

function escapeHtmlAttr(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function injectRouteMeta(
  html: string,
  meta: { route: string; title: string; description: string; ogImage: string },
  siteOrigin: string
): string {
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const routeUrl = `${siteOrigin}/${meta.route}`;
  const imageUrl = `${siteOrigin}${meta.ogImage}`;

  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="manifest"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="manifest" href="/site.webmanifest" />\n    <link rel="canonical" href="${routeUrl}" />`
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

          // Emit per-route HTML shells with route-specific SEO/OG tags + 404 fallback
          const indexHtmlPath = path.join(distDir, 'index.html');
          if (fs.existsSync(indexHtmlPath)) {
            const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
            const rawOrigin = (process.env.SITE_URL || process.env.APP_URL || '').replace(/\/+$/, '');
            const rootCanonical = `${rawOrigin || ''}/`;

            // Add canonical link (and rewrite URLs if SITE_URL / APP_URL is configured at build)
            let updatedRoot = baseHtml.replace(
              /<link\s+rel="manifest"\s+href="[^"]*"\s*\/?>/i,
              `<link rel="manifest" href="/site.webmanifest" />\n    <link rel="canonical" href="${rootCanonical}" />`
            );
            if (rawOrigin) {
              updatedRoot = updatedRoot
                .replace(/<meta\s+property="og:url"\s+content="\/"\s*\/?>/i, `<meta property="og:url" content="${rawOrigin}/" />`)
                .replace(/content="\/(assets\/aistudio\/[^"]+)"/gi, `content="${rawOrigin}/$1"`);

              const sitemapPath = path.join(distDir, 'sitemap.xml');
              if (fs.existsSync(sitemapPath)) {
                const sm = fs.readFileSync(sitemapPath, 'utf8').replace(/<loc>(\/[^<]*)<\/loc>/g, `<loc>${rawOrigin}$1</loc>`);
                fs.writeFileSync(sitemapPath, sm);
              }
              const robotsPath = path.join(distDir, 'robots.txt');
              if (fs.existsSync(robotsPath)) {
                const rb = fs.readFileSync(robotsPath, 'utf8').replace(/^Sitemap:\s*\/sitemap\.xml/m, `Sitemap: ${rawOrigin}/sitemap.xml`);
                fs.writeFileSync(robotsPath, rb);
              }
            }
            fs.writeFileSync(indexHtmlPath, updatedRoot);

            for (const routeMeta of STATIC_ROUTE_SHELLS) {
              const routeDir = path.join(distDir, routeMeta.route);
              fs.mkdirSync(routeDir, { recursive: true });
              fs.writeFileSync(
                path.join(routeDir, 'index.html'),
                injectRouteMeta(baseHtml, routeMeta, rawOrigin)
              );
            }

            // Static host 404.html fallback for SPA path recovery
            fs.writeFileSync(path.join(distDir, '404.html'), updatedRoot);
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
