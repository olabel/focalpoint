import { PageRoute } from './siteData';

export interface RouteSeoMeta {
  route: PageRoute;
  path: string;
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
}

export const DEFAULT_OG_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.11_AM_8f78bde0.jpeg';
export const DEFAULT_OG_ALT =
  'Focal Point Projects structural steel stadium grandstand, eight-lane running track, and competition pitch';

export const ROUTE_SEO_CONFIG: Record<PageRoute, RouteSeoMeta> = {
  home: {
    route: 'home',
    path: '/',
    title: 'Focal Point Projects — Civil, Structural & EPC Engineering',
    description:
      'Multidisciplinary EPC contractor delivering civil engineering, structural steel portals, deep foundations, and turnkey construction to ISO 45001 QA standards.',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: DEFAULT_OG_ALT,
  },
  projects: {
    route: 'projects',
    path: '/projects',
    title: 'Delivered Projects & Case Studies | Focal Point Projects',
    description:
      'Inspect delivered structural steel portals, sports stadia, rigid concrete roadways, deep piling cores, and turnkey command interiors across active sectors.',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: DEFAULT_OG_ALT,
  },
  capabilities: {
    route: 'capabilities',
    path: '/capabilities',
    title: 'Capabilities & EPC Delivery | Focal Point Projects',
    description:
      'Design-build civil engineering, structural steel erection, deep geotechnical piling, value engineering, constructability analysis, and ISO 45001 governance.',
    ogImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.12_AM__1__b8a46617.jpeg',
    ogImageAlt: 'Clear-span industrial universal beam steel portal canopy built by Focal Point Projects',
  },
  insights: {
    route: 'insights',
    path: '/insights',
    title: 'Technical Briefs & Engineering Insights | Focal Point Projects',
    description:
      'Engineering briefs covering deep foundation piling, clear-span portal steel canopies, stormwater road corridors, executive fit-outs, and zero-LTI site safety.',
    ogImage: '/src/assets/images/insight_deep_piling_structural_1796851429235.jpg',
    ogImageAlt: 'Coastal deep foundation piling and hollow-ribbed structural deck engineering',
  },
  firm: {
    route: 'firm',
    path: '/firm',
    title: 'About the Firm, Map & ESG Telemetry | Focal Point Projects',
    description:
      'Explore corporate governance, interactive regional operations map, and live sustainability and ISO 45001 safety compliance telemetry for Focal Point Projects.',
    ogImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.37_AM_84944bcf.jpeg',
    ogImageAlt: 'Executive command suite and corporate governance delivery by Focal Point Projects',
  },
  careers: {
    route: 'careers',
    path: '/careers',
    title: 'Careers, SIWES & Safety Culture | Focal Point Projects',
    description:
      'Apply for structural, civil, steel erection, HSE, and quantity surveying roles or structured SIWES and graduate engineering fellowships under zero-LTI rules.',
    ogImage: '/src/assets/images/insight_safety_governance_site_1796851431063.jpg',
    ogImageAlt: 'Focal Point site engineering and HSE safety leadership in full protective gear',
  },
  contact: {
    route: 'contact',
    path: '/contact',
    title: 'Tender & Engineering Inquiries | Focal Point Projects',
    description:
      'Connect with senior engineering directors for design-build proposals, feasibility studies, industrial steel tenders, and turnkey infrastructure commissions.',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: DEFAULT_OG_ALT,
  },
  ethics: {
    route: 'ethics',
    path: '/ethics',
    title: 'Ethics & Engineering Integrity | Focal Point Projects',
    description:
      'Review our corporate anti-bribery code, laboratory concrete cube verification honesty, transparent vendor procurement rules, and worker safety standards.',
    ogImage: '/src/assets/images/insight_safety_governance_site_1796851431063.jpg',
    ogImageAlt: 'ISO 45001 safety governance and engineering verification standards',
  },
  privacy: {
    route: 'privacy',
    path: '/privacy',
    title: 'Privacy Policy & NDPA Notice | Focal Point Projects',
    description:
      'Learn how Focal Point Projects Limited safeguards tender correspondence, recruitment records, and corporate communication data under NDPA rules.',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: DEFAULT_OG_ALT,
  },
};

export function routeToHref(route: PageRoute): string {
  return ROUTE_SEO_CONFIG[route]?.path || '/';
}
