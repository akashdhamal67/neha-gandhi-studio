/**
 * NEHA GANDHI STUDIO — OFFICIAL BRAND PROFILE DATA LAYER
 * --------------------------------------------------------------------------
 * Single source of truth: Brand Profile.pdf (Pages 1–8; Pages 5 & 7 internal).
 * Positioning: Contemporary Indian wear label offering small, curated
 * collections and limited, thoughtful pieces available via Pre-Book / Enquire.
 */

export const STUDIO_INFO = {
  brandName: 'NEHA GANDHI STUDIO',
  tagline: 'Contemporary Indian Wear Label',
  instagramHandle: '@nehagandhistudio',
  instagramUrl: 'https://www.instagram.com/nehagandhistudio/',
  logoSrc: './assets/brand/neha-gandhi-logo.png?v=9',

  hero: {
    kicker: 'Contemporary Indian Wear Label',
    headline: ['MODERN', 'INDIAN', 'LUXURY.'],
    subtitle:
      'Timeless design through a modern perspective—thoughtfully designed pieces that blend modern silhouettes with intricate craftsmanship.',
    media: {
      code: 'HERO-01',
      label: 'Neha Gandhi Studio Campaign Film',
      videoSrc: './assets/hero/hero-campaign.mp4?v=11',
      mobileVideoSrc: null,
    },
  },

  brandPersonality: {
    kicker: 'Brand Personality',
    heading: 'Neha Gandhi Studio',
    paragraphs: [
      'Neha Gandhi Studio is a contemporary Indian wear label that celebrates timeless design through a modern perspective. The studio creates thoughtfully designed pieces that blend modern silhouettes with intricate craftsmanship, drawing inspiration from India’s rich artistic heritage.',
      'Influenced by architecture, art, nature, and tradition, every collection is designed to feel relevant beyond seasons—balancing elegance, versatility, and durability.',
      'At Neha Gandhi Studio, every garment is an expression of detail, individuality, and modern Indian luxury.',
    ],
    positioningStatement:
      'Neha Gandhi Studio is a contemporary Indian wear label creating refined, timeless pieces with an emphasis on thoughtful detailing, elevated craftsmanship, and modern elegance—designed for women who appreciate artistry, individuality, and enduring style.',
    portrait: {
      code: 'STUDIO-01',
      label: 'Neha Gandhi Studio design studio',
      imageSrc: './assets/studio/designer-portrait.jpg?v=20',
    },
    secondaryVisual: {
      code: 'INTRO-01',
      label: 'Thoughtfully detailed contemporary Indian wear',
      imageSrc: './assets/studio/manifesto-visual.jpg?v=9',
    },
  },

  purposeAndVision: {
    kicker: 'Brand Purpose',
    heading: 'Our Purpose & Vision',
    purposeLabel: 'Our Purpose',
    purposeText:
      'To design elevated Indian wear that combines thoughtful detailing, timeless silhouettes, and exceptional craftsmanship, creating pieces that remain relevant for years to come.',
    visionLabel: 'Our Vision',
    visionText:
      'To create contemporary Indian wear that honors craftsmanship while offering a fresh, refined perspective for the modern woman.',
  },

  uspSection: {
    kicker: 'USP',
    heading: 'Why Neha Gandhi Studio',
    lead: 'Every garment is distinguished by carefully considered details and quality construction—designed beyond seasonal trends.',
    items: [
      {
        num: '01',
        title: 'Contemporary Indian Aesthetic',
        description:
          'A balance of traditional influences with modern silhouettes, creating pieces that feel classic yet current.',
      },
      {
        num: '02',
        title: 'Signature Attention to Detail',
        description:
          'Every garment is distinguished by carefully considered details—from surface embellishments and finishing techniques to thoughtful construction.',
      },
      {
        num: '03',
        title: 'Timeless Appeal',
        description:
          'Designed beyond seasonal trends, encouraging longevity in both style and wearability.',
      },
      {
        num: '04',
        title: 'Premium Craftsmanship',
        description:
          'An emphasis on quality construction and refined finishing, ensuring each garment reflects the care invested in its creation.',
      },
      {
        num: '05',
        title: 'Limited, Thoughtful Collections',
        description:
          'Small, curated collections designed with intention rather than volume, giving each piece a sense of exclusivity.',
      },
    ],
    craftMedia: {
      code: 'CRAFT-01',
      label: 'Surface embellishment and refined finishing in the studio',
      imageSrc: './assets/studio/craftsmanship-atelier.jpg?v=23',
    },
  },

  occasions: [
    'Weddings',
    'Festive celebrations',
    'Cocktail events',
    'Destination weddings',
    'Intimate celebrations',
    'Cultural events',
    'Special dinners',
  ],

  brandKeywords: [
    'Contemporary',
    'Refined',
    'Timeless',
    'Elegant',
    'Detailed',
    'Modern Indian',
    'Thoughtful',
  ],

  appointments: {
    kicker: 'Private Appointments & Enquiries',
    heading: 'Pre-Book & Enquire',
    lead: 'Explore our small, curated collections in person or through a scheduled virtual appointment with Neha Gandhi Studio.',
    aspiration:
      'To become a recognized Indian designer label known for its distinctive design language, exceptional craftsmanship, and collections that become lasting favorites in a woman’s wardrobe rather than pieces reserved for a single season.',
    cards: [
      {
        label: 'Studio Appointments',
        value: '[Studio Address Pending Client Confirmation]',
        note: 'Private styling & viewing by appointment',
      },
      {
        label: 'Instagram',
        value: '@nehagandhistudio',
        href: 'https://www.instagram.com/nehagandhistudio/',
        note: 'Official label profile & latest releases',
      },
      {
        label: 'Direct Email',
        value: '[Official Studio Email Pending]',
        note: 'Collection & styling enquiries',
      },
      {
        label: 'WhatsApp / Telephone',
        value: '[Official Appointment Number Pending]',
        note: 'Pre-book & appointment scheduling',
      },
    ],
  },
};

export const COLLECTIONS = [
  {
    id: 'weddings-celebrations',
    slug: 'weddings-celebrations',
    indexLabel: 'COLLECTION 01',
    title: 'Weddings & Destination Celebrations',
    subtitle: 'Elevated occasion wear blending traditional influences with modern silhouettes for weddings and intimate ceremonies.',
    heroStatement: 'Designed to feel relevant beyond seasons—balancing elegance, versatility, and durability.',
    philosophy:
      'Drawing inspiration from India’s rich artistic heritage, these thoughtfully designed pieces pair signature surface embellishments with refined finishing for weddings and destination celebrations.',
    nextCollectionSlug: 'festive-cultural',
    nextCollectionTitle: 'Festive & Cultural Edit',
    coverMedia: {
      code: 'COL-01',
      label: 'Weddings & Destination Celebrations lookbook portrait',
      imageSrc: './assets/collections/bridal-cover.jpg?v=9',
    },
  },
  {
    id: 'festive-cultural',
    slug: 'festive-cultural',
    indexLabel: 'COLLECTION 02',
    title: 'Festive & Cultural Edit',
    subtitle: 'Statement festive outfits, coordinated sets, and timeless silhouettes crafted for cultural events and celebrations.',
    heroStatement: 'Thoughtful detailing and refined construction crafted for lasting wearability.',
    philosophy:
      'Small, curated festive pieces created with intention rather than volume—balancing traditional artistry with an effortless, modern Indian aesthetic.',
    nextCollectionSlug: 'cocktail-evening',
    nextCollectionTitle: 'Cocktail & Special Dinners',
    coverMedia: {
      code: 'COL-02',
      label: 'Festive & Cultural Edit lookbook portrait',
      imageSrc: './assets/collections/festive-cover.jpg?v=9',
    },
  },
  {
    id: 'cocktail-evening',
    slug: 'cocktail-evening',
    indexLabel: 'COLLECTION 03',
    title: 'Cocktail & Special Dinners',
    subtitle: 'Modern silhouettes, draped ensembles, and refined surface detailing for cocktail events and special dinners.',
    heroStatement: 'A fresh, refined perspective for the modern woman.',
    philosophy:
      'Influenced by architecture, art, and nature, this curated edit pairs understated elegance with considered surface embellishments for modern evening occasions.',
    nextCollectionSlug: 'weddings-celebrations',
    nextCollectionTitle: 'Weddings & Destination Celebrations',
    coverMedia: {
      code: 'COL-03',
      label: 'Cocktail & Special Dinners lookbook portrait',
      imageSrc: './assets/collections/signature-cover.jpg?v=9',
    },
  },
];

export const DESIGNS = [
  {
    id: 'ngs-01',
    slug: 'design-slot-01',
    collectionSlug: 'weddings-celebrations',
    collectionName: 'Weddings & Destination Celebrations',
    name: 'Heritage Crimson Ensemble',
    subtitle: 'Thoughtfully detailed wedding silhouette from our curated collection',
    category: 'Weddings & Destination Celebrations',
    craftSummary: 'Surface embellishments, refined finishing & thoughtful construction',
    story:
      'Blending traditional Indian influences with a balanced, timeless silhouette designed to remain relevant for years to come.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Weddings', 'Destination weddings', 'Intimate celebrations'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      {
        angle: 'Front View',
        code: 'NGS-01-A',
        label: 'Heritage Crimson Ensemble front silhouette',
        imageSrc: './assets/designs/ngs-01-front.jpg?v=9',
      },
      {
        angle: 'Back View',
        code: 'NGS-01-B',
        label: 'Heritage Crimson Ensemble back cut and drape',
        imageSrc: './assets/designs/ngs-01-back.jpg?v=9',
      },
      {
        angle: 'Detail',
        code: 'NGS-01-C',
        label: 'Heritage Crimson Ensemble surface embellishment detail',
        imageSrc: './assets/designs/ngs-01-detail.jpg?v=9',
      },
    ],
    commerce: {
      availabilityMode: 'pre-book-enquiry',
      cartEnabled: false,
      sku: null,
      priceInr: null,
      priceDisplay: 'Limited Collection · Enquire for Availability',
    },
  },
  {
    id: 'ngs-02',
    slug: 'design-slot-02',
    collectionSlug: 'weddings-celebrations',
    collectionName: 'Weddings & Destination Celebrations',
    name: 'Ivory Heritage Ensemble',
    subtitle: 'Refined light-toned occasion silhouette with considered surface work',
    category: 'Weddings & Intimate Celebrations',
    craftSummary: 'Intricate hand-worked surface detailing & refined finishing',
    story:
      'Designed beyond seasonal trends, balancing elegance, versatility, and understated luxury for intimate and destination weddings.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Destination weddings', 'Intimate celebrations', 'Weddings'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      {
        angle: 'Front View',
        code: 'NGS-02-A',
        label: 'Ivory Heritage Ensemble front silhouette',
        imageSrc: './assets/designs/ngs-02-front.jpg?v=9',
      },
      {
        angle: 'Detail',
        code: 'NGS-02-C',
        label: 'Ivory Heritage Ensemble surface embellishment detail',
        imageSrc: './assets/designs/ngs-02-detail.jpg?v=9',
      },
    ],
    commerce: {
      availabilityMode: 'pre-book-enquiry',
      cartEnabled: false,
      sku: null,
      priceInr: null,
      priceDisplay: 'Limited Collection · Enquire for Availability',
    },
  },
  {
    id: 'ngs-03',
    slug: 'design-slot-03',
    collectionSlug: 'festive-cultural',
    collectionName: 'Festive & Cultural Edit',
    name: 'Emerald Kalidar Set',
    subtitle: 'Fluid festive silhouette balancing heritage craft and modern ease',
    category: 'Festive & Cultural Celebrations',
    craftSummary: 'Considered border embellishments & quality construction',
    story:
      'A classic yet current Indian wear silhouette designed with intention for festive celebrations and cultural events.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Festive celebrations', 'Cultural events', 'Intimate celebrations'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      {
        angle: 'Front View',
        code: 'NGS-03-A',
        label: 'Emerald Kalidar Set front silhouette',
        imageSrc: './assets/designs/ngs-03-front.jpg?v=9',
      },
      {
        angle: 'Back View',
        code: 'NGS-03-B',
        label: 'Emerald Kalidar Set back detailing',
        imageSrc: './assets/designs/ngs-03-back.jpg?v=9',
      },
      {
        angle: 'Detail',
        code: 'NGS-03-C',
        label: 'Emerald Kalidar Set finishing detail',
        imageSrc: './assets/designs/ngs-03-detail.jpg?v=9',
      },
    ],
    commerce: {
      availabilityMode: 'pre-book-enquiry',
      cartEnabled: false,
      sku: null,
      priceInr: null,
      priceDisplay: 'Limited Collection · Enquire for Availability',
    },
  },
  {
    id: 'ngs-04',
    slug: 'design-slot-04',
    collectionSlug: 'festive-cultural',
    collectionName: 'Festive & Cultural Edit',
    name: 'Plum Draped Saree Ensemble',
    subtitle: 'Modern Indian draped silhouette for festive evenings and dinners',
    category: 'Festive Celebrations & Special Dinners',
    craftSummary: 'Refined border finishing & structured modern blouse construction',
    story:
      'Thoughtfully constructed for versatility and longevity in a woman’s wardrobe across festive celebrations and special dinners.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Festive celebrations', 'Special dinners', 'Cocktail events'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      {
        angle: 'Front View',
        code: 'NGS-04-A',
        label: 'Plum Draped Saree Ensemble front view',
        imageSrc: './assets/designs/ngs-04-front.jpg?v=9',
      },
      {
        angle: 'Detail',
        code: 'NGS-04-C',
        label: 'Plum Draped Saree Ensemble border detail',
        imageSrc: './assets/designs/ngs-04-detail.jpg?v=9',
      },
    ],
    commerce: {
      availabilityMode: 'pre-book-enquiry',
      cartEnabled: false,
      sku: null,
      priceInr: null,
      priceDisplay: 'Limited Collection · Enquire for Availability',
    },
  },
  {
    id: 'ngs-05',
    slug: 'design-slot-05',
    collectionSlug: 'cocktail-evening',
    collectionName: 'Cocktail & Special Dinners',
    name: 'Architectural Cape Ensemble',
    subtitle: 'Contemporary evening silhouette inspired by architectural line and form',
    category: 'Cocktail Events & Special Dinners',
    craftSummary: 'Geometric surface embellishments & tailored cape construction',
    story:
      'An expression of detail and individuality, combining modern Indian silhouettes with refined evening craftsmanship.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Cocktail events', 'Special dinners', 'Destination weddings'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      {
        angle: 'Front View',
        code: 'NGS-05-A',
        label: 'Architectural Cape Ensemble front view',
        imageSrc: './assets/designs/ngs-05-front.jpg?v=9',
      },
      {
        angle: 'Back View',
        code: 'NGS-05-B',
        label: 'Architectural Cape Ensemble sheer cape back view',
        imageSrc: './assets/designs/ngs-05-back.jpg?v=9',
      },
      {
        angle: 'Detail',
        code: 'NGS-05-C',
        label: 'Architectural Cape Ensemble surface embellishment detail',
        imageSrc: './assets/designs/ngs-05-detail.jpg?v=9',
      },
    ],
    commerce: {
      availabilityMode: 'pre-book-enquiry',
      cartEnabled: false,
      sku: null,
      priceInr: null,
      priceDisplay: 'Limited Collection · Enquire for Availability',
    },
  },
  {
    id: 'ngs-06',
    slug: 'design-slot-06',
    collectionSlug: 'cocktail-evening',
    collectionName: 'Cocktail & Special Dinners',
    name: 'Sculpted Tissue Draped Set',
    subtitle: 'Minimal contemporary silhouette with refined metallic surface detailing',
    category: 'Cocktail Events & Intimate Celebrations',
    craftSummary: 'Hand-embellished bodice & fluid pleated drape construction',
    story:
      'Offering a fresh, refined perspective for the modern woman—balanced in proportion, texture, and understated elegance.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Cocktail events', 'Intimate celebrations', 'Special dinners'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      {
        angle: 'Front View',
        code: 'NGS-06-A',
        label: 'Sculpted Tissue Draped Set front view',
        imageSrc: './assets/designs/ngs-06-front.jpg?v=9',
      },
      {
        angle: 'Detail',
        code: 'NGS-06-C',
        label: 'Sculpted Tissue Draped Set bodice embellishment detail',
        imageSrc: './assets/designs/ngs-06-detail.jpg?v=9',
      },
    ],
    commerce: {
      availabilityMode: 'pre-book-enquiry',
      cartEnabled: false,
      sku: null,
      priceInr: null,
      priceDisplay: 'Limited Collection · Enquire for Availability',
    },
  },
];

export function getCollectionBySlug(slug) {
  return COLLECTIONS.find((c) => c.slug === slug) || COLLECTIONS[0];
}

export function getDesignBySlug(slug) {
  return DESIGNS.find((d) => d.slug === slug) || DESIGNS[0];
}

export function getDesignsByCollection(collectionSlug) {
  return DESIGNS.filter((d) => d.collectionSlug === collectionSlug);
}
