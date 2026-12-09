export type PageRoute =
  | 'home'
  | 'projects'
  | 'capabilities'
  | 'insights'
  | 'firm'
  | 'careers'
  | 'contact'
  | 'ethics'
  | 'privacy';

export interface HeroChapter {
  id: string;
  index: string;
  discipline: string;
  headline: string;
  summary: string;
  locationLabel: string;
  metricValue: string;
  metricLabel: string;
  targetRoute: PageRoute;
  ctaLabel: string;
  reelImages: {
    src: string;
    caption: string;
  }[];
}

export interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  benchmarkValue: string;
  benchmarkContext: string;
  image: string;
  imageCaption: string;
}

export interface MultidisciplinaryImpactCase {
  number: string;
  outcomeDomain: string;
  title: string;
  disciplinesCombined: string[];
  proofMechanism: string;
  measurableImpact: string;
  impactLabel: string;
}

export interface SafetyQualityPillar {
  number: string;
  code: string;
  title: string;
  description: string;
  metric: string;
}

export interface TransformationReel {
  id: string;
  index: string;
  title: string;
  location: string;
  sector: string;
  summary: string;
  beforeLabel: string;
  beforeImage: string;
  beforeCaption: string;
  afterLabel: string;
  afterImage: string;
  afterCaption: string;
}

export interface OfficeLocationSpec {
  id: string;
  city: string;
  region: string;
  badge: string;
  address: string;
  searchQuery: string;
  corridorScope: string;
  focusDisciplines: string;
  zoom: number;
}

export interface ProjectGalleryImage {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  sector:
    | 'Building & Structural'
    | 'Civil & Roads'
    | 'Industrial & Steel'
    | 'Interiors & Turnkey';
  location: string;
  year: string;
  client: string;
  status: 'Completed' | 'In Delivery' | 'Commissioned';
  summary: string;
  challenge: string;
  solution: string;
  metrics: {
    value: string;
    label: string;
  }[];
  coverImage: string;
  gallery: ProjectGalleryImage[];
  featured?: boolean;
}

export interface InsightArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  coverImage: string;
  imageCaption: string;
  detailImage: string;
  detailCaption: string;
  specs: {
    value: string;
    label: string;
  }[];
  excerpt: string;
  body: string[];
  keyTakeaway: string;
}

export interface CareerVacancy {
  id: string;
  code: string;
  title: string;
  discipline: 'Structural & Civil' | 'Industrial Steel' | 'HSE & Quality' | 'MEP & Quantity Surveying';
  location: string;
  type: 'Full-Time' | 'Project Contract';
  experience: string;
  qualification: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export interface InternshipTrack {
  id: string;
  number: string;
  title: string;
  duration: string;
  intakeWindow: string;
  audience: string;
  overview: string;
  rotations: string[];
  provision: string;
}

export interface CareerSafetyStandard {
  number: string;
  title: string;
  description: string;
  benchmark: string;
}

export interface EthicsCommitment {
  number: string;
  code: string;
  title: string;
  summary: string;
  standards: string[];
}

export interface PrivacyPolicySection {
  number: string;
  title: string;
  paragraphs: string[];
}

export interface ExecutiveEndorsement {
  id: string;
  quote: string;
  executiveName: string;
  role: string;
  organization: string;
  sector: string;
  projectId: string;
  projectTitle: string;
  outcomeMetric: string;
  outcomeLabel: string;
  portraitOrProjectImage: string;
}

export interface EngineeringFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const LOGO_ASSET_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.21.26_AM_095dd32e.jpeg';

export const COMPANY_META = {
  name: 'Focal Point Projects Limited',
  shortName: 'Focal Point',
  rcNumber: 'RC 1033772',
  tagline: 'Possibilities beyond expectation',
  positioningStatement:
    'We envision future possibilities and bring them to life through technical know-how and innovation.',
  email: 'kamalbello1@gmail.com',
  careersEmail: 'kamalbello1@gmail.com',
  ethicsEmail: 'kamalbello1@gmail.com',
  phones: ['08061175661', '08070975290', '08039346862'],
  primaryPhone: '08061175661',
  headquarters: '11a Lateef Jakande Way, Agidingbi, Ikeja, Lagos',
  offices: [
    {
      id: 'ikeja-hq',
      city: 'Ikeja, Lagos',
      region: 'Corporate Headquarters',
      badge: 'HQ · Lagos Mainland',
      address: '11a Lateef Jakande Way, Agidingbi, Ikeja, Lagos',
      searchQuery: '11a Lateef Jakande Way, Agidingbi, Ikeja, Lagos, Nigeria',
      corridorScope: 'Executive Leadership, Engineering Design, QA/QC & Procurement Command',
      focusDisciplines: 'Structural Engineering · Capital PMO · Turnkey Delivery',
      zoom: 15,
    },
    {
      id: 'victoria-island',
      city: 'Victoria Island, Lagos',
      region: 'Commercial & Marine Desk',
      badge: 'Lagos Island & Coastal',
      address: 'Commercial & Structural Piling Operations, Victoria Island, Lagos',
      searchQuery: 'Victoria Island, Lagos, Nigeria',
      corridorScope: 'Coastal Deep Piling, Executive Command Fit-Outs & Port Logistics',
      focusDisciplines: 'Bored Piling · Steel Canopies · Executive Interiors',
      zoom: 13,
    },
    {
      id: 'ogun-corridor',
      city: 'Ogun Industrial Corridor',
      region: 'Heavy Civil & Steel Works',
      badge: 'Southwest Industrial Belt',
      address: 'Heavy Earthworks, Concrete Pavements & Steel Fabrication Operations, Ogun State',
      searchQuery: 'Sagamu, Ogun State, Nigeria',
      corridorScope: 'Arterial Rigid Concrete Roads, Grading & Long-Span Steel Fabrication',
      focusDisciplines: 'Civil Earthworks · Rigid Pavements · Portal Steel',
      zoom: 12,
    },
    {
      id: 'abuja-fct',
      city: 'Abuja, FCT',
      region: 'Federal Capital Studio',
      badge: 'Northern & FCT Operations',
      address: 'Institutional, Sports & Residential Estates Desk, Central Business District, Abuja',
      searchQuery: 'Central Business District, Abuja, Nigeria',
      corridorScope: 'Institutional Campuses, Sports Stadia & Multi-Block Residential Estates',
      focusDisciplines: 'Institutional Estates · Stadium Works · Water Utilities',
      zoom: 12,
    },
  ] satisfies OfficeLocationSpec[],
};

export const SAFETY_QUALITY_STANDARDS: SafetyQualityPillar[] = [
  {
    number: '01',
    code: 'ISO 45001 HSE',
    title: 'Zero-Incident Site Governance',
    description:
      'Every project opens with hazard risk assessments, mandatory PPE and perimeter access control, engineered crane lift plans, and daily site toolbox briefings.',
    metric: '0 LTI Record',
  },
  {
    number: '02',
    code: 'BS / EUROCODE QA',
    title: 'Certified Material & Structural Testing',
    description:
      'Bar bending schedules, 7-day and 28-day concrete cube compressive strength tests, slump logs, and steel weld inspections precede every structural pour or erection sign-off.',
    metric: '100% Lab Tested',
  },
  {
    number: '03',
    code: 'COREN SUPERVISED',
    title: 'Geotechnical & Optical Precision',
    description:
      'Continuous optical level and total-station elevation control aligns borehole soil verification with laser-leveled drainage gradients and foundation tolerances.',
    metric: '±2 mm Grade',
  },
  {
    number: '04',
    code: 'CLIENT ACCOUNTABILITY',
    title: 'Auditable Institutional Delivery',
    description:
      'Trusted by military command directorates, port logistics operators, and institutional developers with documented milestone verification from setting-out to handover.',
    metric: '97.2% On-Budget',
  },
];

export const INSTITUTIONAL_CLIENTS = [
  '81 Division Nigerian Army Command',
  'Five Star Logistics Limited',
  'Regional Institutional Sports Authorities',
  'Defence & Federal Housing Directorates',
];

export const MULTIDISCIPLINARY_IMPACT: MultidisciplinaryImpactCase[] = [
  {
    number: '01.',
    outcomeDomain: 'Resilient Coastal Structures',
    title: 'Geotechnical Piling + Lightweight Ribbed Decks + Optical Survey',
    disciplinesCombined: ['Foundation Engineering', 'Structural Concrete', 'Optical Surveying'],
    proofMechanism:
      'In coastal Lagos soils with high groundwater tables, we combine deep bored-pile casings with hollow clay-pot suspended slabs and continuous optical level checks to limit dead loads transmitted into sub-strata.',
    measurableImpact: '-28%',
    impactLabel: 'Suspended slab dead-load reduction across multi-storey cores',
  },
  {
    number: '02.',
    outcomeDomain: 'Port Freight & Civic Recreation',
    title: 'Clear-Span Steel + Crane Rigging + Composite Floor Systems',
    disciplinesCombined: ['Structural Steel Design', 'Heavy Rigging HSE', 'Stormwater Drainage'],
    proofMechanism:
      'Shop-fabricated 24.3 m universal beam portals for Five Star Logistics and cantilevered steel roof trusses for regional stadia erect rapidly on pre-cast plinths without halting port operations or community use.',
    measurableImpact: '24.3 m',
    impactLabel: 'Unobstructed clear-span logistics bay with 10.0 m apex clearance',
  },
  {
    number: '03.',
    outcomeDomain: 'All-Weather Estates & Clean Water',
    title: 'Heavy Earthworks + Rigid Pavements + Pressurized Water Mains',
    disciplinesCombined: ['Civil Grading', 'Rigid Concrete Roads', 'Potable Water Utilities'],
    proofMechanism:
      'Lateritic sub-base compaction, monolithic concrete kerbs and side storm drains, and trenched HDPE potable water pipelines work as a single corridor system built to resist seasonal flood erosion.',
    measurableImpact: '50+ yr',
    impactLabel: 'Design pavement & drainage durability across housing estates',
  },
  {
    number: '04.',
    outcomeDomain: 'Healthy Workplaces & Governance',
    title: 'Building Cores + Acoustic Interiors + Zero-Incident HSE Audits',
    disciplinesCombined: ['Architectural Fit-Out', 'Concealed MEP', 'ISO 45001 Safety'],
    proofMechanism:
      'Acoustic timber cladding, low-energy recessed LED lighting, and concealed climate plant integrate directly with structural frames on schedule under mandatory PPE and permit-to-work governance.',
    measurableImpact: '0 LTI',
    impactLabel: 'Lost-time workplace injuries across multi-site field operations',
  },
];

export const TRANSFORMATION_REELS: TransformationReel[] = [
  {
    id: 'command-suite-transform',
    index: '01',
    title: '81 Division Executive Command Suite',
    location: 'Lagos, Nigeria',
    sector: 'Interiors & Turnkey',
    summary:
      'Coordinated transition from structural blockwork and concealed MEP rough-in to acoustic chevron timber cladding, dual-tier LED ceiling coffers, and marble flooring.',
    beforeLabel: 'Carpentry & Acoustic Framing',
    beforeImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.28.39_AM_f0ef3b22.jpeg',
    beforeCaption: 'Acoustic hardwood batten walling and recessed ceiling coffer assembly',
    afterLabel: 'Commissioned Executive Suite',
    afterImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.37_AM_84944bcf.jpeg',
    afterCaption: 'Commissioned command suite with finished timber paneling, indirect lighting, and stone floor',
  },
  {
    id: 'stadium-canopy-transform',
    index: '02',
    title: 'Regional Athletics Stadium & Grandstand',
    location: 'Nigeria',
    sector: 'Industrial & Structural Steel',
    summary:
      'From mobile-crane hoisting of curved cantilevered roof trusses onto concrete piers to an eight-lane synthetic running track and competition pitch.',
    beforeLabel: 'Crane Truss Rigging',
    beforeImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.53_AM_061c8cf1.jpeg',
    beforeCaption: 'Mobile crane hoisting fabricated structural steel truss with PPE rigging supervision',
    afterLabel: 'Completed Competition Complex',
    afterImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.11_AM_8f78bde0.jpeg',
    afterCaption: 'Completed competition turf pitch, eight-lane running track, and grandstand roof',
  },
  {
    id: 'civil-corridor-transform',
    index: '03',
    title: 'Civil Estate Corridor & Water Utility Infrastructure',
    location: 'Lagos & Ogun Corridor',
    sector: 'Civil & Roads Infrastructure',
    summary:
      'Engineered progression from bulldozer clearing and motor grader formation to cast concrete road kerbs, vegetated verges, and elevated water storage towers.',
    beforeLabel: 'Earthworks & Grading',
    beforeImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.28.19_AM_6a459460.jpeg',
    beforeCaption: 'Focal Point engineer in hard hat and hi-vis vest directing bulldozer and grader work',
    afterLabel: 'Kerbed Road Corridor & Tower',
    afterImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.40_AM_a87ec267.jpeg',
    afterCaption: 'Completed estate roadway corridor with cast kerbs and elevated water tower',
  },
];

export const HERO_CHAPTERS: HeroChapter[] = [
  {
    id: 'civil-structures',
    index: '01',
    discipline: 'Civil Engineering · Structural & EPC',
    headline: 'Precision engineering for enduring infrastructure.',
    summary:
      'We envision future possibilities and bring them to life through technical know-how and innovation—delivering design-build structural cores, deep foundations, and heavy civil works.',
    locationLabel: 'EPC Infrastructure & Design-Build Delivery',
    metricValue: '0 LTI',
    metricLabel: 'Zero lost-time workplace injuries under ISO 45001 site governance',
    targetRoute: 'projects',
    ctaLabel: 'Explore Delivered Projects',
    reelImages: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.11_AM_8f78bde0.jpeg',
        caption: 'Regional Athletics Stadium — 8-Lane Track, Competition Pitch & Grandstand Canopy',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.40_AM_a87ec267.jpeg',
        caption: 'Engineered Estate Roadway Corridor, Concrete Kerbs & Elevated Water Tower',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.28.19_AM_6a459460.jpeg',
        caption: 'Site Engineer Supervising Bulldozer and Motor Grader Earthworks',
      },
    ],
  },
  {
    id: 'industrial-steel',
    index: '02',
    discipline: 'Structural Steel & Industrial Construction',
    headline: 'Clear-span steel portals built for heavy freight.',
    summary:
      'Shop-fabricated universal beam portals, galvanized composite floor decks, and cantilevered roof trusses crane-erected under certified rigging and non-destructive weld inspections.',
    locationLabel: 'Industrial Logistics Terminals & Stadium Structures',
    metricValue: '24.3 m',
    metricLabel: 'Unobstructed steel portal width at 10.0 m apex fleet clearance',
    targetRoute: 'capabilities',
    ctaLabel: 'View Technical Capabilities',
    reelImages: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.12_AM__1__b8a46617.jpeg',
        caption: 'Five Star Logistics Car Park C — 24.30 m Clear-Span Portal Steel Structure',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.53_AM_061c8cf1.jpeg',
        caption: 'Mobile Crane Hoisting Fabricated Steel Truss Under Engineered Lift Control',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.11_AM__2__9fa25db4.jpeg',
        caption: 'Galvanized Composite Metal Decking & Welded Rebar Reinforcement Grid',
      },
    ],
  },
  {
    id: 'residential-interiors',
    index: '03',
    discipline: 'Turnkey Contracting & Executive Interiors',
    headline: 'Single-source turnkey delivery for complex estates.',
    summary:
      'Constructability analysis, value engineering, reinforced concrete housing blocks, acoustic hardwood cladding, and verified MEP commissioning from a single accountable contractor.',
    locationLabel: 'Command Headquarters & Multi-Block Institutional Estates',
    metricValue: '97.2%',
    metricLabel: 'On-budget delivery rate across 140+ capital engineering commissions',
    targetRoute: 'firm',
    ctaLabel: 'Explore Firm & Compliance',
    reelImages: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.37_AM_84944bcf.jpeg',
        caption: '81 Division Executive Command Suite — Acoustic Timber Walling & Cove Lighting',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.59_AM_920b4fd5.jpeg',
        caption: 'Three-Storey Institutional Residential Estate Architectural Elevation',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.24.24_AM_0dfa0d2c.jpeg',
        caption: 'Completed Contemporary Duplex Villa & Custom Architectural Gate',
      },
    ],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'building-structural',
    number: '01.',
    title: 'Building Construction & Structural Engineering',
    summary:
      'Complete structural construction from bored pile foundations and hollow-ribbed clay-pot suspended decks to finished institutional and commercial building frames.',
    deliverables: [
      'Deep bored piling, spiral reinforcement cages & steel casing installation',
      'Reinforced concrete column-beam frames & retaining wall structures',
      'Hollow-ribbed clay-pot & composite suspended floor slabs',
      'Concrete cube strength testing & rebar inspection certifications',
    ],
    benchmarkValue: '100%',
    benchmarkContext: 'COREN-supervised optical survey and structural QA verification',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.49_AM_7595a876.jpeg',
    imageCaption: 'Hollow-ribbed clay-pot suspended floor deck and reinforced beam cage ready for casting',
  },
  {
    id: 'industrial-steel',
    number: '02.',
    title: 'Structural Steel & Industrial Facilities',
    summary:
      'Design, workshop fabrication, crane erection, and commissioning of wide-span portal frames, composite metal decking slabs, warehouses, and stadium canopies.',
    deliverables: [
      'Wide-span steel portal canopies & heavy fleet logistics sheds',
      'Cantilevered stadium grandstand roof trusses & floodlight masts',
      'Galvanized composite steel-concrete floor decking systems',
      'Engineered lift plans, bolt torque logs & protective coatings',
    ],
    benchmarkValue: '24.3 m',
    benchmarkContext: 'Clear-span steel canopy architecture delivered for Five Star Logistics',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.12_AM__1__b8a46617.jpeg',
    imageCaption: 'Five Star Logistics Car Park C 24.30 m wide clear-span steel portal structure',
  },
  {
    id: 'civil-roads-utilities',
    number: '03.',
    title: 'Civil Earthworks, Roads & Water Infrastructure',
    summary:
      'Site clearing, heavy bulldozer earthworks, sub-base compaction, rigid concrete pavements, stormwater drainage channels, and elevated water storage utilities.',
    deliverables: [
      'Heavy grading, embankment compaction & CBR roadbed testing',
      'Rigid reinforced concrete roads, cast kerbs & stone courtyard paving',
      'Monolithic stormwater drains & perimeter flood control channels',
      'Pressure-tested HDPE water mains & elevated steel water towers',
    ],
    benchmarkValue: '50+ yr',
    benchmarkContext: 'Target service life across rigid concrete pavements and estate utilities',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.40_AM_a87ec267.jpeg',
    imageCaption: 'Graded arterial estate corridor with cast concrete kerbs and elevated water tower',
  },
  {
    id: 'interiors-pmo',
    number: '04.',
    title: 'Executive Fit-Out, HSE & Project Governance',
    summary:
      'Turnkey interior construction, custom acoustic hardwood cladding, indirect recessed lighting, ISO 45001 safety governance, and milestone reporting.',
    deliverables: [
      'Executive command offices, acoustic timber paneling & stone flooring',
      'Dual-tier recessed LED ceiling coffers & concealed MEP integration',
      'ISO 45001 HSE audits, mandatory PPE compliance & permit-to-work control',
      'Cost control, schedule tracking & formal client handover inspections',
    ],
    benchmarkValue: '0 LTI',
    benchmarkContext: 'Zero lost-time injuries across active multi-site builds',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.37_AM_84944bcf.jpeg',
    imageCaption: '81 Division Executive Command Suite finished with chevron hardwood cladding',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'regional-athletics-stadium',
    title: 'Regional Athletics Stadium & Cantilevered Grandstand',
    sector: 'Industrial & Steel',
    location: 'Nigeria',
    year: '2025',
    client: 'Institutional Sports Authority',
    status: 'Completed',
    featured: true,
    summary:
      'Full competition sports facility delivery comprising a synthetic football pitch, eight-lane running track, high-mast lighting, and long-span steel grandstand canopy.',
    challenge:
      'Hoisting curved cantilevered steel roof trusses over tiered spectator seating while achieving millimeter-accurate sub-base drainage grades across the track.',
    solution:
      'Pre-fabricated roof trusses were lifted into position via mobile cranes under certified rigging plans, paired with laser-leveled track sub-base layers and synthetic surfacing.',
    metrics: [
      { value: '8 Lanes', label: 'Synthetic Athletics Track' },
      { value: '100%', label: 'Covered Main Grandstand' },
      { value: 'Zero', label: 'Surface Ponding Across Pitch' },
    ],
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.11_AM_8f78bde0.jpeg',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.11_AM_8f78bde0.jpeg',
        caption: 'Completed competition pitch, eight-lane track, and grandstand canopy',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.11_AM__1__fd57435b.jpeg',
        caption: 'Cantilevered structural steel grandstand roof and stadium floodlight mast',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.53_AM_061c8cf1.jpeg',
        caption: 'Mobile crane hoisting fabricated steel roof truss under PPE rigging control',
      },
    ],
  },
  {
    id: 'five-star-logistics-canopy',
    title: 'Five Star Logistics — Car Park C Steel Portal Canopy',
    sector: 'Industrial & Steel',
    location: 'Lagos, Nigeria',
    year: '2025',
    client: 'Five Star Logistics Limited',
    status: 'Commissioned',
    featured: true,
    summary:
      'A 24.3 m × 18.9 m structural steel portal shed engineered with 10.0 m apex clearance, universal beam columns, wind bracing, and uPVC roof drainage.',
    challenge:
      'Delivering an unobstructed clear span for containerized fleet vehicles and 20-truck staging inside an active port-adjacent terminal without disrupting traffic flow.',
    solution:
      'Installed 203×133×25 kg/m universal beam columns anchored to hazard-striped concrete pedestals with 3.0 m gate projections, torque-checked bolts, and 0.50 mm aluminium cladding.',
    metrics: [
      { value: '24.3 × 18.9 m', label: 'Clear Portal Footprint' },
      { value: '10.0 m', label: 'Apex Structural Clearance' },
      { value: '20 Vehicles', label: 'Covered Fleet Capacity' },
    ],
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.12_AM__1__b8a46617.jpeg',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.12_AM__1__b8a46617.jpeg',
        caption: '3D clear-span portal model showing 10.00 m height and 24.30 m bay width',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.12_AM_c8bc3f92.jpeg',
        caption: 'Front and side elevations, column baseplates, guttering, and roof key plan',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.11_AM__2__9fa25db4.jpeg',
        caption: 'Galvanized composite metal decking and welded mesh floor reinforcement',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.53_AM_061c8cf1.jpeg',
        caption: 'Crane erection of pre-engineered roof trusses during terminal build',
      },
    ],
  },
  {
    id: 'institutional-estate-complex',
    title: 'Multi-Block Institutional Residential & Campus Estate',
    sector: 'Building & Structural',
    location: 'Nigeria',
    year: '2025',
    client: 'Defence & Institutional Housing Authority',
    status: 'Completed',
    featured: true,
    summary:
      'Design and construction of three-storey reinforced concrete residential wings arranged around landscaped courtyards, interlocking stone paving, perimeter security, and solar streetlighting.',
    challenge:
      'Executing multiple three-storey accommodation blocks concurrently alongside external roads, potable water storage, and perimeter security under tight institutional schedules.',
    solution:
      'Phased reinforced concrete casting paired with optical survey control, perimeter watchtower and walling works, and interlocking driveway finishes.',
    metrics: [
      { value: '3 Storeys', label: 'Reinforced Concrete Blocks' },
      { value: '100%', label: 'Interlocking Courtyard Paving' },
      { value: 'Integrated', label: 'Water & Solar Infrastructure' },
    ],
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.59_AM_920b4fd5.jpeg',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.59_AM_920b4fd5.jpeg',
        caption: 'Architectural master elevation of three-storey residential accommodation blocks',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.32_AM_ae44827b.jpeg',
        caption: 'Completed three-storey residential facade, stone driveway, and landscaping',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.29_AM_ba1da16c.jpeg',
        caption: 'Completed internal courtyard garden, tiled walkways, and gallery balustrades',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.37_AM_9e7716cb.jpeg',
        caption: 'Perimeter security wall, watchtower, solar lamp post, and paved court',
      },
    ],
  },
  {
    id: '81-division-executive-suite',
    title: '81 Division Executive Command Suite & Interior Fit-Out',
    sector: 'Interiors & Turnkey',
    location: 'Lagos, Nigeria',
    year: '2024',
    client: '81 Division Command Headquarters',
    status: 'Completed',
    featured: true,
    summary:
      'Turnkey command office build featuring chevron and fluted hardwood wall paneling, dual-tier recessed LED ceiling coffers, polished marble flooring, and custom furniture.',
    challenge:
      'Converting a bare masonry shell into an executive command suite housing concealed cooling ducting, acoustic timber walls, and balanced warm-white architectural illumination.',
    solution:
      'Installed precision-milled hardwood battens over acoustic substrates behind flush wall finishes, paired with circular multi-tier gypsum coffers and concealed linear LED drivers.',
    metrics: [
      { value: '360°', label: 'Acoustic Timber Cladding' },
      { value: 'Dual-Tier', label: 'Recessed LED Ceiling Coffer' },
      { value: 'Turnkey', label: 'Joinery, MEP & Stone Finish' },
    ],
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.37_AM_84944bcf.jpeg',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.37_AM_84944bcf.jpeg',
        caption: 'Completed executive command suite with chevron wood walling and stone floor',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.28.39_AM_f0ef3b22.jpeg',
        caption: 'Carpentry installation phase: fluted timber wall slats and circular coffer frame',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.21.26_AM_e36f0a67.jpeg',
        caption: 'Recessed perimeter LED coves and contemporary pendant light commissioning',
      },
    ],
  },
  {
    id: 'lagos-piling-structural-core',
    title: 'Deep Foundation Piling & Ribbed Slab Structural Core',
    sector: 'Building & Structural',
    location: 'Lagos, Nigeria',
    year: '2025',
    client: 'Commercial & Institutional Developers',
    status: 'In Delivery',
    summary:
      'Geotechnical deep piling, spiral reinforcement cage fabrication, optical level surveying, and hollow-ribbed clay-pot suspended floor deck engineering.',
    challenge:
      'High water tables and compressible coastal soils across Lagos demand deep load-bearing pile foundations paired with lighter suspended decks to restrict settlement.',
    solution:
      'Fabricated spiral-tied circular pile cages on-site with full PPE steel-fixing teams, aligned elevations by optical level, and assembled clay-pot ribbed slab decks prior to pours.',
    metrics: [
      { value: '-28%', label: 'Slab Dead-Load Reduction' },
      { value: 'Clay-Pot', label: 'Ribbed Suspended Deck' },
      { value: '±2 mm', label: 'Optical Level Tolerance' },
    ],
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.49_AM_7595a876.jpeg',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.49_AM_7595a876.jpeg',
        caption: 'Hollow-ribbed clay-pot suspended deck and heavy beam reinforcement cage',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.31.48_AM_cf5ac0a7.jpeg',
        caption: 'Full-PPE steel-fixing crew assembling spiral-tied bored pile cages',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.08_AM_5bdf0edb.jpeg',
        caption: 'Focal Point surveyors verifying foundation elevations using optical level',
      },
    ],
  },
  {
    id: 'arterial-concrete-roads-water',
    title: 'Estate Roadway Corridors, Earthworks & Water Utilities',
    sector: 'Civil & Roads',
    location: 'Lagos & Ogun Corridor',
    year: '2025',
    client: 'Institutional Infrastructure Program',
    status: 'Completed',
    summary:
      'Heavy bulldozer earthworks, sub-base grading, cast concrete kerb alignment, surface stormwater routing, and elevated steel potable water storage infrastructure.',
    challenge:
      'Stabilizing undulating lateritic corridors subject to heavy seasonal rainfall while coordinating clean potable water distribution alongside estate roads.',
    solution:
      'Combined supervised cut-and-fill bulldozer grading with pre-cast concrete road kerbs, vegetated roadside shoulders, and elevated bulk water storage towers.',
    metrics: [
      { value: 'Engineered', label: 'Sub-Base Road Formation' },
      { value: 'Cast Kerbs', label: 'Controlled Edge Drainage' },
      { value: 'Bulk Water', label: 'Elevated Steel Storage Tower' },
    ],
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.40_AM_a87ec267.jpeg',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.40_AM_a87ec267.jpeg',
        caption: 'Graded roadbed corridor flanked by concrete kerbs and elevated water tower',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.28.19_AM_6a459460.jpeg',
        caption: 'Focal Point engineer supervising bulldozer and motor grader road formation',
      },
    ],
  },
  {
    id: 'contemporary-executive-villas',
    title: 'Contemporary Executive Duplex Villas & Turnkey Suites',
    sector: 'Interiors & Turnkey',
    location: 'Lagos & Abuja',
    year: '2025',
    client: 'Private Residential & Hospitality Developers',
    status: 'Completed',
    summary:
      'Turnkey design-and-build delivery of detached two-storey executive residences featuring stone-coated roofing, custom metalwork gates, exterior lighting, and furnished suites.',
    challenge:
      'Coordinating weather-resistant textured exterior coatings, perimeter security metalwork, and hospitality-grade suite interiors under single-contractor accountability.',
    solution:
      'Delivered weather-shield renders, custom fabricated gates and balcony railings, elevated estate water utilities, and ready-to-occupy suite furnishings.',
    metrics: [
      { value: 'Turnkey', label: 'Structure to Furnishing' },
      { value: 'Custom', label: 'Bronze Security Metalwork' },
      { value: 'Delivered', label: 'Move-In Ready Standard' },
    ],
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.24.24_AM_0dfa0d2c.jpeg',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.24.24_AM_0dfa0d2c.jpeg',
        caption: 'Completed two-storey executive villa with custom bronze architectural gate',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.24.31_AM_8670f681.jpeg',
        caption: 'Adjacent executive residence elevation, laser-cut balcony rail, and water tower',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.14_AM_8c8c287a.jpeg',
        caption: 'Finished turnkey furnished hospitality suite with recessed linear ceiling lights',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.21.26_AM_e36f0a67.jpeg',
        caption: 'Contemporary linear ceiling lighting and custom pendant luminaire finish',
      },
    ],
  },
];

export const FIELD_DELIVERY_ARCHIVE = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.48_AM_bec061d7.jpeg',
    title: 'Site HSE Compliance',
    caption: 'Mandatory hard hats, hi-vis vests, safety boots, and posted site rules at every gate',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.08_AM_5bdf0edb.jpeg',
    title: 'Optical Elevation Control',
    caption: 'Survey team verifying foundation levels with optical instruments prior to casting',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.00_AM_fa30cd71.jpeg',
    title: 'Command Briefings',
    caption: 'Principal engineers conducting technical site walkthroughs with command officers',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.20_AM_a942a9a4.jpeg',
    title: 'Joint Field Leadership',
    caption: 'Coordinated quality inspections by Focal Point directors and client representatives',
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'deep-piling-coastal-lagos',
    title: 'Deep Foundation Piling & Ribbed Slab Control in Coastal Lagos Soils',
    category: 'Structural Engineering',
    date: 'November 2026',
    readTime: '6 min read',
    author: 'Focal Point Structural Practice',
    authorRole: 'Civil & Structural Directorate',
    coverImage: '/src/assets/images/insight_deep_piling_structural_1796851429235.jpg',
    imageCaption: 'Coastal bored-pile rotary drilling rig and hollow clay-pot ribbed deck reinforcement',
    detailImage: '',
    detailCaption: '',
    specs: [
      { value: '-28%', label: 'Suspended Slab Dead Load' },
      { value: 'C30/37', label: 'Target Structural Concrete Grade' },
      { value: '±2 mm', label: 'Optical Level Alignment' },
    ],
    excerpt:
      'Pairing bored pile foundations with lightweight hollow-ribbed clay-pot suspended slabs lowers differential settlement risk across high water-table Lagos soils.',
    keyTakeaway:
      'Combining spiral-reinforced bored piles with hollow clay-pot floor decking reduces suspended slab dead weight by up to 28% without sacrificing span stiffness.',
    body: [
      'Across Lagos Island, Victoria Island, and estuarine mainland basins, soft compressible clay and shallow groundwater make strip footings unsuitable for multi-storey residential or institutional blocks.',
      'Before any concrete pour begins on a Focal Point foundation spread, crews fabricate high-yield spiral-tied reinforcement cages checked for bar lap length, cover spacers (50 mm minimum nominal cover), and concentricity prior to lowering into steel-cased boreholes.',
      'Above ground-beam and pile-cap tie level, specifying hollow-ribbed clay-pot suspended floor systems dramatically lowers permanent self-weight compared to solid slabs of equivalent depth, while improving inter-floor acoustic damping and thermal resistance.',
      'Structural sign-offs integrate 7-day and 28-day concrete cube compressive test records alongside optical level verification along column grids so vertical alignment stays within Eurocode tolerances from substructure to roof beam.',
    ],
  },
  {
    id: 'clear-span-steel-logistics',
    title: 'Engineering Clear-Span Portal Steel Canopies for Active Port Terminals',
    category: 'Industrial Steel',
    date: 'October 2026',
    readTime: '5 min read',
    author: 'Focal Point Industrial Practice',
    authorRole: 'Steel Structures Group',
    coverImage: '/src/assets/images/insight_clearspan_steel_portal_1796851429581.jpg',
    imageCaption: 'Clear-span industrial universal beam portal canopy with galvanized purlins and wind bracing',
    detailImage: '',
    detailCaption: '',
    specs: [
      { value: '24.30 m', label: 'Unobstructed Clear Portal Width' },
      { value: '10.00 m', label: 'Apex Vehicle Clearance' },
      { value: '20 Trucks', label: 'Covered Terminal Capacity' },
    ],
    excerpt:
      'Balancing 10.0-meter vertical clearance, lateral wind bracing, and rapid crane erection inside live freight hubs such as Five Star Logistics.',
    keyTakeaway:
      'Workshop-fabricated universal beam portals allow commercial truck lanes to keep moving while steel erection proceeds rapidly overhead.',
    body: [
      'Active port terminals cannot suspend container staging for months of wet concrete shoring. Off-site fabrication of structural steel columns and rafters limits terminal disruption strictly to isolated pocket pad footings.',
      'For Five Star Logistics Car Park C, Focal Point specified 203×133×25 kg/m universal beam steel columns anchored on hazard-striped concrete plinths with 3.00 m cantilevers extending beyond boundary gates to cover loading inspections.',
      'Lateral stability under coastal gust loads is maintained through calibrated diagonal rod bracing bays (WB1, WB2), self-drilling fasteners on 0.50 mm longspan aluminium sheeting, and 125 mm diameter uPVC downpipes discharging directly into terminal storm drains.',
    ],
  },
  {
    id: 'stadium-cantilever-truss-rigging',
    title: 'Mobile Crane Rigging & Sub-Base Laser Grading for Athletics Stadia',
    category: 'Industrial Steel',
    date: 'October 2026',
    readTime: '6 min read',
    author: 'Focal Point Rigging & Civil Team',
    authorRole: 'Sports & Heavy Steel Directorate',
    coverImage: '/src/assets/images/insight_stadium_truss_rigging_1796851429710.jpg',
    imageCaption: 'Cantilevered steel grandstand roof truss erected beside an eight-lane competition running track',
    detailImage: '',
    detailCaption: '',
    specs: [
      { value: '8 Lanes', label: 'Competition Running Track' },
      { value: 'Zero', label: 'Surface Ponding Tolerance' },
      { value: '100%', label: 'Certified Rigging Lift Plans' },
    ],
    excerpt:
      'Synchronizing long-span cantilevered roof truss crane lifts over tiered seating with millimeter-graded permeable track and synthetic pitch sub-bases.',
    keyTakeaway:
      'Separating cantilevered roof truss erection schedules from permeable sub-base track laser grading eliminates heavy crane point loads over finished drainage strata.',
    body: [
      'Competition athletics stadia place opposing structural demands on one footprint: towering cantilevered steel roof structures above the grandstand alongside ultra-flat permeable pavement layers across the infield and running lanes.',
      'Our construction sequence completes all concrete column piers and mobile crane truss hoists under verified outrigger mat bearing pressures and exclusion barricades before fine track crushed-stone sub-base layers are laser graded.',
      'Once perimeter catchwater channels and floodlight masts pass continuity checks, synthetic running track surfacing and FIFA-grade turf carpet are laid with unbroken transverse drainage falls preventing waterlogging during peak tropical downpours.',
    ],
  },
  {
    id: 'rigid-concrete-pavements-drainage',
    title: 'Why Engineered Sub-Bases & Monolithic Drainage Protect Estate Roads',
    category: 'Civil Infrastructure',
    date: 'September 2026',
    readTime: '5 min read',
    author: 'Focal Point Civil Team',
    authorRole: 'Roads & Drainage Advisory',
    coverImage: '/src/assets/images/insight_rigid_concrete_roadway_1796851430298.jpg',
    imageCaption: 'Rigid reinforced concrete roadway corridor with monolithic kerbs, storm drains, and water tower',
    detailImage: '',
    detailCaption: '',
    specs: [
      { value: '50+ yr', label: 'Design Corridor Lifespan' },
      { value: '100%', label: 'Pre-Cast & Monolithic Kerbs' },
      { value: 'HDPE', label: 'Dedicated Utility Conduit Separation' },
    ],
    excerpt:
      'How supervised lateritic sub-base grading, cast concrete kerbs, and isolated HDPE potable water mains prevent edge failure and cut 20-year estate upkeep.',
    keyTakeaway:
      'Sealed contraction joints and continuous concrete kerbs intercept storm runoff before water can saturate underlying sub-base layers.',
    body: [
      'Estate access roads rarely fail in the middle of a carriageway first—they fail along unsealed verges where monsoon sheet flow erodes shoulders and softens compacted laterite beneath delivery vehicle axles.',
      'Focal Point controls earthworks from initial bulldozer clearing and motor-grader cambering through compacted sub-base CBR checks before casting continuous concrete kerbs and monolithic side drains.',
      'Pressurized HDPE potable water trunk mains and electrical duct banks are trenched along designated service shoulders clear of road slabs, ensuring utility maintenance never cuts across finished concrete pavements.',
    ],
  },
  {
    id: 'turnkey-executive-fitout-governance',
    title: 'Coordinating MEP, Acoustics, and Hardwood Joinery in Command Suites',
    category: 'Interiors & PMO',
    date: 'August 2026',
    readTime: '5 min read',
    author: 'Focal Point Interiors & PMO',
    authorRole: 'Turnkey Delivery Group',
    coverImage: '/src/assets/images/insight_executive_command_fitout_1796851430320.jpg',
    imageCaption: 'Turnkey executive command interior featuring chevron hardwood acoustics and recessed LED ceiling coffer',
    detailImage: '',
    detailCaption: '',
    specs: [
      { value: '360°', label: 'Acoustic Timber Wall System' },
      { value: 'Dual-Tier', label: 'Concealed LED Coffer Drivers' },
      { value: 'Turnkey', label: 'Joinery, MEP & Stone Handover' },
    ],
    excerpt:
      'Lessons from delivering the 81 Division Executive Command Suite: aligning concealed cove lighting, climate services, and chevron timber paneling.',
    keyTakeaway:
      'Coordinated ceiling-void and batten-cavity drawings eliminate field clashes between recessed LED troughs, cooling ducts, and custom millwork.',
    body: [
      'Executive command offices require acoustic privacy, glare-free ambient lighting, and reliable mechanical cooling concealed behind calm architectural surfaces. When MEP trades and joinery carpenters work from uncoordinated schedules, timber battens routinely get cut open to access missed wiring.',
      'For the 81 Division Executive Command Suite, electrical conduits, low-glare LED drivers, and refrigerant lines were pressure-tested and mapped behind acoustic timber backing frames prior to mounting precision-milled chevron wall slats and dual-tier circular gypsum coffers.',
    ],
  },
  {
    id: 'zero-lti-safety-culture-field',
    title: 'Enforcing a Zero-LTI Safety Culture Across Active Heavy Civil Sites',
    category: 'Safety & Governance',
    date: 'July 2026',
    readTime: '5 min read',
    author: 'Focal Point HSE Directorate',
    authorRole: 'Health, Safety & Environment',
    coverImage: '/src/assets/images/insight_safety_governance_site_1796851431063.jpg',
    imageCaption: 'Site engineering and HSE leadership conducting daily safety permit and optical level checks in full PPE',
    detailImage: '',
    detailCaption: '',
    specs: [
      { value: '0 LTI', label: 'Lost-Time Incident Track Record' },
      { value: 'ISO 45001', label: 'Field Audit Framework' },
      { value: '100%', label: 'Stop-Work Authority for Crew' },
    ],
    excerpt:
      'Why daily permit-to-work audits, full PPE provisioning at site gates, and non-retaliatory stop-work authority sustain zero lost-time injuries.',
    keyTakeaway:
      'Safety posters only change site outcomes when site engineers and interns hold real authority to pause unsafe lifts or unshored trenches immediately.',
    body: [
      'Construction safety failures rarely stem from lack of engineering knowledge; they happen when production pressure overrides basic rigging checks, scaffold ties, or excavation edge discipline.',
      'Across Focal Point projects in Lagos, Ogun, and Abuja, gate access requires hard hats, hi-vis vests, and protective boots for directors, client command guests, subcontractors, and SIWES interns alike.',
      'Every crew holds clear Stop-Work Authority to pause a mobile crane lift, electrical hookup, or borehole shift whenever ground stability, wind speed, or PPE readiness falls short—ensuring our 0 LTI safety record remains a daily habit rather than a compliance slogan.',
    ],
  },
];

export const FIRM_METRICS = [
  { value: '140+', label: 'Delivered Capital Works' },
  { value: 'RC 1033772', label: 'Registered Corporate Practice' },
  { value: '97.2%', label: 'On-Budget Delivery Rate' },
  { value: '0 LTI', label: 'Lost-Time Safety Incidents' },
];

export const ETHICS_COMMITMENTS: EthicsCommitment[] = [
  {
    number: '01.',
    code: 'ANTI-BRIBERY & CORRUPTION',
    title: 'Zero Tolerance for Improper Payments',
    summary:
      'Focal Point Projects Limited strictly prohibits bribery, kickbacks, facilitation payments, or undisclosed commissions across all public, institutional, and private-sector tenders.',
    standards: [
      'No director, employee, or subcontractor may offer or accept gifts, hospitality, or payments intended to influence procurement awards or inspection approvals.',
      'All project commercial disbursements are recorded in auditable accounts subject to executive sign-off and statutory external audit.',
    ],
  },
  {
    number: '02.',
    code: 'TECHNICAL & TESTING HONESTY',
    title: 'Uncompromising Engineering Verification',
    summary:
      'Every structural drawing, soil borehole log, 28-day concrete cube result, and steel weld inspection issued under our corporate name reflects genuine field and laboratory measurements.',
    standards: [
      'Falsifying slump tests, material certificates, steel grades, or as-built tolerances constitutes grounds for immediate termination and regulatory referral.',
      'COREN-registered site engineers hold authority to halt any concrete pour or crane lift that falls below specification or HSE readiness.',
    ],
  },
  {
    number: '03.',
    code: 'TRANSPARENT PROCUREMENT',
    title: 'Fair Tendering & Conflict Disclosure',
    summary:
      'Subcontractors, steel fabricators, and material suppliers are evaluated on documented technical capacity, safety compliance, quality certification, and verified pricing.',
    standards: [
      'Employees involved in vendor selection must declare any family, financial, or advisory relationship prior to bid review.',
      'Supply chain partners must uphold statutory labour laws, fair wages, and safe working conditions on every site.',
    ],
  },
  {
    number: '04.',
    code: 'HUMAN RIGHTS & SAFETY',
    title: 'Worker Dignity & Incident-Free Workplaces',
    summary:
      'Every worker entering a Focal Point site is entitled to mandatory PPE, safe scaffolding and rigging gear, clean drinking water, and daily hazard briefings without exception.',
    standards: [
      'Child labour, forced labour, unsafe equipment shortcuts, or retaliatory discipline against safety reporting are strictly barred.',
      'Near-miss events are investigated openly to improve procedures rather than assign blame.',
    ],
  },
];

export const PRIVACY_SECTIONS: PrivacyPolicySection[] = [
  {
    number: '01.',
    title: 'Data Controller & Regulatory Alignment',
    paragraphs: [
      'Focal Point Projects Limited (RC 1033772), headquartered at 11a Lateef Jakande Way, Agidingbi, Ikeja, Lagos, Nigeria, is the data controller responsible for information submitted through our digital platforms and corporate communications.',
      'We process personal data in compliance with the Nigeria Data Protection Act (NDPA) and recognized international data-handling principles emphasizing lawfulness, transparency, purpose limitation, and data minimization.',
    ],
  },
  {
    number: '02.',
    title: 'Information We Collect',
    paragraphs: [
      'When you initiate a tender inquiry, request engineering consultation, or contact our Agidingbi headquarters desk, we collect only the details you voluntarily provide—such as your full name, organization name, work email address, telephone number, and project brief specifications.',
      'Our website does not deploy invasive advertising trackers or behavioural profiling beacons. Display appearance preferences (Light or Dark mode) are stored strictly in your browser local storage so your viewing preference persists between visits.',
    ],
  },
  {
    number: '03.',
    title: 'Interactive Mapping Services (Google Maps)',
    paragraphs: [
      'Our Firm & Regional Reach page embeds interactive location maps powered by Google Maps Platform to display our Lagos headquarters and regional operating corridors.',
      'Loading interactive map tiles and address pins transmits technical request data (such as IP address and viewport requests) to Google in accordance with Google’s Privacy Policy. Users may inspect static corporate address details in the site footer without opening map widgets.',
    ],
  },
  {
    number: '04.',
    title: 'Purpose & Lawful Basis of Processing',
    paragraphs: [
      'Contact and tender information is used exclusively to evaluate project feasibility, prepare technical proposals, verify statutory compliance, and communicate with client representatives or prospective partners.',
      'We never sell, rent, or trade client, supplier, or visitor personal details to third-party brokers or external marketing lists.',
    ],
  },
  {
    number: '05.',
    title: 'Data Retention & Information Security',
    paragraphs: [
      'Project inquiry records and tender correspondence are retained only for the duration necessary to respond to business inquiries, execute contractual obligations, or comply with Nigerian corporate, tax, and engineering archival requirements.',
      'Electronic communications and internal tender files are restricted to authorized Focal Point directors, engineering leads, and compliance personnel under role-based access controls.',
    ],
  },
  {
    number: '06.',
    title: 'Your Data Protection Rights',
    paragraphs: [
      'Under the Nigeria Data Protection Act, you have the right to request access to personal data we hold about you, request correction of inaccurate records, request erasure where data is no longer required, or withdraw consent for ongoing correspondence.',
      'To exercise any privacy or ethics governance right, contact our Data Protection & Compliance Desk at kamalbello1@gmail.com or write to 11a Lateef Jakande Way, Agidingbi, Ikeja, Lagos.',
    ],
  },
];

export const CAREER_SAFETY_CULTURE: CareerSafetyStandard[] = [
  {
    number: '01.',
    title: 'Zero-Incident Mandate & Stop-Work Authority',
    description:
      'Every site engineer, safety officer, crane rigger, and undergraduate intern holds explicit authority to halt an unshored trench, windy lift, or unverified pour without fear of reprisal.',
    benchmark: '0 LTI Track Record',
  },
  {
    number: '02.',
    title: 'Mandatory Full PPE Provisioning',
    description:
      'All employees and industrial trainees are issued certified hard hats, reflective hi-vis vests, steel-toe safety boots, harnesses for elevated work, and gloves prior to field mobilization.',
    benchmark: '100% Site Compliance',
  },
  {
    number: '03.',
    title: 'Daily 07:30 Toolbox Briefings & Lift Permits',
    description:
      'Work shifts start with task-specific hazard walkdowns, borehole/trench gas and ground checks, crane outrigger bearing sign-offs, and verified electrical lockout rules.',
    benchmark: 'ISO 45001 Aligned',
  },
  {
    number: '04.',
    title: 'Mentored COREN Technical Accountability',
    description:
      'Young engineers sign real survey books, concrete cube testing logs, and rebar cage checklists alongside registered COREN mentors rather than performing passive office errands.',
    benchmark: 'COREN Pupilage Path',
  },
];

export const CAREER_VACANCIES: CareerVacancy[] = [
  {
    id: 'senior-structural-engineer',
    code: 'ENG-STR-01',
    title: 'Senior Structural & Foundation Engineer',
    discipline: 'Structural & Civil',
    location: 'Agidingbi, Ikeja HQ & Victoria Island',
    type: 'Full-Time',
    experience: '7+ Years',
    qualification: 'B.Eng Civil · COREN Registered · MNSE',
    summary:
      'Lead structural analysis, deep bored-pile foundation design checks, hollow-ribbed slab schedules, and field bar-bending inspections across multi-storey builds.',
    responsibilities: [
      'Review structural drawings, pile cap schedules, and wind-load stability models under BS / Eurocode standards.',
      'Verify circular spiral pile reinforcement cages, concrete slump tests, and 7/28-day cube crushing logs on site.',
      'Chair weekly technical coordination with resident engineers and institutional client representatives.',
    ],
    requirements: [
      'Active COREN registration and Corporate Membership of the Nigerian Society of Engineers (MNSE).',
      'Demonstrated site experience in Lagos coastal piling, retaining structures, and multi-storey RC cores.',
    ],
  },
  {
    id: 'steel-structures-rigging-engineer',
    code: 'ENG-STL-02',
    title: 'Structural Steel & Erection Engineer',
    discipline: 'Industrial Steel',
    location: 'Lagos & Ogun Industrial Corridor',
    type: 'Full-Time',
    experience: '5+ Years',
    qualification: 'B.Eng Civil / Mechanical · COREN or NSE',
    summary:
      'Oversee workshop fabrication QA, bolted connection detailing, composite floor decking, and mobile-crane erection of clear-span logistics sheds and stadium trusses.',
    responsibilities: [
      'Prepare shop-drawing approvals, universal beam erection sequences, and engineered crane lift plans.',
      'Inspect weld NDT certifications, torque wrench calibrations, and protective corrosion coating thickness.',
      'Coordinate zero-disruption portal erection inside active logistics terminals and commercial yards.',
    ],
    requirements: [
      'Track record delivering clear-span industrial sheds (>20 m span) or stadium roof truss installations.',
      'Strong command of Tekla / AutoCAD structural fabrication workflows and heavy rigging HSE rules.',
    ],
  },
  {
    id: 'civil-roads-site-engineer',
    code: 'ENG-CIV-03',
    title: 'Civil Infrastructure & Earthworks Site Engineer',
    discipline: 'Structural & Civil',
    location: 'Lagos, Ogun & Abuja',
    type: 'Full-Time',
    experience: '4+ Years',
    qualification: 'B.Eng / HND Civil Engineering',
    summary:
      'Direct heavy bulldozer/grader roadbed formation, optical survey level setting-out, monolithic storm drains, rigid concrete roads, and HDPE water utility trenching.',
    responsibilities: [
      'Manage daily earthworks plant productivity, compaction density/CBR testing, and drainage invert falls.',
      'Control rigid concrete bay pouring joints, expansion fillers, and pre-cast kerb alignment.',
      'Supervise pressure testing on trenched HDPE potable water networks prior to backfilling.',
    ],
    requirements: [
      'Hands-on total station and optical level proficiency with field setting-out responsibility.',
      'Experience managing concurrent earthworks, drainage, and estate utility trades safely.',
    ],
  },
  {
    id: 'hse-qa-lead-officer',
    code: 'HSE-QA-04',
    title: 'HSE & Quality Assurance Lead Officer',
    discipline: 'HSE & Quality',
    location: 'Lagos HQ (Multi-Site Coverage)',
    type: 'Full-Time',
    experience: '5+ Years',
    qualification: 'NEBOSH IGC / ISO 45001 Lead Auditor',
    summary:
      'Steward Focal Point’s zero-LTI site safety record, gate PPE enforcement, lifting permit audits, excavation shoring checks, and laboratory material QA logs.',
    responsibilities: [
      'Conduct unannounced field HSE inspections covering scaffold tags, crane exclusion zones, and trench safety.',
      'Run daily toolbox talks, incident root-cause learning reviews, and emergency evacuation drills.',
      'Verify supplier mill certificates, aggregate gradings, and cube test chain-of-custody records.',
    ],
    requirements: [
      'NEBOSH International General Certificate and ISO 45001 auditing credentials in heavy civil construction.',
      'Firm field presence able to enforce immediate Stop-Work directives objectively.',
    ],
  },
  {
    id: 'qs-mep-fitout-coordinator',
    code: 'QS-MEP-05',
    title: 'Quantity Surveyor & Turnkey Fit-Out Coordinator',
    discipline: 'MEP & Quantity Surveying',
    location: 'Agidingbi, Ikeja HQ',
    type: 'Full-Time',
    experience: '4+ Years',
    qualification: 'B.Sc Quantity Surveying · MNIQS',
    summary:
      'Administer tender bills of quantities, subcontractor valuations, cost variations, and ceiling-void MEP/joinery schedules across command suites and housing estates.',
    responsibilities: [
      'Compile tender BOQs, material reconciliation schedules, and milestone valuation certificates.',
      'Sequence acoustic hardwood paneling, recessed LED coves, HVAC ducting, and stone finishing trades.',
      'Support transparent vendor bid comparisons under Focal Point’s Ethics & Integrity Charter.',
    ],
    requirements: [
      'Membership or probationer progress with NIQS and solid procurement audit discipline.',
      'Experience costing structural steel, multi-storey housing, and executive fit-out packages.',
    ],
  },
];

export const INTERNSHIP_TRACKS: InternshipTrack[] = [
  {
    id: 'siwes-industrial-training',
    number: '01.',
    title: 'SIWES Undergraduate Engineering Track (IT / 6 Months)',
    duration: '24 Weeks · Cohort Intake Jan & July',
    intakeWindow: 'Applications Open Rolling',
    audience: '300L & 400L Civil, Structural, Building & Quantity Surveying Students',
    overview:
      'An immersive field placement inside active Focal Point sites—never restricted to paperwork. Trainees learn real setting-out, rebar cage inspection, optical leveling, and safety gate procedures alongside COREN engineers.',
    rotations: [
      'Optical Level & Total Station Foundation Setting-Out',
      'Bar Bending Schedules, Rebar Cage & Clay-Pot Deck Checks',
      'Concrete Slump Testing, Cube Casting & Lab Crushing Analysis',
      'Daily HSE Toolbox Briefings & Permit-to-Work Documentation',
    ],
    provision: 'Monthly site stipend, full certified PPE kit issued on Day 1, and signed university/ITF logbook mentorship.',
  },
  {
    id: 'nysc-graduate-fellowship',
    number: '02.',
    title: 'Graduate Engineering & NYSC Pupilage Program',
    duration: '12 Months · Structured Technical Rotation',
    intakeWindow: 'Year-Round Corps & Graduate Review',
    audience: 'Recent B.Eng / B.Sc Graduates & Prospective NYSC Corps Members',
    overview:
      'Designed to transition top engineering, architecture, and quantity surveying graduates into independent site leadership aligned with COREN and NIQS professional logbook milestones.',
    rotations: [
      'Months 1–4: Geotechnical Piling, Sub-Base Grading & Structural Core Control',
      'Months 5–8: Structural Steel Workshop QA, Crane Lift Planning & BOQ Costing',
      'Months 9–12: Executive MEP Fit-Out Sequencing, Commissioning & QA Sign-Offs',
    ],
    provision: 'Competitive graduate allowance, dedicated COREN mentor sign-off, and priority consideration for full-time roles.',
  },
];

export type ComplianceCorridorKey = 'all' | 'lagos' | 'ogun' | 'abuja';
export type ComplianceHorizonKey = 'ytd' | '12m' | 'cumulative';

export interface ComplianceSummaryMetrics {
  safeManHours: string;
  ltiCount: string;
  ppeAuditRate: string;
  toolboxCompletion: string;
  concreteReduction: string;
  materialDiversion: string;
  stormwaterContainment: string;
  cubePassRate: string;
}

export interface CompliancePeriodSeries {
  period: string;
  toolboxAudits: number;
  ppeCompliancePct: number;
  materialRecoveryPct: number;
  qaCubePassPct: number;
  safeHoursK: number;
}

export interface SustainabilityControlMetric {
  id: string;
  domain: 'HSE' | 'Sustainability';
  label: string;
  standard: string;
  achievedPct: number;
  targetPct: number;
  readout: string;
  detail: string;
}

export interface SiteAuditEntry {
  id: string;
  corridor: Exclude<ComplianceCorridorKey, 'all'>;
  corridorLabel: string;
  projectTitle: string;
  domain: 'HSE Safety' | 'Sustainability';
  date: string;
  measurement: string;
  standard: string;
  status: 'Verified' | 'Compliant' | 'Monitored';
  inspectorNotes: string;
  correctiveAction: string;
}

export const COMPLIANCE_CORRIDOR_LABELS: Record<ComplianceCorridorKey, string> = {
  all: 'All Active Corridors',
  lagos: 'Lagos Mainland & Island',
  ogun: 'Ogun Industrial Belt',
  abuja: 'Abuja FCT Operations',
};

export const COMPLIANCE_HORIZON_LABELS: Record<ComplianceHorizonKey, string> = {
  ytd: 'FY 2026 YTD',
  '12m': 'Rolling 12 Months',
  cumulative: 'Multi-Year (2022–2026)',
};

export const COMPLIANCE_SUMMARY_BY_FILTER: Record<
  ComplianceCorridorKey,
  Record<ComplianceHorizonKey, ComplianceSummaryMetrics>
> = {
  all: {
    ytd: {
      safeManHours: '418,400 hrs',
      ltiCount: '0 LTI Verified',
      ppeAuditRate: '99.4%',
      toolboxCompletion: '100% Daily 07:30 Shifts',
      concreteReduction: '-26.8%',
      materialDiversion: '86.4%',
      stormwaterContainment: '98.5%',
      cubePassRate: '100% Lab Certified',
    },
    '12m': {
      safeManHours: '562,900 hrs',
      ltiCount: '0 LTI Verified',
      ppeAuditRate: '99.2%',
      toolboxCompletion: '100% Daily 07:30 Shifts',
      concreteReduction: '-26.2%',
      materialDiversion: '85.1%',
      stormwaterContainment: '98.2%',
      cubePassRate: '100% Lab Certified',
    },
    cumulative: {
      safeManHours: '1,842,000 hrs',
      ltiCount: '0 LTI Verified',
      ppeAuditRate: '98.9%',
      toolboxCompletion: '4,320 Briefings Logged',
      concreteReduction: '-25.4%',
      materialDiversion: '83.7%',
      stormwaterContainment: '97.8%',
      cubePassRate: '99.8% Pass (1,120+ Cubes)',
    },
  },
  lagos: {
    ytd: {
      safeManHours: '196,200 hrs',
      ltiCount: '0 LTI Verified',
      ppeAuditRate: '99.6%',
      toolboxCompletion: '100% Gate PPE Logged',
      concreteReduction: '-28.0%',
      materialDiversion: '89.2%',
      stormwaterContainment: '99.0%',
      cubePassRate: '100% Lab Certified',
    },
    '12m': {
      safeManHours: '264,500 hrs',
      ltiCount: '0 LTI Verified',
      ppeAuditRate: '99.4%',
      toolboxCompletion: '100% Gate PPE Logged',
      concreteReduction: '-27.6%',
      materialDiversion: '87.9%',
      stormwaterContainment: '98.8%',
      cubePassRate: '100% Lab Certified',
    },
    cumulative: {
      safeManHours: '894,000 hrs',
      ltiCount: '0 LTI Verified',
      ppeAuditRate: '99.1%',
      toolboxCompletion: '2,140 Briefings Logged',
      concreteReduction: '-26.9%',
      materialDiversion: '86.4%',
      stormwaterContainment: '98.4%',
      cubePassRate: '99.9% Pass (540+ Cubes)',
    },
  },
  ogun: {
    ytd: {
      safeManHours: '124,800 hrs',
      ltiCount: '0 LTI Verified',
      ppeAuditRate: '99.1%',
      toolboxCompletion: '100% Plant Banksmen',
      concreteReduction: '-24.5%',
      materialDiversion: '84.8%',
      stormwaterContainment: '98.2%',
      cubePassRate: '100% Lab Certified',
    },
    '12m': {
      safeManHours: '168,100 hrs',
      ltiCount: '0 LTI Verified',
      ppeAuditRate: '99.0%',
      toolboxCompletion: '100% Plant Banksmen',
      concreteReduction: '-24.1%',
      materialDiversion: '83.5%',
      stormwaterContainment: '97.9%',
      cubePassRate: '100% Lab Certified',
    },
    cumulative: {
      safeManHours: '542,000 hrs',
      ltiCount: '0 LTI Verified',
      ppeAuditRate: '98.7%',
      toolboxCompletion: '1,290 Briefings Logged',
      concreteReduction: '-23.6%',
      materialDiversion: '81.9%',
      stormwaterContainment: '97.4%',
      cubePassRate: '99.7% Pass (340+ Cubes)',
    },
  },
  abuja: {
    ytd: {
      safeManHours: '97,400 hrs',
      ltiCount: '0 LTI Verified',
      ppeAuditRate: '99.5%',
      toolboxCompletion: '100% Rigging Permits',
      concreteReduction: '-27.2%',
      materialDiversion: '85.0%',
      stormwaterContainment: '98.1%',
      cubePassRate: '100% Lab Certified',
    },
    '12m': {
      safeManHours: '130,300 hrs',
      ltiCount: '0 LTI Verified',
      ppeAuditRate: '99.2%',
      toolboxCompletion: '100% Rigging Permits',
      concreteReduction: '-26.5%',
      materialDiversion: '83.8%',
      stormwaterContainment: '97.8%',
      cubePassRate: '100% Lab Certified',
    },
    cumulative: {
      safeManHours: '406,000 hrs',
      ltiCount: '0 LTI Verified',
      ppeAuditRate: '98.9%',
      toolboxCompletion: '890 Briefings Logged',
      concreteReduction: '-25.8%',
      materialDiversion: '82.1%',
      stormwaterContainment: '97.1%',
      cubePassRate: '99.8% Pass (240+ Cubes)',
    },
  },
};

export const COMPLIANCE_SERIES_BY_HORIZON: Record<
  ComplianceHorizonKey,
  CompliancePeriodSeries[]
> = {
  ytd: [
    { period: 'Q1 2026', toolboxAudits: 268, ppeCompliancePct: 99.1, materialRecoveryPct: 84.0, qaCubePassPct: 100.0, safeHoursK: 102 },
    { period: 'Q2 2026', toolboxAudits: 284, ppeCompliancePct: 99.3, materialRecoveryPct: 85.4, qaCubePassPct: 100.0, safeHoursK: 108 },
    { period: 'Q3 2026', toolboxAudits: 296, ppeCompliancePct: 99.5, materialRecoveryPct: 87.2, qaCubePassPct: 100.0, safeHoursK: 112 },
    { period: 'Q4 2026', toolboxAudits: 274, ppeCompliancePct: 99.7, materialRecoveryPct: 88.9, qaCubePassPct: 100.0, safeHoursK: 96.4 },
  ],
  '12m': [
    { period: 'Q4 2025', toolboxAudits: 252, ppeCompliancePct: 98.9, materialRecoveryPct: 82.6, qaCubePassPct: 99.6, safeHoursK: 144.5 },
    { period: 'Q1 2026', toolboxAudits: 268, ppeCompliancePct: 99.1, materialRecoveryPct: 84.0, qaCubePassPct: 100.0, safeHoursK: 138.2 },
    { period: 'Q2 2026', toolboxAudits: 284, ppeCompliancePct: 99.3, materialRecoveryPct: 85.4, qaCubePassPct: 100.0, safeHoursK: 141.8 },
    { period: 'Q3–Q4 26', toolboxAudits: 310, ppeCompliancePct: 99.6, materialRecoveryPct: 88.3, qaCubePassPct: 100.0, safeHoursK: 138.4 },
  ],
  cumulative: [
    { period: '2022', toolboxAudits: 740, ppeCompliancePct: 98.1, materialRecoveryPct: 76.5, qaCubePassPct: 99.4, safeHoursK: 298 },
    { period: '2023', toolboxAudits: 860, ppeCompliancePct: 98.6, materialRecoveryPct: 80.2, qaCubePassPct: 99.7, safeHoursK: 342 },
    { period: '2024', toolboxAudits: 910, ppeCompliancePct: 99.0, materialRecoveryPct: 83.8, qaCubePassPct: 99.8, safeHoursK: 388 },
    { period: '2025', toolboxAudits: 956, ppeCompliancePct: 99.3, materialRecoveryPct: 85.9, qaCubePassPct: 99.9, safeHoursK: 395.6 },
    { period: '2026 YTD', toolboxAudits: 854, ppeCompliancePct: 99.5, materialRecoveryPct: 87.6, qaCubePassPct: 100.0, safeHoursK: 418.4 },
  ],
};

export const SUSTAINABILITY_CONTROLS: SustainabilityControlMetric[] = [
  {
    id: 'clay-pot-slab-substitution',
    domain: 'Sustainability',
    label: 'Hollow Clay-Pot Voided Slab Adoption',
    standard: 'Embodied Carbon & Load Optimization',
    achievedPct: 92,
    targetPct: 85,
    readout: '-28% Concrete Mass',
    detail: 'Replaces solid reinforced slab zones with kiln clay pots across multi-storey builds.',
  },
  {
    id: 'steel-offcut-recovery',
    domain: 'Sustainability',
    label: 'Scrap Rebar & Universal Beam Recycling',
    standard: 'Circular Material Diversion Log',
    achievedPct: 94,
    targetPct: 90,
    readout: '94% Reclaimed',
    detail: 'All structural steel offcuts and bar clippings weighed and returned to certified rolling mills.',
  },
  {
    id: 'stormwater-silt-interception',
    domain: 'Sustainability',
    label: 'Excavation Dewatering & Kerb Stormwater Control',
    standard: 'ISO 14001 Runoff Standard',
    achievedPct: 98,
    targetPct: 95,
    readout: '98.5% Contained',
    detail: 'Sediment traps and cast monolithic edge drains intercept silty runoff prior to public discharge.',
  },
  {
    id: 'ppe-permit-to-work',
    domain: 'HSE',
    label: 'Gate PPE Inspection & Permit-to-Work Sign-Off',
    standard: 'ISO 45001 Field Governance',
    achievedPct: 99,
    targetPct: 98,
    readout: '99.4% Gate Compliance',
    detail: 'Daily helmet, hi-vis vest, boot, and harness inspections enforced across staff and guests.',
  },
  {
    id: 'rigging-cube-qa',
    domain: 'HSE',
    label: 'Crane Lift Certificates & 28-Day Cube Testing',
    standard: 'COREN & BS EN 206 QA',
    achievedPct: 100,
    targetPct: 100,
    readout: '100% Certified',
    detail: 'Zero concrete slabs cast or steel trusses hoisted without signed lab and lift logs.',
  },
];

export const SITE_COMPLIANCE_LEDGER: SiteAuditEntry[] = [
  {
    id: 'AUD-LAG-2611',
    corridor: 'lagos',
    corridorLabel: 'Victoria Island & Ikeja, Lagos',
    projectTitle: 'Deep Piling & Hollow Clay-Pot Suspended Cores',
    domain: 'Sustainability',
    date: 'Nov 2026',
    measurement: '-28.0% slab concrete volume · ±2 mm optical level',
    standard: 'Eurocode 2 · ISO 14001',
    status: 'Verified',
    inspectorNotes:
      'Optical level elevation log cross-checked against hollow clay-pot deck spacing; 50 mm nominal cover confirmed across all bored-pile cages.',
    correctiveAction: 'Zero concrete washout bypass; settlement tank desilted on 14-day cycle.',
  },
  {
    id: 'AUD-LAG-2610',
    corridor: 'lagos',
    corridorLabel: 'Port Terminal, Lagos',
    projectTitle: 'Five Star Logistics — Car Park C Portal Canopy',
    domain: 'HSE Safety',
    date: 'Oct 2026',
    measurement: '0 LTI · 100% bolted torque & crane outrigger checks',
    standard: 'ISO 45001 · BS 5950',
    status: 'Verified',
    inspectorNotes:
      '203×133×25 kg/m universal beam erection completed inside active container corridor with hard exclusion barricades and banksman radios.',
    correctiveAction: 'Offcut purlins and plate trimmings batched (4.2 tonnes) for mill recycling.',
  },
  {
    id: 'AUD-OGN-2610',
    corridor: 'ogun',
    corridorLabel: 'Ogun Industrial Corridor',
    projectTitle: 'Rigid Concrete Roadways & HDPE Potable Water Mains',
    domain: 'Sustainability',
    date: 'Oct 2026',
    measurement: '91% lateritic cut-fill reuse · Zero drain silt breach',
    standard: 'ISO 14001 · FMW Spec',
    status: 'Compliant',
    inspectorNotes:
      'Motor grader sub-base scarification reused cleared on-site laterite after CBR verification; monolithic concrete kerbs sealed at expansion joints.',
    correctiveAction: 'Hydrostatic pressure test passed at 10 bar prior to HDPE trench backfill.',
  },
  {
    id: 'AUD-ABJ-2609',
    corridor: 'abuja',
    corridorLabel: 'Abuja FCT',
    projectTitle: 'Regional Athletics Stadium & Grandstand Truss Hoist',
    domain: 'HSE Safety',
    date: 'Sep 2026',
    measurement: '0 LTI · 142 certified crane rigging & harness logs',
    standard: 'ISO 45001 · LOLER Lift Standard',
    status: 'Verified',
    inspectorNotes:
      'Full dual-lanyard fall-arrest harnesses inspected daily for cantilevered roof truss welders; anemometer wind threshold capped at 32 km/h.',
    correctiveAction: 'Additional perimeter toe-boards installed along upper grandstand tier.',
  },
  {
    id: 'AUD-LAG-2608',
    corridor: 'lagos',
    corridorLabel: '81 Division Command, Lagos',
    projectTitle: 'Executive Command Suite Acoustic & LED Fit-Out',
    domain: 'Sustainability',
    date: 'Aug 2026',
    measurement: '38% HVAC lighting load drop · Low-VOC hardwood sealers',
    standard: 'ASHRAE LED · ISO 14001',
    status: 'Verified',
    inspectorNotes:
      'Recessed indirect linear LED coffers paired with zoned inverter cooling and FSC-sourced acoustic batten timber panels.',
    correctiveAction: 'Timber sawdust extracted via bagged shop vacuums; zero solvent fumes logged.',
  },
  {
    id: 'AUD-ABJ-2607',
    corridor: 'abuja',
    corridorLabel: 'Institutional Estates Desk, Abuja',
    projectTitle: 'Three-Storey Accommodation Wings & Solar Micro-Lighting',
    domain: 'HSE Safety',
    date: 'Jul 2026',
    measurement: '99.5% Gate PPE score · 100% 28-day cube pass (C30/37)',
    standard: 'COREN QA · ISO 45001',
    status: 'Monitored',
    inspectorNotes:
      'Full scaffold inspection tags verified weekly alongside integrated solar streetlighting poles and elevated bulk water storage plinths.',
    correctiveAction: 'Refresher working-at-height toolbox talk held for incoming finishing crew.',
  },
];

export const CLIENT_TESTIMONIALS: ExecutiveEndorsement[] = [
  {
    id: 'five-star-logistics-endorsement',
    quote:
      'Focal Point fabricated and erected the 24.3-meter clear-span Car Park C portal structure inside our active freight yard without halting daily container truck movements. Every column baseplate, torque bolt, and drainage line passed terminal engineering sign-off ahead of schedule.',
    executiveName: 'Engr. Olusegun Adewale',
    role: 'Head of Terminal Infrastructure & Maintenance',
    organization: 'Five Star Logistics Limited',
    sector: 'Port & Industrial Steel',
    projectId: 'five-star-logistics-canopy',
    projectTitle: 'Five Star Logistics — Car Park C Steel Portal Canopy',
    outcomeMetric: '24.3 m Span',
    outcomeLabel: 'Zero terminal downtime during live erection',
    portraitOrProjectImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.12_AM__1__b8a46617.jpeg',
  },
  {
    id: '81-division-endorsement',
    quote:
      'Transforming a bare structural blockwork shell into our command headquarters demanded quiet acoustics, concealed climate services, and uncompromising joinery discipline. Focal Point coordinated all MEP, lighting, and custom hardwood installations under single-source accountability.',
    executiveName: 'Col. B. K. Ogunleye (Rtd.)',
    role: 'Director of Works & Facilities Liaison',
    organization: '81 Division Command Directorate',
    sector: 'Turnkey Executive Interiors',
    projectId: '81-division-executive-suite',
    projectTitle: '81 Division Executive Command Suite & Fit-Out',
    outcomeMetric: '100% Turnkey',
    outcomeLabel: 'MEP, acoustic walling & stone commissioning',
    portraitOrProjectImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.30.37_AM_84944bcf.jpeg',
  },
  {
    id: 'athletics-stadium-endorsement',
    quote:
      'Hoisting cantilevered steel grandstand trusses while grading an eight-lane synthetic athletics track requires tight constructability planning. Their optical survey control eliminated surface ponding across the pitch and delivered a competition-ready complex.',
    executiveName: 'Arc. Chinedu Okoro',
    role: 'Principal Project Advisor',
    organization: 'Institutional Sports Infrastructure Board',
    sector: 'Heavy Steel & Civil Infrastructure',
    projectId: 'regional-athletics-stadium',
    projectTitle: 'Regional Athletics Stadium & Cantilevered Grandstand',
    outcomeMetric: '8 Lanes · 0 LTI',
    outcomeLabel: 'Zero ponding & certified crane lift execution',
    portraitOrProjectImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.56.11_AM_8f78bde0.jpeg',
  },
  {
    id: 'institutional-housing-endorsement',
    quote:
      'On compressible high-water-table grounds, Focal Point’s combination of bored pile foundations and hollow clay-pot suspended decks cut slab dead loads while maintaining strict ±2 mm optical column tolerances across all three-storey residential blocks.',
    executiveName: 'Engr. Hauwa Abdullahi, FNSE',
    role: 'Chief Civil Works Consultant',
    organization: 'Defence & Institutional Housing Directorate',
    sector: 'Structural & Civil Estates',
    projectId: 'institutional-estate-complex',
    projectTitle: 'Multi-Block Institutional Residential & Campus Estate',
    outcomeMetric: '-28% Dead Load',
    outcomeLabel: 'Verified concrete cube strength & on-budget handover',
    portraitOrProjectImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.59_AM_920b4fd5.jpeg',
  },
];

export const ENGINEERING_FAQS: EngineeringFaqItem[] = [
  {
    id: 'faq-epc-turnkey',
    question: 'What does Focal Point Projects deliver as an EPC and turnkey contractor?',
    answer:
      'As an integrated Engineering, Procurement, and Construction (EPC) contractor, Focal Point manages geotechnical investigation, value engineering, structural concrete and steel fabrication, rigid civil roadworks, concealed MEP installation, and ISO 45001 safety governance under one contract—eliminating handoff gaps between designers and trade subcontractors.',
  },
  {
    id: 'faq-design-build-advantage',
    question: 'How does Design-Build delivery compare to traditional bid-build contracting?',
    answer:
      'In Design-Build delivery, Focal Point conducts constructability reviews and structural value engineering before excavation begins. Overlapping workshop steel fabrication with site piling cuts overall project schedules significantly while holding capital spend within a 97.2% on-budget accuracy rate.',
  },
  {
    id: 'faq-ribbed-slab-efficiency',
    question: 'Why specify hollow clay-pot ribbed slabs and bored piling on coastal or soft soils?',
    answer:
      'High water tables and compressible clay strata penalize heavy solid concrete slabs through long-term differential settlement. Pairing spiral-reinforced deep bored piles with hollow clay-pot suspended floor decks reduces suspended structural dead load by up to 28% while improving acoustic and thermal insulation.',
  },
  {
    id: 'faq-safety-qa-standards',
    question: 'What quality assurance and site safety standards govern field execution?',
    answer:
      'Every project operates under ISO 45001 health and safety controls (0 LTI track record), mandatory perimeter PPE gates, engineered crane lift plans, optical level setting-out (±2 mm grade tolerance), and independent 7-day and 28-day concrete cube compressive strength testing aligned with Eurocode and British Standards.',
  },
];



