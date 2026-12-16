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
      videoSrc: './assets/hero/hero-campaign.mp4?v=49',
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
      label: 'Neha Gandhi Studio royal blue hand-embroidered editorial portrait',
      imageSrc: './assets/studio/designer-portrait.jpg?v=40',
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
      label: 'Gold floral and peacock zardozi embroidery on deep royal blue skirt',
      imageSrc: './assets/studio/craftsmanship-atelier.jpg?v=40',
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
      label: 'Weddings & Destination Celebrations heritage veil portrait',
      imageSrc: './assets/collections/bridal-cover.jpg?v=40',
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
      label: 'Festive & Cultural Edit courtyard marigold editorial',
      imageSrc: './assets/collections/festive-cover.jpg?v=40',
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
      label: 'Cocktail & Special Dinners mirror portrait editorial',
      imageSrc: './assets/collections/signature-cover.jpg?v=40',
    },
  },
];

export const DESIGNS = [
  {
    id: 'ngs-01',
    slug: 'design-slot-01',
    video: 'https://drive.google.com/file/d/1Uh1iZRMO7VFLWuLbkTazLh0FFYulz9o6/preview',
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
        imageSrc: './assets/designs/ngs-01-front.jpg?v=40',
      },
      {
        angle: 'Side Drape',
        code: 'NGS-01-B',
        label: 'Heritage Crimson Ensemble side drape silhouette',
        imageSrc: './assets/designs/ngs-01-side.jpg?v=40',
      },
      {
        angle: 'Back View',
        code: 'NGS-01-C',
        label: 'Heritage Crimson Ensemble back neckline and embellished dupatta trail',
        imageSrc: './assets/designs/ngs-01-back.jpg?v=40',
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
    video: 'https://drive.google.com/file/d/1v7qGRcIl680_IJYUKHgenwOYK3ygnRBD/preview',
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
        imageSrc: './assets/designs/ngs-02-front.jpg?v=40',
      },
      {
        angle: 'Dupatta Drape',
        code: 'NGS-02-B',
        label: 'Ivory Heritage Ensemble draped dupatta look',
        imageSrc: './assets/designs/ngs-02-drape.jpg?v=40',
      },
      {
        angle: 'Side Profile',
        code: 'NGS-02-C',
        label: 'Ivory Heritage Ensemble side silhouette and border',
        imageSrc: './assets/designs/ngs-02-side.jpg?v=40',
      },
      {
        angle: 'Back View',
        code: 'NGS-02-D',
        label: 'Ivory Heritage Ensemble back tie detailing',
        imageSrc: './assets/designs/ngs-02-back.jpg?v=40',
      },
      {
        angle: 'Flair Movement',
        code: 'NGS-02-E',
        label: 'Ivory Heritage Ensemble skirt flair and dupatta movement',
        imageSrc: './assets/designs/ngs-02-flair.jpg?v=40',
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
    video: 'https://drive.google.com/file/d/1h2pveABI623RN3oPpU2M_KcLP4Zchohj/preview',
    collectionSlug: 'festive-cultural',
    collectionName: 'Festive & Cultural Edit',
    name: 'Mustard Gold Anarkali Set',
    subtitle: 'Sunlit festive embroidered anarkali silhouette paired with fluid trousers and dupatta',
    category: 'Festive & Cultural Celebrations',
    craftSummary: 'All-over tonal embroidery, keyhole back detailing & scalloped dupatta',
    story:
      'A classic yet current Indian wear silhouette designed with intention for daytime festive celebrations and cultural events.',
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
        label: 'Mustard Gold Anarkali Set front silhouette',
        imageSrc: './assets/designs/ngs-03-front.jpg?v=40',
      },
      {
        angle: 'Side Profile',
        code: 'NGS-03-B',
        label: 'Mustard Gold Anarkali Set side profile and flare',
        imageSrc: './assets/designs/ngs-03-side.jpg?v=40',
      },
      {
        angle: 'Back View',
        code: 'NGS-03-C',
        label: 'Mustard Gold Anarkali Set keyhole back detailing',
        imageSrc: './assets/designs/ngs-03-back.jpg?v=40',
      },
      {
        angle: 'Dupatta Drape',
        code: 'NGS-03-D',
        label: 'Mustard Gold Anarkali Set dupatta styling',
        imageSrc: './assets/designs/ngs-03-drape.jpg?v=40',
      },
      {
        angle: 'Flair Detail',
        code: 'NGS-03-E',
        label: 'Mustard Gold Anarkali Set embroidered kalidar flare',
        imageSrc: './assets/designs/ngs-03-flair.jpg?v=40',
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
    video: 'https://drive.google.com/file/d/1ObRt_3ySTHKdDiRMkQlzYYT6OsdQqh2t/preview',
    collectionSlug: 'festive-cultural',
    collectionName: 'Festive & Cultural Edit',
    name: 'Plum Zari Lehenga Set',
    subtitle: 'Rich plum lehenga featuring gold chevron embroidery and scalloped dupatta border',
    category: 'Festive Celebrations & Special Dinners',
    craftSummary: 'Geometric zari embroidery, scalloped border & tailored choli construction',
    story:
      'Thoughtfully constructed for versatility and longevity in a woman’s wardrobe across festive celebrations and evening festivities.',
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
        label: 'Plum Zari Lehenga Set front silhouette',
        imageSrc: './assets/designs/ngs-04-front.jpg?v=40',
      },
      {
        angle: 'Bodice Detail',
        code: 'NGS-04-B',
        label: 'Plum Zari Lehenga Set neckline and skirt chevron detailing',
        imageSrc: './assets/designs/ngs-04-detail.jpg?v=40',
      },
      {
        angle: 'Side Drape',
        code: 'NGS-04-C',
        label: 'Plum Zari Lehenga Set side drape silhouette',
        imageSrc: './assets/designs/ngs-04-side.jpg?v=40',
      },
      {
        angle: 'Back View',
        code: 'NGS-04-D',
        label: 'Plum Zari Lehenga Set back choli and border',
        imageSrc: './assets/designs/ngs-04-back.jpg?v=40',
      },
      {
        angle: 'Dupatta Spread',
        code: 'NGS-04-E',
        label: 'Plum Zari Lehenga Set scalloped dupatta spread',
        imageSrc: './assets/designs/ngs-04-drape.jpg?v=40',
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
    video: 'https://drive.google.com/file/d/1VfXhl0ozQ2hKCIWQqnIYZJpi-JgrdX45/preview',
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
        label: 'Architectural Cape Ensemble front silhouette',
        imageSrc: './assets/designs/ngs-05-front.jpg?v=40',
      },
      {
        angle: 'Side Profile',
        code: 'NGS-05-B',
        label: 'Architectural Cape Ensemble side silhouette',
        imageSrc: './assets/designs/ngs-05-side.jpg?v=40',
      },
      {
        angle: 'Back View',
        code: 'NGS-05-C',
        label: 'Architectural Cape Ensemble sheer embellished back cape',
        imageSrc: './assets/designs/ngs-05-back.jpg?v=40',
      },
      {
        angle: 'Three-Quarter',
        code: 'NGS-05-D',
        label: 'Architectural Cape Ensemble three-quarter drape',
        imageSrc: './assets/designs/ngs-05-drape.jpg?v=40',
      },
      {
        angle: 'Cape Flare',
        code: 'NGS-05-E',
        label: 'Architectural Cape Ensemble sheer cape movement',
        imageSrc: './assets/designs/ngs-05-flare.jpg?v=40',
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
    video: 'https://drive.google.com/file/d/1br4WEsPmmVX8mVZY9S1hj27vQ_QRxryD/preview',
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
        label: 'Sculpted Tissue Draped Set front silhouette',
        imageSrc: './assets/designs/ngs-06-front.jpg?v=40',
      },
      {
        angle: 'Side Profile',
        code: 'NGS-06-B',
        label: 'Sculpted Tissue Draped Set side profile',
        imageSrc: './assets/designs/ngs-06-side.jpg?v=40',
      },
      {
        angle: 'Back View',
        code: 'NGS-06-C',
        label: 'Sculpted Tissue Draped Set back embellishment detail',
        imageSrc: './assets/designs/ngs-06-back.jpg?v=40',
      },
      {
        angle: 'Flair Detail',
        code: 'NGS-06-D',
        label: 'Sculpted Tissue Draped Set skirt flair and texture',
        imageSrc: './assets/designs/ngs-06-flair.jpg?v=40',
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
    slug: 'design-slot-07',
    video: 'https://drive.google.com/file/d/10Gc3DGMbjjHytce1PaPPzMypM9SvJdfM/preview',
    collectionSlug: 'festive-cultural',
    collectionName: 'Festive & Cultural Edit',
    name: 'Cobalt Blue Embroidered Lehenga Set',
    subtitle: 'Vibrant cobalt lehenga with delicate silver buttis and a scalloped floral border',
    category: 'Festive Celebrations & Special Dinners',
    craftSummary: 'Silver-toned floral border embroidery, scattered buttis & tailored choli',
    story:
      'Designed for joyful festive gatherings, pairing a rich cobalt silhouette with refined silver-toned handwork and graceful movement.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Festive celebrations', 'Sangeet & Mehendi', 'Special dinners'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      {
        angle: 'Front View',
        code: 'NGS-07-A',
        label: 'Cobalt Blue Embroidered Lehenga Set front silhouette',
        imageSrc: './assets/designs/ngs-07-front.jpg?v=40',
      },
      {
        angle: 'Side Profile',
        code: 'NGS-07-B',
        label: 'Cobalt Blue Embroidered Lehenga Set side profile',
        imageSrc: './assets/designs/ngs-07-side.jpg?v=40',
      },
      {
        angle: 'Back View',
        code: 'NGS-07-C',
        label: 'Cobalt Blue Embroidered Lehenga Set back view',
        imageSrc: './assets/designs/ngs-07-back.jpg?v=40',
      },
      {
        angle: 'Bodice Detail',
        code: 'NGS-07-D',
        label: 'Cobalt Blue Embroidered Lehenga Set bodice detail',
        imageSrc: './assets/designs/ngs-07-bodice.jpg?v=40',
      },
      {
        angle: 'Flair Detail',
        code: 'NGS-07-E',
        label: 'Cobalt Blue Embroidered Lehenga Set flair detail',
        imageSrc: './assets/designs/ngs-07-flair.jpg?v=40',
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
    slug: 'design-slot-08',
    video: 'https://drive.google.com/file/d/1OM51X2p8ZPre4xEKhaaq3KZJ2EH11ItE/preview',
    collectionSlug: 'festive-cultural',
    collectionName: 'Festive & Cultural Edit',
    name: 'Magenta Gold-Embroidered Gharara Set',
    subtitle: 'Vibrant magenta short kurti with gold geometric handwork and flared gharara',
    category: 'Festive Celebrations & Special Dinners',
    craftSummary: 'Gold geometric embroidery, scalloped hem & butti-sprinkled dupatta',
    story:
      'Designed for lively festive celebrations, pairing a richly detailed short kurti with fluid gharara volume and effortless grace.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Festive celebrations', 'Sangeet & Mehendi', 'Special dinners'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      {
        angle: 'Front View',
        code: 'NGS-08-A',
        label: 'Magenta Gold-Embroidered Gharara Set front silhouette',
        imageSrc: './assets/designs/ngs-08-front.jpg?v=40',
      },
      {
        angle: 'Side Profile',
        code: 'NGS-08-B',
        label: 'Magenta Gold-Embroidered Gharara Set side profile',
        imageSrc: './assets/designs/ngs-08-side.jpg?v=40',
      },
      {
        angle: 'Back View',
        code: 'NGS-08-C',
        label: 'Magenta Gold-Embroidered Gharara Set back view',
        imageSrc: './assets/designs/ngs-08-back.jpg?v=40',
      },
      {
        angle: 'Bodice Detail',
        code: 'NGS-08-D',
        label: 'Magenta Gold-Embroidered Gharara Set bodice detail',
        imageSrc: './assets/designs/ngs-08-bodice.jpg?v=40',
      },
      {
        angle: 'Dupatta Drape',
        code: 'NGS-08-E',
        label: 'Magenta Gold-Embroidered Gharara Set dupatta drape',
        imageSrc: './assets/designs/ngs-08-dupatta.jpg?v=40',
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
    slug: 'design-slot-09',
    video: 'https://drive.google.com/file/d/19Bw6FJdToTmzp8vWhU3SqHB1oIqMk6tH/preview',
    collectionSlug: 'weddings-celebrations',
    collectionName: 'Weddings & Destination Celebrations',
    name: 'Tangerine & Rose Pink Lehenga Set',
    subtitle: 'Draped tangerine choli paired with a rose-pink floral embroidered lehenga',
    category: 'Weddings & Destination Celebrations',
    craftSummary: 'Draped sweetheart bodice, embroidered straps & scalloped floral skirt',
    story:
      'Designed for sunlit wedding celebrations, balancing a vibrant tangerine bodice with a finely embroidered rose-pink lehenga and delicate dupatta.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Weddings', 'Sangeet & Mehendi', 'Destination celebrations'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      {
        angle: 'Front View',
        code: 'NGS-09-A',
        label: 'Tangerine & Rose Pink Lehenga Set front silhouette',
        imageSrc: './assets/designs/ngs-09-front.jpg?v=40',
      },
      {
        angle: 'Bodice Detail',
        code: 'NGS-09-B',
        label: 'Tangerine & Rose Pink Lehenga Set bodice detail',
        imageSrc: './assets/designs/ngs-09-bodice.jpg?v=40',
      },
      {
        angle: 'Side Profile',
        code: 'NGS-09-C',
        label: 'Tangerine & Rose Pink Lehenga Set side profile',
        imageSrc: './assets/designs/ngs-09-side.jpg?v=40',
      },
      {
        angle: 'Back View',
        code: 'NGS-09-D',
        label: 'Tangerine & Rose Pink Lehenga Set back view',
        imageSrc: './assets/designs/ngs-09-back.jpg?v=40',
      },
      {
        angle: 'Flair Detail',
        code: 'NGS-09-E',
        label: 'Tangerine & Rose Pink Lehenga Set flair detail',
        imageSrc: './assets/designs/ngs-09-flair.jpg?v=40',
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
    slug: 'design-slot-10',
    video: 'https://drive.google.com/file/d/1ymjwG_LpJaIyaphPe-BTVNFwkMCkAkXy/preview',
    collectionSlug: 'weddings-celebrations',
    collectionName: 'Weddings & Destination Celebrations',
    name: 'Rose Pink & Ivory Floral Lehenga Set',
    subtitle: 'Sleeveless rose-pink choli paired with an ivory floral-embroidered lehenga',
    category: 'Weddings & Destination Celebrations',
    craftSummary: 'Pastel & gold floral sequin embroidery, tailored choli & embroidered dupatta',
    story:
      'Designed for refined daytime and destination celebrations, pairing an ivory floral skirt with a classic rose-pink bodice and delicate handwork.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Weddings', 'Destination weddings', 'Daytime celebrations'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      {
        angle: 'Front View',
        code: 'NGS-10-A',
        label: 'Rose Pink & Ivory Floral Lehenga Set front silhouette',
        imageSrc: './assets/designs/ngs-10-front.jpg?v=40',
      },
      {
        angle: 'Bodice Detail',
        code: 'NGS-10-B',
        label: 'Rose Pink & Ivory Floral Lehenga Set bodice detail',
        imageSrc: './assets/designs/ngs-10-bodice.jpg?v=40',
      },
      {
        angle: 'Side Profile',
        code: 'NGS-10-C',
        label: 'Rose Pink & Ivory Floral Lehenga Set side profile',
        imageSrc: './assets/designs/ngs-10-side.jpg?v=40',
      },
      {
        angle: 'Back View',
        code: 'NGS-10-D',
        label: 'Rose Pink & Ivory Floral Lehenga Set back view',
        imageSrc: './assets/designs/ngs-10-back.jpg?v=40',
      },
      {
        angle: 'Flair Detail',
        code: 'NGS-10-E',
        label: 'Rose Pink & Ivory Floral Lehenga Set flair detail',
        imageSrc: './assets/designs/ngs-10-flair.jpg?v=40',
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
    slug: 'design-slot-11',
    video: 'https://drive.google.com/file/d/1WNHLFLVXEKbMiijwmaSEsgc093UJG-sa/preview',
    collectionSlug: 'weddings-celebrations',
    collectionName: 'Weddings & Destination Celebrations',
    name: 'Blush Pink Embroidered Lehenga Set',
    subtitle: 'Soft blush lehenga with pastel floral handwork and a scalloped choli',
    category: 'Weddings & Destination Celebrations',
    craftSummary: 'Pastel sequin & floral embroidery, scalloped choli & sheer dupatta',
    story:
      'Crafted for romantic daytime ceremonies and destination receptions, pairing delicate pastel embroidery with an effortlessly fluid silhouette.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Weddings', 'Destination weddings', 'Daytime celebrations'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      {
        angle: 'Front View',
        code: 'NGS-11-A',
        label: 'Blush Pink Embroidered Lehenga Set front silhouette',
        imageSrc: './assets/designs/ngs-11-front.jpg?v=40',
      },
      {
        angle: 'Bodice Detail',
        code: 'NGS-11-B',
        label: 'Blush Pink Embroidered Lehenga Set bodice detail',
        imageSrc: './assets/designs/ngs-11-bodice.jpg?v=40',
      },
      {
        angle: 'Dupatta Drape',
        code: 'NGS-11-C',
        label: 'Blush Pink Embroidered Lehenga Set dupatta drape',
        imageSrc: './assets/designs/ngs-11-dupatta.jpg?v=40',
      },
      {
        angle: 'Back View',
        code: 'NGS-11-D',
        label: 'Blush Pink Embroidered Lehenga Set back view',
        imageSrc: './assets/designs/ngs-11-back.jpg?v=40',
      },
      {
        angle: 'Flair Detail',
        code: 'NGS-11-E',
        label: 'Blush Pink Embroidered Lehenga Set flair detail',
        imageSrc: './assets/designs/ngs-11-flair.jpg?v=40',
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
    slug: 'design-slot-12',
    video: 'https://drive.google.com/file/d/1D795LUqH0hflVP9fzjzoXGqlu9S-RtZJ/preview',
    collectionSlug: 'festive-cultural',
    collectionName: 'Festive & Cultural Edit',
    name: 'Rust Vermilion Embroidered Kurta Set',
    subtitle: 'Full-sleeve vermilion kurta with floral embroidery and scalloped dupatta',
    category: 'Festive Celebrations & Special Dinners',
    craftSummary: 'Floral vine embroidery, scalloped hemline & tailored straight trousers',
    story:
      'A refined festive silhouette in rich vermilion, balancing classic full-sleeve tailoring with intricate floral handwork and fluid movement.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Festive celebrations', 'Intimate ceremonies', 'Special dinners'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      {
        angle: 'Front View',
        code: 'NGS-12-A',
        label: 'Rust Vermilion Embroidered Kurta Set front silhouette',
        imageSrc: './assets/designs/ngs-12-front.jpg?v=40',
      },
      {
        angle: 'Dupatta Drape',
        code: 'NGS-12-B',
        label: 'Rust Vermilion Embroidered Kurta Set dupatta drape',
        imageSrc: './assets/designs/ngs-12-dupatta.jpg?v=40',
      },
      {
        angle: 'Side Profile',
        code: 'NGS-12-C',
        label: 'Rust Vermilion Embroidered Kurta Set side profile',
        imageSrc: './assets/designs/ngs-12-side.jpg?v=40',
      },
      {
        angle: 'Back View',
        code: 'NGS-12-D',
        label: 'Rust Vermilion Embroidered Kurta Set back view',
        imageSrc: './assets/designs/ngs-12-back.jpg?v=40',
      },
      {
        angle: 'Flair Detail',
        code: 'NGS-12-E',
        label: 'Rust Vermilion Embroidered Kurta Set flair detail',
        imageSrc: './assets/designs/ngs-12-flair.jpg?v=40',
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
    slug: 'design-slot-13',
    video: 'https://drive.google.com/file/d/1gftKvUXf5kSqTH9hgOH3AHs64WuAzJ9i/preview',
    collectionSlug: 'festive-cultural',
    collectionName: 'Festive & Cultural Edit',
    name: 'Deep Plum Anarkali Set',
    subtitle: 'Flowing deep plum Anarkali with scattered gold buttis and scalloped dupatta',
    category: 'Festive Celebrations & Special Dinners',
    craftSummary: 'Scattered gold buttis, flared Anarkali silhouette & scalloped dupatta',
    story:
      'An understated evening Anarkali in deep plum, crafted for graceful movement and timeless festive elegance.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Festive celebrations', 'Intimate ceremonies', 'Special dinners'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      { angle: 'Front View', code: 'NGS-13-A', label: 'Deep Plum Anarkali Set front silhouette', imageSrc: './assets/designs/ngs-13-front.jpg?v=40' },
      { angle: 'Flair Detail', code: 'NGS-13-B', label: 'Deep Plum Anarkali Set flair detail', imageSrc: './assets/designs/ngs-13-angle1.jpg?v=40' },
      { angle: 'Side Profile', code: 'NGS-13-C', label: 'Deep Plum Anarkali Set side profile', imageSrc: './assets/designs/ngs-13-side.jpg?v=40' },
      { angle: 'Back View', code: 'NGS-13-D', label: 'Deep Plum Anarkali Set back view', imageSrc: './assets/designs/ngs-13-back.jpg?v=40' },
      { angle: 'Dupatta Drape', code: 'NGS-13-E', label: 'Deep Plum Anarkali Set dupatta drape', imageSrc: './assets/designs/ngs-13-dupatta.jpg?v=40' },
    ],
    commerce: { availabilityMode: 'pre-book-enquiry', cartEnabled: false, sku: null, priceInr: null, priceDisplay: 'Limited Collection · Enquire for Availability' },
  },
  {
    slug: 'design-slot-14',
    video: 'https://drive.google.com/file/d/1isijDAt6SUWaRl_kd2pPudZLgDzmoPpU/preview',
    collectionSlug: 'festive-cultural',
    collectionName: 'Festive & Cultural Edit',
    name: 'Burnt Terracotta Sharara Set',
    subtitle: 'Sweetheart-neck terracotta kurti with floral embroidery and flared sharara',
    category: 'Festive Celebrations & Special Dinners',
    craftSummary: 'Floral handwork, sweetheart neckline & fluid flared sharara',
    story:
      'Designed in warm terracotta with delicate floral motifs, pairing structured tailoring with effortless sharara volume.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Festive celebrations', 'Sangeet & Mehendi', 'Special dinners'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      { angle: 'Front View', code: 'NGS-14-A', label: 'Burnt Terracotta Sharara Set front silhouette', imageSrc: './assets/designs/ngs-14-front.jpg?v=40' },
      { angle: 'Bodice Detail', code: 'NGS-14-B', label: 'Burnt Terracotta Sharara Set bodice detail', imageSrc: './assets/designs/ngs-14-angle1.jpg?v=40' },
      { angle: 'Side Profile', code: 'NGS-14-C', label: 'Burnt Terracotta Sharara Set side profile', imageSrc: './assets/designs/ngs-14-side.jpg?v=40' },
      { angle: 'Back View', code: 'NGS-14-D', label: 'Burnt Terracotta Sharara Set back view', imageSrc: './assets/designs/ngs-14-back.jpg?v=40' },
      { angle: 'Dupatta Drape', code: 'NGS-14-E', label: 'Burnt Terracotta Sharara Set dupatta drape', imageSrc: './assets/designs/ngs-14-dupatta.jpg?v=40' },
    ],
    commerce: { availabilityMode: 'pre-book-enquiry', cartEnabled: false, sku: null, priceInr: null, priceDisplay: 'Limited Collection · Enquire for Availability' },
  },
  {
    slug: 'design-slot-15',
    video: 'https://drive.google.com/file/d/12nrU-IU_4sdoPr8m5akSf-bWI6gExps0/preview',
    collectionSlug: 'cocktail-evening',
    collectionName: 'Cocktail & Evening',
    name: 'Midnight Sapphire Corset Gown',
    subtitle: 'Sculpted strapless sapphire corset paired with a sequined evening skirt',
    category: 'Cocktail & Evening',
    craftSummary: 'Structured satin corset bodice & all-over sequined evening skirt',
    story:
      'A contemporary evening silhouette in midnight sapphire, balancing a clean architectural corset with shimmering movement.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Cocktail evenings', 'Receptions', 'Black-tie celebrations'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      { angle: 'Front View', code: 'NGS-15-A', label: 'Midnight Sapphire Corset Gown front silhouette', imageSrc: './assets/designs/ngs-15-front.jpg?v=40' },
      { angle: 'Front Pose', code: 'NGS-15-B', label: 'Midnight Sapphire Corset Gown front pose', imageSrc: './assets/designs/ngs-15-angle1.jpg?v=40' },
      { angle: 'Bodice Detail', code: 'NGS-15-C', label: 'Midnight Sapphire Corset Gown bodice detail', imageSrc: './assets/designs/ngs-15-bodice.jpg?v=40' },
      { angle: 'Side Profile', code: 'NGS-15-D', label: 'Midnight Sapphire Corset Gown side profile', imageSrc: './assets/designs/ngs-15-side.jpg?v=40' },
      { angle: 'Back View', code: 'NGS-15-E', label: 'Midnight Sapphire Corset Gown back view', imageSrc: './assets/designs/ngs-15-back.jpg?v=40' },
    ],
    commerce: { availabilityMode: 'pre-book-enquiry', cartEnabled: false, sku: null, priceInr: null, priceDisplay: 'Limited Collection · Enquire for Availability' },
  },
  {
    slug: 'design-slot-16',
    video: 'https://drive.google.com/file/d/1_Wsv1ifd6I8nx35QEsViWqNaVbCKM5D0/preview',
    collectionSlug: 'cocktail-evening',
    collectionName: 'Cocktail & Evening',
    name: 'Midnight Navy Sheer-Cape Lehenga Set',
    subtitle: 'Midnight navy choli with sheer dotted cape and geometric-embroidered lehenga',
    category: 'Cocktail & Evening',
    craftSummary: 'Geometric sequin embroidery, strappy choli & sheer dotted cape',
    story:
      'Designed for modern cocktail receptions, pairing linear metallic embroidery with an airy sheer cape overlay.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Cocktail evenings', 'Receptions', 'Sangeet nights'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      { angle: 'Front View', code: 'NGS-16-A', label: 'Midnight Navy Sheer-Cape Lehenga Set front silhouette', imageSrc: './assets/designs/ngs-16-front.jpg?v=40' },
      { angle: 'Front Pose', code: 'NGS-16-B', label: 'Midnight Navy Sheer-Cape Lehenga Set front pose', imageSrc: './assets/designs/ngs-16-angle1.jpg?v=40' },
      { angle: 'Cape Detail', code: 'NGS-16-C', label: 'Midnight Navy Sheer-Cape Lehenga Set cape detail', imageSrc: './assets/designs/ngs-16-cape.jpg?v=40' },
      { angle: 'Side Profile', code: 'NGS-16-D', label: 'Midnight Navy Sheer-Cape Lehenga Set side profile', imageSrc: './assets/designs/ngs-16-side.jpg?v=40' },
      { angle: 'Back View', code: 'NGS-16-E', label: 'Midnight Navy Sheer-Cape Lehenga Set back view', imageSrc: './assets/designs/ngs-16-back.jpg?v=40' },
    ],
    commerce: { availabilityMode: 'pre-book-enquiry', cartEnabled: false, sku: null, priceInr: null, priceDisplay: 'Limited Collection · Enquire for Availability' },
  },
  {
    slug: 'design-slot-17',
    video: 'https://drive.google.com/file/d/1ObRt_3ySTHKdDiRMkQlzYYT6OsdQqh2t/preview',
    collectionSlug: 'festive-cultural',
    collectionName: 'Festive & Cultural Edit',
    name: 'Royal Violet Zari Lehenga Set',
    subtitle: 'Deep violet lehenga with gold vine embroidery and scalloped dupatta',
    category: 'Festive Celebrations & Special Dinners',
    craftSummary: 'Gold vine handwork, tailored choli & scalloped organza dupatta',
    story:
      'A regal violet ensemble accented with vertical gold vine embroidery for festive evenings and celebrations.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Festive celebrations', 'Sangeet & Mehendi', 'Special dinners'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      { angle: 'Front View', code: 'NGS-17-A', label: 'Royal Violet Zari Lehenga Set front silhouette', imageSrc: './assets/designs/ngs-17-front.jpg?v=40' },
      { angle: 'Bodice Detail', code: 'NGS-17-B', label: 'Royal Violet Zari Lehenga Set bodice detail', imageSrc: './assets/designs/ngs-17-bodice.jpg?v=40' },
      { angle: 'Side Profile', code: 'NGS-17-C', label: 'Royal Violet Zari Lehenga Set side profile', imageSrc: './assets/designs/ngs-17-side.jpg?v=40' },
      { angle: 'Back View', code: 'NGS-17-D', label: 'Royal Violet Zari Lehenga Set back view', imageSrc: './assets/designs/ngs-17-back.jpg?v=40' },
      { angle: 'Dupatta Drape', code: 'NGS-17-E', label: 'Royal Violet Zari Lehenga Set dupatta drape', imageSrc: './assets/designs/ngs-17-dupatta.jpg?v=40' },
    ],
    commerce: { availabilityMode: 'pre-book-enquiry', cartEnabled: false, sku: null, priceInr: null, priceDisplay: 'Limited Collection · Enquire for Availability' },
  },
  {
    slug: 'design-slot-18',
    video: 'https://drive.google.com/file/d/1XHx_4RAqK3QkQeQeguImxJ56IlyLEyx5/preview',
    collectionSlug: 'weddings-celebrations',
    collectionName: 'Weddings & Destination Celebrations',
    name: 'Lavender Sequin Lehenga Set',
    subtitle: 'Pastel lavender lehenga with delicate sequin work and scalloped dupatta',
    category: 'Weddings & Destination Celebrations',
    craftSummary: 'Pastel sequin embroidery, V-neck choli & scalloped border',
    story:
      'Crafted in soft lavender for daytime weddings and destination celebrations with subtle shimmer.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Weddings', 'Destination weddings', 'Daytime celebrations'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      { angle: 'Front View', code: 'NGS-18-A', label: 'Lavender Sequin Lehenga Set front silhouette', imageSrc: './assets/designs/ngs-18-front.jpg?v=40' },
      { angle: 'Front Pose', code: 'NGS-18-B', label: 'Lavender Sequin Lehenga Set front pose', imageSrc: './assets/designs/ngs-18-angle1.jpg?v=40' },
      { angle: 'Side Profile', code: 'NGS-18-C', label: 'Lavender Sequin Lehenga Set side profile', imageSrc: './assets/designs/ngs-18-side.jpg?v=40' },
      { angle: 'Back View', code: 'NGS-18-D', label: 'Lavender Sequin Lehenga Set back view', imageSrc: './assets/designs/ngs-18-back.jpg?v=40' },
      { angle: 'Dupatta Drape', code: 'NGS-18-E', label: 'Lavender Sequin Lehenga Set dupatta drape', imageSrc: './assets/designs/ngs-18-dupatta.jpg?v=40' },
    ],
    commerce: { availabilityMode: 'pre-book-enquiry', cartEnabled: false, sku: null, priceInr: null, priceDisplay: 'Limited Collection · Enquire for Availability' },
  },
  {
    slug: 'design-slot-19',
    video: 'https://drive.google.com/file/d/1ymjwG_LpJaIyaphPe-BTVNFwkMCkAkXy/preview',
    collectionSlug: 'weddings-celebrations',
    collectionName: 'Weddings & Destination Celebrations',
    name: 'Rosewood Jacket & Ivory Floral Lehenga Set',
    subtitle: 'Embroidered rose-pink cropped jacket paired with an ivory floral lehenga',
    category: 'Weddings & Destination Celebrations',
    craftSummary: 'Embroidered cropped jacket, rose-pink choli & ivory floral skirt',
    story:
      'A layered contemporary wedding ensemble pairing a tailored embroidered jacket with a fluid ivory floral lehenga.',
    availabilityNote: 'Limited Collection · Pre-Book / Enquire',
    customisationOptions: {
      occasions: ['Weddings', 'Destination weddings', 'Daytime celebrations'],
      sizing: ['Standard Size Consultation', 'Individual Fitting Appointment'],
      notes: ['Original Studio Palette', 'Styling & Drape Consultation'],
    },
    gallery: [
      { angle: 'Front View', code: 'NGS-19-A', label: 'Rosewood Jacket & Ivory Floral Lehenga Set front silhouette', imageSrc: './assets/designs/ngs-19-front.jpg?v=40' },
      { angle: 'Front Pose', code: 'NGS-19-B', label: 'Rosewood Jacket & Ivory Floral Lehenga Set front pose', imageSrc: './assets/designs/ngs-19-angle1.jpg?v=40' },
      { angle: 'Jacket Detail', code: 'NGS-19-C', label: 'Rosewood Jacket & Ivory Floral Lehenga Set jacket detail', imageSrc: './assets/designs/ngs-19-jacket.jpg?v=40' },
      { angle: 'Back View', code: 'NGS-19-D', label: 'Rosewood Jacket & Ivory Floral Lehenga Set back view', imageSrc: './assets/designs/ngs-19-back.jpg?v=40' },
    ],
    commerce: { availabilityMode: 'pre-book-enquiry', cartEnabled: false, sku: null, priceInr: null, priceDisplay: 'Limited Collection · Enquire for Availability' },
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
