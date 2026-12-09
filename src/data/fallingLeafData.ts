import type { FaqItem, GalleryItem, ServiceItem } from '@/types/landscape'

const IMG_BASE = 'https://img1.wsimg.com/isteam/ip/bf742faf-0de4-4ac0-9dfb-0191a0724c0d'

export const CLIENT_INFO = {
  name: 'Falling Leaf',
  tagline: 'Landscape Maintenance, Design & Installation',
  subtitle: 'Commercial & Residential',
  experienceYears: '25+',
  experienceCopy:
    'Over 25 years creating and maintaining residential and commercial outdoor spaces across Northern Virginia.',
  phone: '703-232-1731',
  phoneHref: 'tel:7032321731',
  email: 'fallingleafva@gmail.com',
  emailHref: 'mailto:fallingleafva@gmail.com',
  region: 'Northern Virginia',
  logoUrl: `${IMG_BASE}/blob.png/:/rs=w:219,h:230,cg:true,m/cr=w:219,h:230/qt=q:100/ll`,
  heroImageUrl: `${IMG_BASE}/Image%201_%20front%20page.jpeg/:/rs=w:1534,m`,
  socials: {
    facebook: 'https://www.facebook.com/FallingLeafVA',
    instagram: 'https://www.instagram.com/fallingleafva',
    tiktok: 'https://www.tiktok.com/@fallingleafva',
  },
} as const

export const SERVICES: ServiceItem[] = [
  {
    slug: 'residential-maintenance',
    title: 'Residential Maintenance',
    shortTitle: 'Residential Care',
    category: 'residential',
    audience: 'Residential',
    tagline: 'Year-round lawn, bed & seasonal property care.',
    description:
      'Crisp turf striping, bed edging, mulching, and seasonal cleanups tailored to your home.',
    image: `${IMG_BASE}/Residential%204%20striped%20grass.PNG/:/rs=w:900,cg:true,m`,
    highlights: [
      'Mowing, edging & turf striping',
      'Bed mulching & shrub pruning',
      'Spring & fall leaf cleanups',
      'Horticultural crew on site',
    ],
    options: [
      {
        id: 'seasonal-plan',
        label: 'Seasonal Maintenance',
        description: 'Recurring mowing & bed upkeep',
      },
      {
        id: 'mulch-cleanup',
        label: 'Mulch & Cleanup',
        description: 'Fresh mulch, pruning & debris removal',
      },
      {
        id: 'full-refresh',
        label: 'Full Property Refresh',
        description: 'Complete turf & bed upgrade',
      },
    ],
  },
  {
    slug: 'commercial-maintenance',
    title: 'Commercial Maintenance',
    shortTitle: 'Commercial Care',
    category: 'commercial',
    audience: 'Commercial',
    tagline: 'Reliable grounds care for commercial properties.',
    description:
      'Scheduled maintenance and installation for business campuses, playgrounds, and community entries.',
    image: `${IMG_BASE}/Commercial%20Blue%20Valley.PNG/:/rs=w:900,cg:true,m`,
    highlights: [
      'Commercial & HOA grounds care',
      'Playground & common-area upkeep',
      'Entrance bed color rotations',
      'Licensed & insured crews',
    ],
    options: [
      {
        id: 'ongoing-grounds',
        label: 'Grounds Contract',
        description: 'Weekly or bi-weekly site care',
      },
      {
        id: 'entrance-upgrade',
        label: 'Entrance Planting',
        description: 'High-impact business entry beds',
      },
      {
        id: 'tree-site-prep',
        label: 'Tree & Site Cleanup',
        description: 'Bobcat work & canopy trimming',
      },
    ],
  },
  {
    slug: 'landscape-design',
    title: 'Landscape Design & Install',
    shortTitle: 'Landscape Design',
    category: 'design',
    audience: 'Residential & Commercial',
    tagline: 'Native & non-native plants built for local ecology.',
    description:
      'Balanced, four-season planting plans blending hardy native species with curated ornamentals.',
    image: `${IMG_BASE}/Landscape%201.PNG/:/rs=w:900,cg:true,m`,
    highlights: [
      'Native & non-native plant mix',
      'Four-season color & texture',
      'Foundation & privacy plantings',
      'Full soil-to-plant installation',
    ],
    options: [
      {
        id: 'front-curb',
        label: 'Front Curb Appeal',
        description: 'Entryway beds & specimen trees',
      },
      {
        id: 'native-blend',
        label: 'Native & Pollinator Mix',
        description: 'Eco-adapted local perennials',
      },
      {
        id: 'full-property',
        label: 'Full Property Design',
        description: 'Master plan & installation',
      },
    ],
  },
  {
    slug: 'hardscapes',
    title: 'Hardscapes & Stonework',
    shortTitle: 'Hardscapes',
    category: 'design',
    audience: 'Residential & Commercial',
    tagline: 'Custom stone retaining walls & walkways.',
    description:
      'Durable stonework crafted with trusted local specialists for larger structural builds.',
    image: `${IMG_BASE}/Stone%20retaining%20wall.PNG/:/rs=w:900,cg:true,m`,
    highlights: [
      'Natural stone retaining walls',
      'Front walkways & garden paths',
      'Clean bed & stone transitions',
      'Certified partner network',
    ],
    options: [
      {
        id: 'retaining-wall',
        label: 'Stone Retaining Wall',
        description: 'Grade support & terraced beds',
      },
      {
        id: 'walkway-entry',
        label: 'Walkway & Entry Path',
        description: 'Stone or paver front paths',
      },
      {
        id: 'hardscape-softscape',
        label: 'Stone + Planting Bundle',
        description: 'Hardscape with surrounding beds',
      },
    ],
  },
  {
    slug: 'uplighting',
    title: 'Outdoor Uplighting',
    shortTitle: 'Uplighting',
    category: 'design',
    audience: 'Residential & Commercial',
    tagline: 'Warm architectural & tree accent lighting.',
    description:
      'Low-profile evening lighting that highlights facades, specimen trees, and stone walkways.',
    image: `${IMG_BASE}/Uplighting%20before%20and%20after.PNG/:/rs=w:900,cg:true,m`,
    highlights: [
      'Facade & tree uplighting',
      'Walkway & entry illumination',
      'Discreet bed-tucked fixtures',
      'Instant nighttime curb appeal',
    ],
    options: [
      {
        id: 'tree-facade',
        label: 'Tree & Facade Uplighting',
        description: 'Accent home lines & canopy trees',
      },
      {
        id: 'walkway-accent',
        label: 'Walkway Lighting',
        description: 'Subtle path & step illumination',
      },
      {
        id: 'full-evening',
        label: 'Full Property Lighting',
        description: 'Front & backyard lighting plan',
      },
    ],
  },
  {
    slug: 'enhancement-services',
    title: 'Enhancement Consultations',
    shortTitle: 'Enhancements',
    category: 'residential',
    audience: 'Residential & Commercial',
    tagline: 'On-site walkthrough & phased upgrade plan.',
    description:
      'Ask questions, review yard potential, and build a clear roadmap for seasonal upgrades.',
    image: `${IMG_BASE}/Residential%20front%20walk.PNG/:/rs=w:900,cg:true,m`,
    highlights: [
      '1-on-1 yard walkthrough',
      'Measurement & photo review',
      'Seasonal upgrade options',
      'Phased action roadmap',
    ],
    options: [
      {
        id: 'onsite-consult',
        label: 'Landscape Consultation',
        description: 'Walkthrough, Q&A & upgrade plan',
      },
      {
        id: 'seasonal-color',
        label: 'Seasonal Planters',
        description: 'Potted flowers & entry refreshes',
      },
      {
        id: 'phased-upgrade',
        label: 'Phased Yard Upgrade',
        description: 'Multi-season improvement plan',
      },
    ],
  },
]

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'res-front-walk',
    title: 'Residential Front Walk',
    category: 'residential',
    categoryLabel: 'Residential',
    image: `${IMG_BASE}/Residential%20front%20walk.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Edged front walkway with fresh mulch & foundation beds.',
    relatedServiceSlug: 'residential-maintenance',
  },
  {
    id: 'res-striped-grass',
    title: 'Precision Striped Lawn',
    category: 'residential',
    categoryLabel: 'Residential',
    image: `${IMG_BASE}/Residential%204%20striped%20grass.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Crisp turf striping & manicured residential lawn care.',
    relatedServiceSlug: 'residential-maintenance',
  },
  {
    id: 'res-spiral-trees',
    title: 'Formal Spiral Topiaries',
    category: 'residential',
    categoryLabel: 'Residential',
    image: `${IMG_BASE}/Residential%20spiral%20trees.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Sculpted entryway evergreens with clean stone borders.',
    relatedServiceSlug: 'enhancement-services',
  },
  {
    id: 'res-driveway',
    title: 'Tree-Lined Driveway',
    category: 'residential',
    categoryLabel: 'Residential',
    image: `${IMG_BASE}/Residential%20tree%20lined%20driveway.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Driveway tree corridor with mulched rings & turf.',
    relatedServiceSlug: 'landscape-design',
  },
  {
    id: 'res-mulch-cleanup',
    title: 'Mulch & Bed Cleanup',
    category: 'residential',
    categoryLabel: 'Residential',
    image: `${IMG_BASE}/Residential%20mulch%20and%20clean%20up.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Fresh hardwood mulch & sharp seasonal bed edging.',
    relatedServiceSlug: 'residential-maintenance',
  },
  {
    id: 'res-walkway',
    title: 'Garden Walkway',
    category: 'residential',
    categoryLabel: 'Residential',
    image: `${IMG_BASE}/Residential%20walkway.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Garden path bordered by low-maintenance perennials.',
    relatedServiceSlug: 'hardscapes',
  },
  {
    id: 'res-potted-flower',
    title: 'Seasonal Potted Accents',
    category: 'residential',
    categoryLabel: 'Residential',
    image: `${IMG_BASE}/Residential%202%20potted%20flower.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Vibrant seasonal planters & front-entry blooms.',
    relatedServiceSlug: 'enhancement-services',
  },
  {
    id: 'res-glenn',
    title: 'Glenn Residence',
    category: 'residential',
    categoryLabel: 'Residential',
    image: `${IMG_BASE}/Glenn%20Residence.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Full residential maintenance & ornamental beds.',
    relatedServiceSlug: 'residential-maintenance',
  },
  {
    id: 'com-blue-valley',
    title: 'Blue Valley Commercial',
    category: 'commercial',
    categoryLabel: 'Commercial',
    image: `${IMG_BASE}/Commercial%20Blue%20Valley.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Commercial entrance turf & seasonal bed care.',
    relatedServiceSlug: 'commercial-maintenance',
  },
  {
    id: 'com-playground',
    title: 'Commercial Playground',
    category: 'commercial',
    categoryLabel: 'Commercial',
    image: `${IMG_BASE}/Commercial%20playground.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Well-maintained recreation grounds & perimeter beds.',
    relatedServiceSlug: 'commercial-maintenance',
  },
  {
    id: 'com-brooksfield',
    title: 'Brooksfield Playground',
    category: 'commercial',
    categoryLabel: 'Commercial',
    image: `${IMG_BASE}/Brooksfield%20playground.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Community play-area upkeep & mulched safety zones.',
    relatedServiceSlug: 'commercial-maintenance',
  },
  {
    id: 'com-bobcat',
    title: 'Bobcat & Tree Trimming',
    category: 'commercial',
    categoryLabel: 'Commercial',
    image: `${IMG_BASE}/Bobcat%20tree%20trimming.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Canopy trimming & commercial site preparation.',
    relatedServiceSlug: 'commercial-maintenance',
  },
  {
    id: 'des-uplighting',
    title: 'Uplighting Before & After',
    category: 'design',
    categoryLabel: 'Design & Uplighting',
    image: `${IMG_BASE}/Uplighting%20before%20and%20after.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Architectural uplighting for facade & mature trees.',
    relatedServiceSlug: 'uplighting',
  },
  {
    id: 'des-retaining-wall',
    title: 'Stone Retaining Wall',
    category: 'design',
    categoryLabel: 'Design & Uplighting',
    image: `${IMG_BASE}/Stone%20retaining%20wall.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Natural stone retaining wall for grade & structure.',
    relatedServiceSlug: 'hardscapes',
  },
  {
    id: 'des-landscape-1',
    title: 'Native & Ornamental Mix',
    category: 'design',
    categoryLabel: 'Design & Uplighting',
    image: `${IMG_BASE}/Landscape%201.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Layered native & non-native species for all seasons.',
    relatedServiceSlug: 'landscape-design',
  },
  {
    id: 'des-landscape-2',
    title: 'Curated Bed Install',
    category: 'design',
    categoryLabel: 'Design & Uplighting',
    image: `${IMG_BASE}/Landscape%202.PNG/:/rs=w:900,cg:true,m`,
    caption: 'Custom planting tailored to Northern Virginia ecology.',
    relatedServiceSlug: 'landscape-design',
  },
]

export const FAQS: FaqItem[] = [
  {
    id: 'faq-team',
    question: 'Who will work on my landscape?',
    answer:
      'Experienced crew members with horticultural backgrounds who know your property’s needs.',
  },
  {
    id: 'faq-licensed',
    question: 'Are you insured and licensed?',
    answer:
      'Yes—fully licensed and insured, with trusted partner specialists for large construction.',
  },
  {
    id: 'faq-landscaping',
    question: 'What kind of landscaping do you do?',
    answer:
      'All landscape services, specializing in mixing native and non-native plants for local ecology.',
  },
]
