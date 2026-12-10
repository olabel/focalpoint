import type { PageRoute } from './siteData';

export interface RouteSeoMeta {
  route: PageRoute;
  path: string;
  breadcrumbLabel: string;
  title: string;
  description: string;
  keywords: string;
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
    breadcrumbLabel: 'Home',
    title: 'Focal Point Projects | Civil, Structural & EPC Engineering | COREN Certified',
    description:
      'COREN-supervised EPC contractor delivering civil engineering, clear-span structural steel portals, deep foundation piling, and turnkey construction to ISO 45001 QA standards.',
    keywords:
      'EPC contractor, civil engineering contractors, structural engineering firm, turnkey construction company, design-build contractor, structural steel erection, deep bored piling, hollow clay-pot slab, ISO 45001 construction safety, COREN certified engineering',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: DEFAULT_OG_ALT,
  },
  projects: {
    route: 'projects',
    path: '/projects',
    breadcrumbLabel: 'Projects & Case Studies',
    title: 'Delivered Projects & Case Studies | Focal Point Projects',
    description:
      'Inspect delivered structural steel portals, athletics stadia, rigid concrete roadways, deep piling cores, institutional estates, and turnkey command interiors.',
    keywords:
      'civil engineering case studies, structural steel portal projects, Five Star Logistics canopy, athletics stadium truss rigging, rigid concrete estate road, deep piling Lagos, turnkey command suite fit-out',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: DEFAULT_OG_ALT,
  },
  capabilities: {
    route: 'capabilities',
    path: '/capabilities',
    breadcrumbLabel: 'Capabilities & EPC Delivery',
    title: 'Capabilities & EPC Delivery | Focal Point Projects',
    description:
      'Single-source Design-Build engineering, geotechnical piling, universal beam steel fabrication, rigid concrete infrastructure, executive fit-out, and ISO 45001 governance.',
    keywords:
      'design-build EPC capabilities, deep foundation piling, clear-span universal beam steel, rigid concrete pavement contractors, turnkey interior MEP commissioning, value engineering constructability, QA QC testing',
    ogImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.12_AM__1__b8a46617.jpeg',
    ogImageAlt: 'Clear-span industrial universal beam steel portal canopy built by Focal Point Projects',
  },
  insights: {
    route: 'insights',
    path: '/insights',
    breadcrumbLabel: 'Technical Briefs',
    title: 'Technical Briefs & Engineering Insights | Focal Point Projects',
    description:
      'Field-grounded engineering papers on coastal deep piling, clear-span port terminal canopies, stadium truss rigging, rigid concrete road drainage, and zero-LTI site safety.',
    keywords:
      'civil engineering technical briefs, coastal piling Lagos soils, hollow clay-pot ribbed slab design, clear-span steel canopy engineering, stadium crane rigging safety, rigid pavement storm drainage, zero-LTI construction safety',
    ogImage: '/src/assets/images/insight_deep_piling_structural_1796851429235.jpg',
    ogImageAlt: 'Coastal deep foundation piling and hollow-ribbed structural deck engineering',
  },
  firm: {
    route: 'firm',
    path: '/firm',
    breadcrumbLabel: 'Firm, Regional Map & ESG',
    title: 'About the Firm, Map & ESG Telemetry | Focal Point Projects',
    description:
      'Explore Focal Point Projects Limited (RC 1033772): corporate leadership, interactive Ikeja HQ and regional corridor map, and live sustainability and ISO 45001 safety metrics.',
    keywords:
      'Focal Point Projects Limited RC 1033772, Ikeja Lagos engineering firm, Agidingbi engineering headquarters, ESG sustainability construction metrics, ISO 45001 safety compliance ledger, Nigeria civil infrastructure contractor',
    ogImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.37_AM_84944bcf.jpeg',
    ogImageAlt: 'Executive command suite and corporate governance delivery by Focal Point Projects',
  },
  careers: {
    route: 'careers',
    path: '/careers',
    breadcrumbLabel: 'Careers & Internships',
    title: 'Careers, SIWES & Safety Culture | Focal Point Projects',
    description:
      'Apply for structural, civil, steel erection, and HSE engineering roles or structured SIWES undergraduate and graduate engineering pupilage under COREN mentorship.',
    keywords:
      'civil engineering jobs Lagos, structural steel engineer careers, HSE QA officer construction jobs, SIWES civil engineering internship Nigeria, COREN engineering pupilage, zero-LTI construction safety culture',
    ogImage: '/src/assets/images/insight_safety_governance_site_1796851431063.jpg',
    ogImageAlt: 'Focal Point site engineering and HSE safety leadership in full protective gear',
  },
  contact: {
    route: 'contact',
    path: '/contact',
    breadcrumbLabel: 'Contact & Tenders',
    title: 'Tender & Engineering Inquiries | Focal Point Projects',
    description:
      'Initiate a tender inquiry or feasibility consultation with Focal Point senior engineering directors at our Agidingbi, Ikeja headquarters across Lagos, Ogun, and Abuja.',
    keywords:
      'construction tender inquiry Lagos, EPC proposal request, structural engineering consultation Nigeria, Agidingbi Ikeja engineering office, Focal Point Projects contact',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: DEFAULT_OG_ALT,
  },
  ethics: {
    route: 'ethics',
    path: '/ethics',
    breadcrumbLabel: 'Ethics & Integrity',
    title: 'Ethics & Engineering Integrity | Focal Point Projects',
    description:
      'Read our binding anti-bribery code, laboratory concrete cube verification honesty, fair vendor procurement standards, and worker safety stop-work guarantees.',
    keywords:
      'engineering ethics anti-bribery code, construction quality testing integrity, transparent EPC procurement standards, ISO 45001 worker stop-work authority',
    ogImage: '/src/assets/images/insight_safety_governance_site_1796851431063.jpg',
    ogImageAlt: 'ISO 45001 safety governance and engineering verification standards',
  },
  privacy: {
    route: 'privacy',
    path: '/privacy',
    breadcrumbLabel: 'Privacy Policy',
    title: 'Privacy Policy & NDPA Notice | Focal Point Projects',
    description:
      'Understand how Focal Point Projects Limited safeguards client tender correspondence, engineering recruitment records, and corporate communications under NDPA compliance.',
    keywords:
      'Focal Point Projects privacy policy, Nigeria Data Protection Act NDPA compliance, tender correspondence confidentiality, corporate data controller notice',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: DEFAULT_OG_ALT,
  },
};

export function routeToHref(route: PageRoute): string {
  return ROUTE_SEO_CONFIG[route]?.path || '/';
}
