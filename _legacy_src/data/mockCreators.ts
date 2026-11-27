import type { AddOnItem, Creator, ServiceCatalogItem } from '../types';

export const SERVICE_CATALOG: ServiceCatalogItem[] = [
  {
    role: 'Main Event Photography',
    shortTitle: 'Main Event Photography',
    description:
      'Editorial & documentary stills covering preparations, ceremony, portraits, and reception.',
    typicalHours: '8–10 hrs coverage',
    startingFrom: 22000,
  },
  {
    role: 'Main Event Videography',
    shortTitle: 'Main Event Videography',
    description:
      'Multi-cam 4K cinema capture with wireless lapel/board audio and full highlight film.',
    typicalHours: '8–10 hrs coverage',
    startingFrom: 26000,
  },
  {
    role: 'Same-Day Edit (SDE) Specialist / Editor',
    shortTitle: 'Same-Day Edit (SDE)',
    description:
      'Dedicated on-site editor & cinema unit delivering a graded 3–4 min film before reception ends.',
    typicalHours: 'On-site edit + screening',
    startingFrom: 18000,
  },
  {
    role: 'Drone / Aerial Coverage',
    shortTitle: 'Drone / Aerial Coverage',
    description:
      'CAAP-licensed aerial cinematography & FPV sweeps for estates, venues, and outdoor scenes.',
    typicalHours: 'Up to 4 flight windows',
    startingFrom: 12000,
  },
  {
    role: 'Prenup / Portrait Session',
    shortTitle: 'Prenup / Portrait Session',
    description:
      'Styled pre-event editorial portrait session with lighting direction and retouched gallery.',
    typicalHours: '4 hrs studio/location',
    startingFrom: 15000,
  },
];

export const ADD_ONS_CATALOG: AddOnItem[] = [
  {
    id: 'extra-hours',
    name: 'Extra Coverage Hours (+3 hrs)',
    description:
      'Extend on-site shooting past standard 8-hour call time through after-party.',
    price: 5500,
    unitLabel: '+3 hrs',
    applicableRoles: [
      'Main Event Photography',
      'Main Event Videography',
      'Same-Day Edit (SDE) Specialist / Editor',
      'Prenup / Portrait Session',
    ],
  },
  {
    id: 'raw-drive',
    name: 'Raw Unedited Footage / RAW Stills Drive',
    description:
      'All uncropped camera originals delivered on an encrypted 1TB USB-C SSD.',
    price: 4500,
    unitLabel: '1TB SSD included',
    applicableRoles: [
      'Main Event Photography',
      'Main Event Videography',
      'Drone / Aerial Coverage',
      'Prenup / Portrait Session',
    ],
  },
  {
    id: 'rush-48h',
    name: 'Rush 48-Hour Express Turnaround',
    description:
      'Priority color grading and full gallery/film delivery within 48 hours of event.',
    price: 7500,
    unitLabel: '48h delivery',
    applicableRoles: [
      'Main Event Photography',
      'Main Event Videography',
      'Prenup / Portrait Session',
    ],
  },
  {
    id: 'luxury-album',
    name: 'Hardbound Luxury Linen Photo Album',
    description:
      '12×12 Italian linen lay-flat heirloom album (40 spreads) with custom foil stamping.',
    price: 9500,
    unitLabel: '40 spreads',
    applicableRoles: ['Main Event Photography', 'Prenup / Portrait Session'],
  },
  {
    id: 'lighting-audio-rig',
    name: 'Additional Cinema Lighting & Audio Rig',
    description:
      'Dual Aputure 600d key lights plus Tascam 32-bit float soundboard backup.',
    price: 4800,
    unitLabel: 'Pro rig',
    applicableRoles: [
      'Main Event Videography',
      'Same-Day Edit (SDE) Specialist / Editor',
      'Prenup / Portrait Session',
    ],
  },
  {
    id: 'second-shooter',
    name: 'Dedicated Second Shooter',
    description:
      'Additional senior angle operator for simultaneous prep rooms and crowd reactions.',
    price: 6500,
    unitLabel: '+1 senior crew',
    applicableRoles: [
      'Main Event Photography',
      'Main Event Videography',
      'Drone / Aerial Coverage',
    ],
  },
];

export const mockCreators: Creator[] = [
  {
    id: 'atelier-lumiere',
    name: 'Atelier Lumière Manila',
    tagline: 'Editorial Wedding & Luxury Gala Production House',
    entityType: 'Studio',
    tier: 'Gold Verified',
    location: 'BGC, Taguig',
    yearsExperience: 9,
    completedEvents: 215,
    rating: 4.98,
    reviewCount: 142,
    roleRates: {
      'Main Event Photography': 34000,
      'Main Event Videography': 38000,
      'Same-Day Edit (SDE) Specialist / Editor': 24000,
      'Prenup / Portrait Session': 22000,
    },
    unavailableDates: ['2026-12-25', '2026-12-31'],
    equipment: [
      'Sony FX6 Cinema Line',
      'Sony A1 & A7R V (61MP)',
      'GM Master 24-70mm / 50mm f/1.2',
      'DJI RS4 Pro & Aputure 600d Pro',
    ],
    turnaround: '7–10 business days (SDE screened on event night)',
    bio: 'Founded by former fashion editorial directors, Atelier Lumière blends architectural framing with documentary intimacy for black-tie celebrations and flagship corporate galas.',
    portfolio: [
      {
        id: 'al-1',
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
        title: 'Shangri-La Fort Editorial Union',
        category: 'Wedding',
      },
      {
        id: 'al-2',
        url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
        title: 'Candlelit Reception Portrait',
        category: 'Wedding',
      },
      {
        id: 'al-3',
        url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
        title: 'Makati Executive Gala',
        category: 'Corporate Gala',
      },
    ],
    reviews: [
      {
        id: 'r-al-1',
        author: 'Camille & Rafael Z.',
        event: 'Wedding at Shangri-La The Fort',
        rating: 5.0,
        comment:
          'Their Same-Day Edit brought the entire ballroom to tears. Seamless direction and zero intrusion.',
        date: 'Oct 2026',
      },
      {
        id: 'r-al-2',
        author: 'Ayala Land Premier Events',
        event: 'Annual Investors Gala',
        rating: 4.9,
        comment:
          'Delivered press-ready stills within 12 hours and a cinema-grade recap reel.',
        date: 'Sep 2026',
      },
    ],
  },
  {
    id: 'kuro-cinema',
    name: 'Kuro Cinema Collective',
    tagline: 'Anamorphic Visual Storytelling & Concert Cinema',
    entityType: 'Studio',
    tier: 'Gold Verified',
    location: 'Makati CBD',
    yearsExperience: 7,
    completedEvents: 164,
    rating: 4.94,
    reviewCount: 98,
    roleRates: {
      'Main Event Videography': 32000,
      'Same-Day Edit (SDE) Specialist / Editor': 21000,
      'Drone / Aerial Coverage': 15000,
    },
    unavailableDates: ['2026-12-20'],
    equipment: [
      'RED Komodo-X 6K',
      'Sony FX3 Dual-Cam Rig',
      'Sirui Saturn Anamorphic Primes',
      'DJI Mavic 3 Pro Cine',
    ],
    turnaround: '5–7 business days',
    bio: 'Kuro Cinema Collective specializes in high-contrast, low-light live productions, executive keynotes, and kinetic anamorphic event films.',
    portfolio: [
      {
        id: 'kc-1',
        url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
        title: 'MOA Arena Live Tour Visuals',
        category: 'Concert / Event',
      },
      {
        id: 'kc-2',
        url: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1200&q=80',
        title: 'Midnight Brand Launch',
        category: 'Brand Shoot',
      },
      {
        id: 'kc-3',
        url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80',
        title: 'Stage Lighting & Crowd Dynamics',
        category: 'Concert / Event',
      },
    ],
    reviews: [
      {
        id: 'r-kc-1',
        author: 'Marco Valiente',
        event: 'Album Launch Concert',
        rating: 5.0,
        comment:
          'The anamorphic flare and multi-track soundboard capture made our live set look like a cinema special.',
        date: 'Nov 2026',
      },
    ],
  },
  {
    id: 'mateo-vance',
    name: 'Mateo Vance',
    tagline: 'Solo Editorial Portrait & Luxury Brand Photographer',
    entityType: 'Solo Freelancer',
    tier: 'Gold Verified',
    location: 'Ortigas / Mandaluyong',
    yearsExperience: 8,
    completedEvents: 118,
    rating: 4.92,
    reviewCount: 76,
    roleRates: {
      'Main Event Photography': 24000,
      'Prenup / Portrait Session': 17500,
    },
    unavailableDates: ['2026-12-24'],
    equipment: [
      'Canon EOS R5 (45MP)',
      'RF 28-70mm f/2L & 85mm f/1.2L',
      'Profoto B10X Plus Strobe Kit',
      'TetherTools Pro Studio Rig',
    ],
    turnaround: '3–5 business days',
    bio: 'Precision-obsessed solo shooter trusted by jewelry houses, debutantes, and executive leaders for magazine-grade portraiture.',
    portfolio: [
      {
        id: 'mv-1',
        url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
        title: 'Horology Macro Campaign',
        category: 'Brand Shoot',
      },
      {
        id: 'mv-2',
        url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
        title: '18th Couture Debut Portraits',
        category: 'Debut',
      },
      {
        id: 'mv-3',
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
        title: 'Editorial Lookbook Series',
        category: 'Brand Shoot',
      },
    ],
    reviews: [
      {
        id: 'r-mv-1',
        author: 'Solstice Watches PH',
        event: 'Autumn Collection Shoot',
        rating: 4.9,
        comment:
          'Surgical precision with lighting and fast tethered approvals on set.',
        date: 'Oct 2026',
      },
    ],
  },
  {
    id: 'solis-visuals',
    name: 'Solis Visuals & Aerials',
    tagline: 'Destination Estates, Drone Ops & Cinematic SDE',
    entityType: 'Studio',
    tier: 'Gold Verified',
    location: 'Alabang / Tagaytay',
    yearsExperience: 6,
    completedEvents: 189,
    rating: 4.96,
    reviewCount: 115,
    roleRates: {
      'Main Event Videography': 29000,
      'Same-Day Edit (SDE) Specialist / Editor': 19500,
      'Drone / Aerial Coverage': 13500,
    },
    unavailableDates: ['2026-12-18'],
    equipment: [
      'Sony FX3 & A7S III',
      'DJI Inspire 2 (X7) & Avata 2 FPV',
      'DJI Mavic 3 Pro',
      '24mm f/1.4 GM & 70-200mm GM II',
    ],
    turnaround: '7 business days',
    bio: 'CAAP-certified aerial cinematographers and ground storytellers crafting sweeping destination visuals across Southern Luzon.',
    portfolio: [
      {
        id: 'sv-1',
        url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
        title: 'Tagaytay Ridge Sunset Reception',
        category: 'Wedding',
      },
      {
        id: 'sv-2',
        url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80',
        title: 'Grand Pavilion Aerial Sweep',
        category: 'Debut',
      },
      {
        id: 'sv-3',
        url: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1200&q=80',
        title: 'Garden Vows at Golden Hour',
        category: 'Wedding',
      },
    ],
    reviews: [
      {
        id: 'r-sv-1',
        author: 'Bea & Lorenzo T.',
        event: 'Tagaytay Highlands Wedding',
        rating: 5.0,
        comment:
          'The FPV fly-through from the ridge into our cocktail hour gave everyone chills.',
        date: 'Aug 2026',
      },
    ],
  },
  {
    id: 'claire-delacruz',
    name: 'Claire Dela Cruz Studio',
    tagline: 'Medium-Format Intimate Weddings & Fine-Art Debuts',
    entityType: 'Solo Freelancer',
    tier: 'Silver Verified',
    location: 'Quezon City / San Juan',
    yearsExperience: 5,
    completedEvents: 94,
    rating: 4.89,
    reviewCount: 64,
    roleRates: {
      'Main Event Photography': 21000,
      'Prenup / Portrait Session': 15500,
    },
    unavailableDates: ['2026-12-26'],
    equipment: [
      'Fujifilm GFX 50S II Medium Format',
      'Sony A7 IV Backup',
      'GF 55mm f/1.7 & 110mm f/2',
      'Godox AD300Pro Portable Strobe',
    ],
    turnaround: '4 business days',
    bio: 'Shooting on Fujifilm Medium Format for timeless color depth and unscripted emotion, ideal for intimate celebrations and curated milestones.',
    portfolio: [
      {
        id: 'cd-1',
        url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
        title: 'Floral Conservatory Debut',
        category: 'Debut',
      },
      {
        id: 'cd-2',
        url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80',
        title: 'Medium Format Bridal Study',
        category: 'Wedding',
      },
      {
        id: 'cd-3',
        url: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=80',
        title: 'Golden Hour Table Scape',
        category: 'Debut',
      },
    ],
    reviews: [
      {
        id: 'r-cd-1',
        author: 'Isabela Mendoza',
        event: '18th Birthday at Glasshouse',
        rating: 4.9,
        comment:
          'Medium format skin tones look straight out of Vogue. Effortless direction.',
        date: 'Sep 2026',
      },
    ],
  },
  {
    id: 'nocturne-frames',
    name: 'Nocturne Frames',
    tagline: 'Leica Editorial Stills & Rapid Same-Day Edit Specialist',
    entityType: 'Solo Freelancer',
    tier: 'Silver Verified',
    location: 'Poblacion, Makati',
    yearsExperience: 6,
    completedEvents: 82,
    rating: 4.91,
    reviewCount: 53,
    roleRates: {
      'Main Event Photography': 25000,
      'Main Event Videography': 26500,
      'Same-Day Edit (SDE) Specialist / Editor': 18500,
      'Prenup / Portrait Session': 16500,
    },
    unavailableDates: ['2026-12-22'],
    equipment: [
      'Leica SL2-S & Sony A7S III',
      'Summilux 50mm f/1.4',
      'MacBook Pro M4 Max On-Site Edit Rig',
      'CineBloom & Direct Flash',
    ],
    turnaround: '5 business days',
    bio: 'Blending Leica optics with rapid on-site DaVinci Resolve grading for couples and hosts who want raw, cinematic nightlife and fashion-forward documentation.',
    portfolio: [
      {
        id: 'nf-1',
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
        title: 'After-Hours Champagne Toast',
        category: 'Wedding',
      },
      {
        id: 'nf-2',
        url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80',
        title: 'Underground Acoustic Set',
        category: 'Concert / Event',
      },
      {
        id: 'nf-3',
        url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80',
        title: 'Rooftop Milestone Soirée',
        category: 'Debut',
      },
    ],
    reviews: [
      {
        id: 'r-nf-1',
        author: 'Anton & Chloe V.',
        event: 'Black-Tie Cocktail Reception',
        rating: 4.9,
        comment:
          'Every frame feels like a film still. Incredible eye for flash photography.',
        date: 'Nov 2026',
      },
    ],
  },
  {
    id: 'aero-vanguard',
    name: 'Aero Vanguard PH',
    tagline: 'CAAP-Licensed Heavy-Lift & Indoor Cinewhoop Aerials',
    entityType: 'Solo Freelancer',
    tier: 'Silver Verified',
    location: 'Pasig / BGC',
    yearsExperience: 5,
    completedEvents: 108,
    rating: 4.93,
    reviewCount: 49,
    roleRates: {
      'Drone / Aerial Coverage': 12500,
    },
    unavailableDates: ['2026-12-27'],
    equipment: [
      'DJI Inspire 3 Full-Frame 8K',
      'DJI Mavic 3 Pro Cine',
      'Custom Ducted Cinewhoop FPV',
      'PolarPro ND/PL Cinema Filters',
    ],
    turnaround: '48 hours graded aerial plates',
    bio: 'Dedicated aerial-only unit coordinating seamlessly with any lead videography house to deliver sweeping estate reveals and safe indoor ballroom fly-throughs.',
    portfolio: [
      {
        id: 'av-1',
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
        title: 'Highland Estate Sunrise Reveal',
        category: 'Wedding',
      },
      {
        id: 'av-2',
        url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
        title: 'Outdoor Festival Aerial Pass',
        category: 'Concert / Event',
      },
    ],
    reviews: [
      {
        id: 'r-av-1',
        author: 'Kuro Cinema Collective',
        event: 'Co-Production Partner',
        rating: 5.0,
        comment:
          'Zero interference with our ground crew and buttery-smooth Inspire 3 plates.',
        date: 'Oct 2026',
      },
    ],
  },
];
