import { useEffect } from 'react';
import {
  CAPABILITIES,
  CAREER_VACANCIES,
  COMPANY_META,
  ENGINEERING_FAQS,
  INSIGHTS,
  PROJECTS,
  type PageRoute,
} from '../data/siteData';
import {
  DEFAULT_OG_ALT,
  DEFAULT_OG_IMAGE,
  ROUTE_SEO_CONFIG,
} from '../data/seoRoutes';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertRouteJsonLd(payload: Record<string, unknown> | null) {
  const existing = document.getElementById('route-jsonld');
  if (!payload) {
    if (existing) existing.remove();
    return;
  }

  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'route-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

function buildRouteJsonLd(route: PageRoute, origin: string): Record<string, unknown> {
  const meta = ROUTE_SEO_CONFIG[route];
  const canonicalUrl = `${origin}${meta.path}`;
  const orgId = `${origin}/#organization`;

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${origin}/`,
    },
  ];
  if (route !== 'home') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: meta.breadcrumbLabel,
      item: canonicalUrl,
    });
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  ];

  if (route === 'projects') {
    graph.push({
      '@type': 'CollectionPage',
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': `${origin}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'CreativeWork',
            name: p.title,
            description: p.summary,
            image: `${origin}${p.coverImage}`,
            locationCreated: {
              '@type': 'Place',
              name: p.location,
            },
            creator: { '@id': orgId },
          },
        })),
      },
    });
  } else if (route === 'capabilities') {
    graph.push({
      '@type': 'WebPage',
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      mainEntity: {
        '@type': 'OfferCatalog',
        name: 'EPC & Engineering Capabilities',
        itemListElement: CAPABILITIES.map((c) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: c.title,
            description: c.summary,
            provider: { '@id': orgId },
          },
        })),
      },
    });
    graph.push({
      '@type': 'FAQPage',
      mainEntity: ENGINEERING_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
  } else if (route === 'insights') {
    graph.push({
      '@type': 'CollectionPage',
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: INSIGHTS.length,
        itemListElement: INSIGHTS.map((a, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'TechArticle',
            headline: a.title,
            description: a.excerpt,
            articleSection: a.category,
            image: `${origin}${a.coverImage}`,
            author: {
              '@type': 'Organization',
              name: a.author,
            },
            publisher: { '@id': orgId },
          },
        })),
      },
    });
  } else if (route === 'careers') {
    graph.push({
      '@type': 'WebPage',
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: CAREER_VACANCIES.length,
        itemListElement: CAREER_VACANCIES.map((role, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'JobPosting',
            title: role.title,
            description: `${role.summary} Qualification: ${role.qualification}. Experience: ${role.experience}.`,
            employmentType: role.type === 'Full-Time' ? 'FULL_TIME' : 'CONTRACTOR',
            hiringOrganization: {
              '@type': 'Organization',
              name: COMPANY_META.name,
              sameAs: origin,
            },
            jobLocation: {
              '@type': 'Place',
              address: {
                '@type': 'PostalAddress',
                addressLocality: role.location,
                addressCountry: 'NG',
              },
            },
          },
        })),
      },
    });
  } else if (route === 'firm') {
    graph.push({
      '@type': 'AboutPage',
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      mainEntity: { '@id': orgId },
    });
  } else if (route === 'contact') {
    graph.push({
      '@type': 'ContactPage',
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      mainEntity: { '@id': orgId },
    });
  } else {
    graph.push({
      '@type': 'WebPage',
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      about: { '@id': orgId },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function useDocumentSeo(route: PageRoute | 'not-found') {
  useEffect(() => {
    const origin = window.location.origin;

    if (route === 'not-found') {
      const title = 'Page Not Found (404) | Focal Point Projects';
      const description =
        'The requested page could not be found. Explore Focal Point Projects civil engineering, structural steel, and turnkey EPC commissions.';
      document.title = title;
      upsertMeta('name', 'robots', 'noindex, follow');
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:title', title);
      upsertMeta('property', 'og:description', description);
      upsertMeta('property', 'og:image', `${origin}${DEFAULT_OG_IMAGE}`);
      upsertMeta('property', 'og:image:alt', DEFAULT_OG_ALT);
      upsertMeta('property', 'og:url', `${origin}${window.location.pathname}`);
      upsertMeta('name', 'twitter:title', title);
      upsertMeta('name', 'twitter:description', description);
      upsertMeta('name', 'twitter:image', `${origin}${DEFAULT_OG_IMAGE}`);
      upsertMeta('name', 'twitter:image:alt', DEFAULT_OG_ALT);
      upsertLink('canonical', `${origin}/`);
      upsertRouteJsonLd(null);
      return;
    }

    const meta = ROUTE_SEO_CONFIG[route] || ROUTE_SEO_CONFIG.home;
    const absoluteCanonical = `${origin}${meta.path}`;
    const absoluteImage = `${origin}${meta.ogImage}`;

    document.title = meta.title;
    upsertMeta(
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'keywords', meta.keywords);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:image', absoluteImage);
    upsertMeta('property', 'og:image:alt', meta.ogImageAlt);
    upsertMeta('property', 'og:url', absoluteCanonical);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', absoluteImage);
    upsertMeta('name', 'twitter:image:alt', meta.ogImageAlt);
    upsertLink('canonical', absoluteCanonical);
    upsertLink('alternate', absoluteCanonical, 'en-NG');
    upsertLink('alternate', absoluteCanonical, 'en');
    upsertLink('alternate', absoluteCanonical, 'x-default');
    upsertRouteJsonLd(buildRouteJsonLd(route, origin));
  }, [route]);
}
