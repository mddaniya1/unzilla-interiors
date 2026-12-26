export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category:
    | 'Residential Luxury Interiors'
    | 'Bedroom & Drawing Room Makeovers'
    | 'Architecture & Turnkey Renovations'
    | 'Bespoke & Custom Furniture';
  location: string;
  year: string;
  aspectRatio: '4/3' | '3/4' | '5/4';
  image: string;
  secondaryImage: string;
  scope: string[];
  summary: string;
  description: string;
  materials: string[];
  dimensions: string;
  duration: string;
  ctaLabel: string;
}

export interface ExpertiseCard {
  id: string;
  number: string;
  title: string;
  items: string[];
  image: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  image: string;
  caption: string;
  deliverables?: string[];
}

export interface PhilosophyItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const PHONE_DISPLAY = '+92 330 2595555';
export const PHONE_HREF = 'tel:+923302595555';
export const WHATSAPP_URL = 'https://wa.me/923302595555';
export const INSTAGRAM_HANDLE = '@unzilla.interiors';
export const INSTAGRAM_URL = 'https://www.instagram.com/unzilla.interiors/';

export const SITE_CONFIG = {
  brandShort: 'UNZILLA INTERIORS',
  brandFull: 'Unzilla Interiors',
  founder: 'Unzilla Niazi',
  role: 'Lead Interior Designer',
  category: 'Interior Design & Architecture',
  designStyle: 'Contemporary Luxury & Minimalist',
  serviceAreas: ['DHA Karachi', 'Clifton', 'Karachi'],
  contact: {
    phone: PHONE_DISPLAY,
    phoneHref: PHONE_HREF,
    whatsappUrl: WHATSAPP_URL,
    instagramHandle: INSTAGRAM_HANDLE,
    instagramUrl: INSTAGRAM_URL,
    location: 'DHA Phase 8, Karachi, Pakistan',
    serviceAreasLabel: 'DHA Karachi · Clifton · Karachi',
    hours: 'By Appointment · Monday–Saturday',
  },
  navigation: [
    { label: 'Studio', target: 'studio' },
    { label: 'Projects', target: 'projects-page' },
    { label: 'Expertise', target: 'expertise' },
    { label: 'Philosophy', target: 'philosophy' },
    { label: 'Contact', target: 'contact-page' },
  ],
  hero: {
    headline: 'UNZILLA INTERIORS',
    description:
      'Led by Unzilla Niazi in DHA Phase 8, Karachi—contemporary luxury and minimalist residences shaped by warm ambient cove lighting, custom upholstered furniture, and soft brass accents.',
    ctaLabel: 'Explore our work',
    ctaTarget: 'projects',
    image: '/src/assets/images/unzilla_hero_living_1798309562200.jpg',
  },
  studio: {
    label: 'THE STUDIO*',
    heading:
      'Contemporary luxury grounded in warmth, proportion, and quiet architectural clarity.',
    description:
      'Founded by Lead Interior Designer Unzilla Niazi in DHA Phase 8, Karachi, Unzilla Interiors focuses on high-end residential spaces across DHA Karachi and Clifton. From architecture and turnkey renovations to 3D visualization and custom upholstered furniture, every detail blends cream, warm beige, taupe, charcoal grey, and soft brass accents.',
  },
  selectedWork: {
    label: 'SELECTED WORK*',
    heading: 'Residences composed for calm luxury.',
    subheading:
      'High-end residential interiors, drawing room and bedroom makeovers, custom furniture, and turnkey renovations across DHA Karachi and Clifton.',
  },
  featuredProject: {
    label: 'SIGNATURE APPROACH*',
    heading: 'Warm light, tailored upholstery, quiet luxury.',
    description:
      'A refined study in warm ambient cove lighting, custom upholstered furniture, and soft brass detailing.',
    ctaLabel: 'Discover the work',
    projectSlug: 'dha-phase-8-drawing-room',
    image: '/src/assets/images/unzilla_featured_3d_craft_1798309564962.jpg',
  },
  expertise: {
    label: 'OUR EXPERTISE*',
    heading: 'Luxury interiors. Thoughtful execution.',
    subheading:
      'Comprehensive interior design and architectural services tailored for high-end residences in DHA Karachi, Clifton, and across Karachi.',
    statementTitle: 'Contemporary luxury & minimalist poise.',
    statementImage: '/src/assets/images/unzilla_hero_living_1798309562200.jpg',
    cards: [
      {
        id: 'residential-luxury-interiors',
        number: '01',
        title: 'Residential Luxury Interiors',
        image: '/src/assets/images/unzilla_hero_living_1798309562200.jpg',
        items: [
          'High-end residential space planning',
          'Warm beige, cream & taupe palettes',
          'Warm ambient cove lighting schemes',
          'Soft gold & brass accent curation',
        ],
      },
      {
        id: 'bespoke-custom-furniture',
        number: '02',
        title: 'Bespoke & Custom Furniture',
        image: '/src/assets/images/unzilla_project_bespoke_dining_1798309565213.jpg',
        items: [
          'Custom upholstered sofas & armchairs',
          'Tailored headboards & dining seating',
          'Charcoal marble & brass tables',
          'Made-to-measure residential millwork',
        ],
      },
      {
        id: '3d-interior-visualization',
        number: '03',
        title: '3D Interior Visualization',
        image: '/src/assets/images/unzilla_featured_3d_craft_1798309564962.jpg',
        items: [
          'Photorealistic interior renders',
          'Lighting & cove glow simulations',
          'Material & finish mood studies',
          'Pre-renovation visual walkthroughs',
        ],
      },
      {
        id: 'architecture-turnkey-renovations',
        number: '04',
        title: 'Architecture & Turnkey Renovations',
        image: '/src/assets/images/unzilla_project_turnkey_lobby_1798309563662.jpg',
        items: [
          'End-to-end architectural planning',
          'Civil, stone & ceiling execution',
          'Integrated brass & lighting details',
          'Complete turnkey site supervision',
        ],
      },
      {
        id: 'bedroom-drawing-room-makeovers',
        number: '05',
        title: 'Bedroom & Drawing Room Makeovers',
        image: '/src/assets/images/unzilla_project_master_suite_1798309564410.jpg',
        items: [
          'Formal drawing room transformations',
          'Master suite & guest bedroom styling',
          'Wall panelling, drapery & soft layers',
          'Curated lighting & final dressing',
        ],
      },
    ] as ExpertiseCard[],
  },
  process: {
    label: 'PROCESS*',
    heading: 'From concept to turnkey completion.',
    subheading:
      'Guided directly by Unzilla Niazi, every residence moves smoothly from spatial brief and 3D visualization to custom upholstery and final handover.',
    ctaLabel: 'Chat on WhatsApp',
    steps: [
      {
        number: '01',
        title: 'Consultation & Brief',
        description:
          'We meet on site or virtually to understand your residence, lifestyle, spatial flow, and aesthetic goals across DHA Karachi and Clifton.',
        image: '/src/assets/images/unzilla_project_drawing_room_1798309564170.jpg',
        caption: '01 — Site walkthrough, lifestyle brief & spatial planning.',
      },
      {
        number: '02',
        title: 'Concept & 3D Visualization',
        description:
          'Every material—cream plaster, warm beige upholstery, charcoal stone, and soft brass—is previewed in photorealistic 3D renders with cove lighting studies.',
        image: '/src/assets/images/unzilla_featured_3d_craft_1798309564962.jpg',
        caption: '02 — Finish boards, lighting plans & photorealistic 3D renders.',
      },
      {
        number: '03',
        title: 'Turnkey Build & Styling',
        description:
          'We manage renovations, bespoke furniture upholstery, brass hardware installation, and final dressing down to the last warm ambient reveal.',
        image: '/src/assets/images/unzilla_project_turnkey_lobby_1798309563662.jpg',
        caption: '03 — Bespoke furniture, architectural finishing & handover.',
        deliverables: [
          'Warm ambient cove lighting integration',
          'Custom upholstered furniture fabrication',
          'Turnkey site supervision & final styling',
        ],
      },
    ] as ProcessStep[],
  },
  philosophy: {
    label: 'BRAND IDENTITY*',
    heading: 'Quiet elegance shaped by three signature elements.',
    subheading:
      'Our contemporary luxury and minimalist language pairs warm neutrals with disciplined architectural detailing.',
    items: [
      {
        id: 'warm-ambient-cove-lighting',
        title: 'Warm Ambient Cove Lighting',
        description:
          'Concealed recessed lighting washes across cream and warm beige walls, sculpting architectural depth and creating a calm, inviting atmosphere day to night.',
        image: '/src/assets/images/unzilla_project_turnkey_lobby_1798309563662.jpg',
      },
      {
        id: 'custom-upholstered-furniture',
        title: 'Custom Upholstered Furniture',
        description:
          'Every sofa, armchair, dining chair, and headboard is tailored in tactile taupe and cream fabrics, proportioned precisely for the room it anchors.',
        image: '/src/assets/images/unzilla_project_bespoke_dining_1798309565213.jpg',
      },
      {
        id: 'high-end-residential-focus',
        title: 'High-End Residential Focus',
        description:
          'Dedicated to private homes across DHA Karachi and Clifton, balancing refined charcoal grey contrast and soft gold brass accents with effortless daily comfort.',
        image: '/src/assets/images/unzilla_hero_living_1798309562200.jpg',
      },
    ] as PhilosophyItem[],
  },
  cta: {
    label: "LET'S TALK*",
    heading: 'Planning a luxury residence or room makeover?',
    subheading:
      'Connect with Unzilla Niazi on WhatsApp (+92 330 2595555) or Instagram (@unzilla.interiors) for consultations across DHA Karachi, Clifton, and Karachi.',
    ctaLabel: 'Chat on WhatsApp',
    rightImage: '/src/assets/images/unzilla_project_master_suite_1798309564410.jpg',
  },
  footer: {
    leadLabel: "LET'S TALK*",
    leadHeading: 'Refined spaces for contemporary living.',
    copyright: '© 2026 UNZILLA INTERIORS',
    descriptor: 'INTERIOR DESIGN & ARCHITECTURE',
    tagline: 'DHA PHASE 8, KARACHI · EST. 2026',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    slug: 'dha-phase-8-drawing-room',
    title: 'Formal Drawing Room',
    category: 'Bedroom & Drawing Room Makeovers',
    location: 'DHA Phase 8, Karachi',
    year: '2026',
    aspectRatio: '4/3',
    image: '/src/assets/images/unzilla_project_drawing_room_1798309564170.jpg',
    secondaryImage: '/src/assets/images/unzilla_featured_3d_craft_1798309564962.jpg',
    scope: [
      'Wall Panelling & Plaster',
      'Warm Ambient Cove Lighting',
      'Custom Upholstered Seating',
      'Brass Accent Styling',
    ],
    summary:
      'A serene formal drawing room pairing warm beige moldings, a taupe velvet sofa, cream bouclé chairs, and soft brass sconces.',
    description:
      'Designed as an understated hosting room in DHA Phase 8, Karachi, this formal drawing room balances classic architectural wall molding with contemporary minimalist furniture. Concealed warm ambient cove lighting highlights soft cream plaster tones while a charcoal grey marble fireplace and brushed brass tables anchor the seating arrangement.',
    materials: [
      'Warm Beige Architectural Mouldings',
      'Taupe Velvet & Cream Bouclé Upholstery',
      'Charcoal Grey Veined Marble Hearth',
      'Brushed Soft Gold & Brass Hardware',
    ],
    dimensions: 'Formal Drawing Room Makeover',
    duration: 'Completed 2026',
    ctaLabel: 'View Drawing Room',
  },
  {
    id: 'proj-2',
    slug: 'clifton-master-suite',
    title: 'Calm Master Suite',
    category: 'Bedroom & Drawing Room Makeovers',
    location: 'Clifton, Karachi',
    year: '2026',
    aspectRatio: '3/4',
    image: '/src/assets/images/unzilla_project_master_suite_1798309564410.jpg',
    secondaryImage: '/src/assets/images/unzilla_hero_living_1798309562200.jpg',
    scope: [
      'Custom Upholstered Headboard',
      'Fluted Timber Panelling',
      'Ambient Cove Ceiling',
      'Soft Gold Pendants',
    ],
    summary:
      'A tranquil master bedroom suite defined by a wall-to-wall taupe headboard washed in warm concealed cove lighting.',
    description:
      'Conceived as a restful private sanctuary in Clifton, Karachi, this master bedroom pairs fluted warm beige timber panels with an oversized custom upholstered taupe headboard. Layered recessed cove lighting replaces harsh overhead glare, complemented by crisp cream linens, brushed brass pendant globes, and a deep charcoal grey woven rug.',
    materials: [
      'Custom Taupe Upholstered Headboard',
      'Warm Beige Fluted Timber Panelling',
      'Brushed Soft Gold Pendant Lights',
      'Cream Linen & Charcoal Grey Wool Rug',
    ],
    dimensions: 'Master Bedroom Suite Makeover',
    duration: 'Completed 2026',
    ctaLabel: 'See Master Suite',
  },
  {
    id: 'proj-3',
    slug: 'turnkey-residence-foyer',
    title: 'Travertine Residence Foyer',
    category: 'Architecture & Turnkey Renovations',
    location: 'DHA Karachi',
    year: '2025',
    aspectRatio: '3/4',
    image: '/src/assets/images/unzilla_project_turnkey_lobby_1798309563662.jpg',
    secondaryImage: '/src/assets/images/unzilla_project_drawing_room_1798309564170.jpg',
    scope: [
      'Architecture & Turnkey Build',
      'Travertine Wall Cladding',
      'Linear Cove Illumination',
      'Brushed Brass Handrail',
    ],
    summary:
      'A double-height turnkey foyer renovation uniting cream travertine planes, concealed cove ribbons, and charcoal stone inlays.',
    description:
      'This turnkey architectural renovation in DHA Karachi transforms the primary entrance into a calm gallery-like arrival sequence. Warm beige travertine cladding sweeps across the stairwell, framed by sharp linear cove lighting, a slim brushed brass handrail, and contrasting charcoal grey stone flooring inlays.',
    materials: [
      'Honed Cream & Warm Beige Travertine',
      'Charcoal Grey Stone Floor Inlay',
      'Slim Brushed Brass Architectural Rail',
      'Concealed Warm LED Cove Profiles',
    ],
    dimensions: 'Double-Height Entrance & Staircase',
    duration: 'Completed 2025',
    ctaLabel: 'Explore Renovation',
  },
  {
    id: 'proj-4',
    slug: 'bespoke-dining-commission',
    title: 'Sculptural Dining Room',
    category: 'Bespoke & Custom Furniture',
    location: 'DHA Phase 8, Karachi',
    year: '2025',
    aspectRatio: '5/4',
    image: '/src/assets/images/unzilla_project_bespoke_dining_1798309565213.jpg',
    secondaryImage: '/src/assets/images/unzilla_featured_3d_craft_1798309564962.jpg',
    scope: [
      'Custom Upholstered Dining Chairs',
      'Charcoal Marble & Brass Table',
      'Vaulted Cove Ceiling',
      'Illuminated Wall Niches',
    ],
    summary:
      'Bespoke curved dining chairs paired with a sculpted charcoal marble and brushed brass table beneath a warm vaulted cove.',
    description:
      'Every element in this DHA Phase 8 dining room was custom-detailed to elevate everyday gatherings. Curved warm beige upholstered dining chairs with brass-tipped legs surround a sculptural charcoal grey marble table resting on a soft gold architectural base, illuminated by glowing recessed display niches and a vaulted cream ceiling.',
    materials: [
      'Charcoal Grey Marble Tabletop',
      'Brushed Soft Gold Pedestal Base',
      'Custom Warm Beige Upholstered Chairs',
      'Cream Limewash & Recessed Cove Niches',
    ],
    dimensions: 'Private Residence Dining Room',
    duration: 'Completed 2025',
    ctaLabel: 'Discover Furniture',
  },
];
