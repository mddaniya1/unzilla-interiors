export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category:
    | 'Interior Styling & Finishes'
    | 'Commercial / Hospitality'
    | 'Residential Lobby & 3D'
    | 'Bespoke Furniture & Art';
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

export const INSTAGRAM_HANDLE = '@siro_studio';
export const INSTAGRAM_URL = 'https://www.instagram.com/siro_studio/';

export const SITE_CONFIG = {
  brandShort: 'SIRO STUDIO',
  brandFull: 'Siro Studio',
  logo: '/assets/aistudio/siro_studio_logoo_f9f48dfc.png',
  founder: 'Saman Jamal',
  category: 'Interior Design & Bespoke Furniture Studio',
  contact: {
    email: 'hello@sirostudio.pk',
    emailHref: 'mailto:hello@sirostudio.pk',
    instagramHandle: INSTAGRAM_HANDLE,
    instagramUrl: INSTAGRAM_URL,
    location: 'Karachi, Pakistan',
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
    headline: 'SIRO STUDIO',
    description:
      'A Karachi-based interior design and bespoke furniture studio shaping spaces that are less ordinary, and a lot more intentional.',
    ctaLabel: 'Explore our work',
    ctaTarget: 'projects',
    image: '/src/assets/images/siro_hero_interior_1797277705415.jpg',
  },
  studio: {
    label: 'THE STUDIO*',
    heading:
      'We believe the spaces we inhabit shape the way we feel. Every detail is an opportunity to create something meaningful.',
    description:
      'Founded by Saman Jamal in Karachi, Siro Studio approaches every project with quiet restraint, organic warmth, and timeless craft. From residential and commercial interiors to bespoke furniture and 3D visualization, our work balances everyday practicality with effortless elegance.',
  },
  selectedWork: {
    label: 'SELECTED WORK*',
    heading: 'Spaces built for everyday living.',
    subheading:
      'Recent residential interiors, hospitality spaces, lobbies, and bespoke installations crafted across Karachi.',
  },
  featuredProject: {
    label: 'FEATURED WORK*',
    heading: 'Spaces shaped by texture, light, and intention.',
    description:
      'A curated dialogue between raw natural materials, custom joinery, and quiet architectural restraint.',
    ctaLabel: 'Discover the work',
    projectSlug: 'sove',
    image: '/src/assets/images/siro_craft_featured_1797277707504.jpg',
  },
  expertise: {
    label: 'OUR EXPERTISE*',
    heading: 'Considered spaces. Thoughtful details.',
    subheading:
      'From spatial planning and 3D visualization to custom-made furniture, we create interiors that feel intentional, timeless, and unmistakably yours.',
    statementTitle: 'Less ordinary, a lot more intentional.',
    statementImage: '/src/assets/images/siro_hero_interior_1797277705415.jpg',
    cards: [
      {
        id: 'interior-design-styling',
        number: '01',
        title: 'Interior Design & Styling',
        image: '/src/assets/images/siro_project_sove_1797277706386.jpg',
        items: [
          'Spatial planning & layouts',
          'Textured walls & material selection',
          'Residential & commercial interiors',
          'Lighting & finishing curation',
        ],
      },
      {
        id: 'custom-made-furniture',
        number: '02',
        title: 'Custom-Made Furniture',
        image: '/src/assets/images/siro_craft_featured_1797277707504.jpg',
        items: [
          'Bespoke solid Sheesham wood pieces',
          'PVC rattan & custom joinery',
          'Sculptural installations',
          'Functional art & object curation',
        ],
      },
      {
        id: '3d-visualization',
        number: '03',
        title: '3D Visualization',
        image: '/src/assets/images/siro_project_decent_icon_1797277706503.jpg',
        items: [
          'Photorealistic architectural renders',
          'Material & daylight studies',
          'Concept & mood development',
          'Pre-execution visual walkthroughs',
        ],
      },
    ] as ExpertiseCard[],
  },
  process: {
    label: 'PROCESS*',
    heading: 'From discovery to realized craft.',
    subheading:
      'Every space begins with listening closely. Our three-stage approach guides each project from early concept and 3D study to site styling and installation.',
    ctaLabel: 'Inquire via Instagram',
    steps: [
      {
        number: '01',
        title: 'Discovery',
        description:
          'We begin by understanding your vision, lifestyle, and the architectural possibilities of your space.',
        image: '/src/assets/images/siro_project_sove_1797277706386.jpg',
        caption: '01 — Architectural site review, lifestyle dialogue & spatial possibilities.',
      },
      {
        number: '02',
        title: 'Concept & 3D Design',
        description:
          'We translate ideas into cohesive spatial layouts, material palettes, and detailed 3D visualizations.',
        image: '/src/assets/images/siro_project_decent_icon_1797277706503.jpg',
        caption: '02 — Material boards, daylight studies & pre-execution 3D visualization.',
      },
      {
        number: '03',
        title: 'Craft & Execution',
        description:
          'From bespoke furniture fabrication to site styling and final handover, every detail is realized with precision.',
        image: '/src/assets/images/siro_project_raka_install_1797277707148.jpg',
        caption: '03 — Custom Sheesham & stone fabrication, styling & final handover.',
        deliverables: [
          'Bespoke solid Sheesham & rattan joinery',
          'Hand-textured lime finishes & lighting',
          'On-site styling & final curation',
        ],
      },
    ] as ProcessStep[],
  },
  philosophy: {
    label: 'OUR PHILOSOPHY*',
    heading: 'Less ordinary, a lot more intentional.',
    subheading:
      'Guided by quiet restraint and material honesty, we design interiors and sculptural objects that age gracefully with daylight.',
    items: [
      {
        id: 'material-honesty',
        title: 'Material Honesty',
        description:
          'Natural stone, solid Sheesham wood, and hand-applied lime textures that age gracefully and bring tactile warmth to every room.',
        image: '/src/assets/images/siro_craft_featured_1797277707504.jpg',
      },
      {
        id: 'quiet-restraint',
        title: 'Quiet Restraint',
        description:
          'We design without visual clutter—removing the unnecessary until only proportion, daylight, and calm functionality remain.',
        image: '/src/assets/images/siro_project_sove_1797277706386.jpg',
      },
      {
        id: 'bespoke-craft',
        title: 'Bespoke Craft',
        description:
          'Collaborating with master local artisans and studios to create one-of-a-kind furniture and architectural installations.',
        image: '/src/assets/images/siro_project_raka_install_1797277707148.jpg',
      },
    ] as PhilosophyItem[],
  },
  cta: {
    label: "LET'S TALK*",
    heading: "A space in mind? Let's make it intentional.",
    subheading:
      'Inquire via Instagram (@siro_studio) or hello@sirostudio.pk for residential interiors, hospitality spaces, and custom furniture in Karachi.',
    ctaLabel: 'Inquire via Instagram',
    rightImage: '/src/assets/images/siro_project_sweet_greens_1797277707537.jpg',
  },
  footer: {
    leadLabel: "LET'S TALK*",
    leadHeading: "A space in mind? Let's make it intentional.",
    copyright: '© 2026 SIRO STUDIO',
    descriptor: 'INDEPENDENT INTERIOR DESIGN STUDIO',
    tagline: 'SPACES WITH PURPOSE · EST. 2026',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    slug: 'sove',
    title: 'SOVE',
    category: 'Interior Styling & Finishes',
    location: 'Karachi',
    year: '2025',
    aspectRatio: '4/3',
    image: '/src/assets/images/siro_project_sove_1797277706386.jpg',
    secondaryImage: '/src/assets/images/siro_craft_featured_1797277707504.jpg',
    scope: ['Hand-Textured Walls', 'Natural Stone Surfaces', 'Interior Styling', 'Material Selection'],
    summary:
      'A study in quiet luxury featuring hand-textured walls, warm neutral tones, and natural stone surfaces.',
    description:
      'A study in quiet luxury featuring hand-textured walls, warm neutral tones, and natural stone surfaces. Designed to celebrate raw daylight across chalky mineral plaster, monolithic travertine plinths, and hand-shaped solid timber seating.',
    materials: [
      'Hand-Applied Mineral Lime Plaster',
      'Honed Travertine Stone',
      'Solid Sheesham Wood Accents',
      'Raw Linen & Ceramic Vessels',
    ],
    dimensions: 'Residential Sanctuary Elevation',
    duration: 'Completed 2025',
    ctaLabel: 'View SOVE',
  },
  {
    id: 'proj-2',
    slug: 'sweet-greens',
    title: 'Sweet Greens',
    category: 'Commercial / Hospitality',
    location: 'DHA Phase 8, Karachi',
    year: '2024',
    aspectRatio: '3/4',
    image: '/src/assets/images/siro_project_sweet_greens_1797277707537.jpg',
    secondaryImage: '/src/assets/images/siro_hero_interior_1797277705415.jpg',
    scope: ['Hospitality Spatial Design', 'Collaboration with Azmiha Raza', 'Custom Seating & Rattan', 'Daylight Curation'],
    summary: 'A calm, organic retail dining space designed in collaboration with Azmiha Raza.',
    description:
      'A calm, organic retail dining space designed in collaboration with Azmiha Raza in DHA Phase 8, Karachi. Warm earth-toned walls, solid timber dining tables, woven rattan seating, and monolithic stone service counters soften the boundary between retail energy and serene hospitality.',
    materials: [
      'Earth-Tinted Lime Plaster',
      'Woven Rattan & Solid Timber',
      'Honed Natural Stone Counter',
      'Terracotta & Living Olive Planters',
    ],
    dimensions: 'DHA Phase 8 Retail Dining Interior',
    duration: 'Completed 2024',
    ctaLabel: 'See Sweet Greens',
  },
  {
    id: 'proj-3',
    slug: 'the-decent-icon',
    title: 'The Decent Icon',
    category: 'Residential Lobby & 3D',
    location: 'Bath Island, Clifton',
    year: '2024',
    aspectRatio: '3/4',
    image: '/src/assets/images/siro_project_decent_icon_1797277706503.jpg',
    secondaryImage: '/src/assets/images/siro_project_sove_1797277706386.jpg',
    scope: ['Grand Lobby Design', '3D Architectural Visualization', 'Commissioned for Decent Group', 'Daylight & Stone Study'],
    summary:
      'Grand entrance lobby interior design and architectural 3D visualization for Decent Group.',
    description:
      'Grand entrance lobby interior design and architectural 3D visualization for Decent Group in Bath Island, Clifton. Vertical fluted stone columns, a monolithic travertine concierge desk, and warm bronze portal framing establish an immediate sense of permanence and arrival.',
    materials: [
      'Fluted Cream Limestone Cladding',
      'Monolithic Travertine Concierge Desk',
      'Brushed Bronze Elevator Portals',
      'Indirect Cove Architectural Lighting',
    ],
    dimensions: 'Double-Height Entrance Lobby',
    duration: 'Completed 2024',
    ctaLabel: 'Explore The Decent Icon',
  },
  {
    id: 'proj-4',
    slug: 'siro-raka-installation',
    title: 'Siro × Raka Installation',
    category: 'Bespoke Furniture & Art',
    location: 'Karachi',
    year: '2024',
    aspectRatio: '5/4',
    image: '/src/assets/images/siro_project_raka_install_1797277707148.jpg',
    secondaryImage: '/src/assets/images/siro_craft_featured_1797277707504.jpg',
    scope: ['Sculptural Installation', 'Bent Wood & Steel Joinery', 'Quartz Monolith Base', 'Asymmetric Mirror'],
    summary:
      'A floor-to-ceiling sculptural installation combining bent wood, stainless steel details, quartz stone, and an asymmetric mirror.',
    description:
      'A floor-to-ceiling sculptural installation combining bent wood, stainless steel details, quartz stone, and an asymmetric mirror. Created in dialogue with local craft studios, fluid steam-bent timber ribs rise from a rough-hewn stone plinth to frame an organic mirror sweep.',
    materials: [
      'Steam-Bent Solid Wood Ribs',
      'Brushed Stainless Steel Inlays',
      'Honed Quartz & Natural Stone Plinth',
      'Custom Asymmetric Frameless Mirror',
    ],
    dimensions: 'Floor-to-Ceiling Bespoke Installation',
    duration: 'Completed 2024',
    ctaLabel: 'Discover Installation',
  },
];
