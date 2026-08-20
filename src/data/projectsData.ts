import { Project, ServiceItem, ProcessStep, Testimonial, FAQItem } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'elane-interior',
    title: 'Elane Interior & Bespoke Living',
    clientName: 'Elane Architecture & Interiors',
    industry: 'Luxury Interior Design & Spatial Architecture',
    category: 'Real Estate',
    tagline: 'High-ticket architectural interior design showcase & private residential consultation funnel.',
    liveUrl: 'https://elane-interior.vercel.app/',
    heroImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
    mobileImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85',
    mockupBgColor: 'from-stone-950/30 to-slate-900',
    metrics: [
      { label: 'Project Inquiries', value: '+320%', subtext: 'High-net-worth residential commissions' },
      { label: 'Avg Contract Value', value: '$85,000', subtext: 'Full-home architectural renovations' },
      { label: 'Portfolio Engagement', value: '5m 12s', subtext: 'Interactive 3D project gallery tours' }
    ],
    description: 'An editorial, warm-minimalist digital showcase designed to position Elane as an elite spatial design firm, driving qualified estate design and renovation consultations.',
    keyFeatures: [
      'Interactive Room-by-Room Material Palette Visualizer',
      'High-Resolution Spatial Portfolio with Before/After Sliders',
      'VIP Design Consultation Intake & Budget Selector',
      'Bespoke Artisan & Furniture Sourcing Catalog'
    ],
    challenge: 'Previous website lacked tactile spatial depth, resulting in unqualified low-budget inquiries and failing to showcase multi-million dollar estate portfolio work.',
    solution: 'Engineered an ultra-refined architectural portfolio with immersive project lookbooks, materiality highlights, and a structured private consultation inquiry flow.',
    conversionStrategy: [
      'Intake diagnostic qualifying project scope, timeline, and investment range',
      'Editorial lookbooks featuring bespoke millwork and lighting design details',
      'Direct WhatsApp and private studio calendar scheduling integration'
    ],
    clientQuote: {
      quote: "Our new digital presence immediately elevated our market tier. We signed three flagship penthouse renovations within two months of launching.",
      author: "Elena Rostova",
      role: "Principal Designer & Founder, Elane Interiors",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
    },
    demoContent: {
      heroTitle: "Sculpting Spaces of Quiet Elegance",
      heroSubtitle: "Bespoke interior architecture, curated materiality, and transformative residential design.",
      ctaText: "Request Design Consultation",
      secondaryText: "Explore Portfolio",
      accentColor: "#FFFFFF",
      sections: [
        { title: "Residential Architecture", content: "End-to-end spatial planning, custom millwork, and structural interior transformations." },
        { title: "Materiality & Curation", content: "Sourcing rare natural stones, hand-applied limewash, and bespoke artisan furnishings." },
        { title: "Turnkey Project Execution", content: "White-glove project management from initial schematic drafts through final styling." }
      ]
    }
  },
  {
    id: 'kavya-reserve',
    title: 'Kavya Ocean & Mountains Reserve',
    clientName: 'Kavya Reserve Collection',
    industry: 'Luxury Eco-Resort & Nature Sanctuary',
    category: 'Hospitality',
    tagline: 'High-converting panoramic reserve flagship & private ocean villa booking portal.',
    liveUrl: 'https://kavya-ocean-mountains-reserve.vercel.app/',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85',
    mobileImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=85',
    mockupBgColor: 'from-emerald-950/30 to-slate-900',
    metrics: [
      { label: 'Direct Bookings', value: '+265%', subtext: 'Seamless online villa reservations' },
      { label: 'Avg Stay Value', value: '$18,400', subtext: 'Multi-night sanctuary packages' },
      { label: 'Direct Inquiries', value: '94%', subtext: 'Private concierge itinerary requests' }
    ],
    description: 'A breathtaking digital sanctuary capturing the dramatic meeting of pristine ocean horizons and towering mountain forests, tailored for discerning luxury retreat seekers.',
    keyFeatures: [
      'Interactive Ocean & Mountain Sanctuary Map',
      'Direct Cliffside Villa Reservation Flow',
      'Panoramic 360° Coastal Vista & Suite Tours',
      'Bespoke Wellness & Expedition Itinerary Builder'
    ],
    challenge: 'Conveying the rare grandeur of untouched coastal mountains and private reserve pavilions through a swift, high-converting digital booking journey.',
    solution: 'Designed an elegant, editorial-grade web experience featuring expansive scenic imagery, clear suite availability cues, and direct VIP concierge inquiry routing.',
    conversionStrategy: [
      'Seasonal scarcity calendar badges highlighting peak ocean-view availability',
      'Instant concierge inquiry drawer for bespoke sanctuary packages',
      'Eco-luxury certification and sustainability pedigree trust markers'
    ],
    clientQuote: {
      quote: "Apex captured the serene soul of Kavya effortlessly. Our international guest bookings surged by over 265% in the first quarter.",
      author: "Kavya Singhania",
      role: "Founder & Custodian, Kavya Reserve",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
    },
    demoContent: {
      heroTitle: "Where Pristine Ocean Meets Majestic Mountain",
      heroSubtitle: "An exclusive eco-luxury sanctuary perched between wild coastal horizons and serene peaks.",
      ctaText: "Reserve Your Sanctuary",
      secondaryText: "Explore The Reserve",
      accentColor: "#6B8050",
      sections: [
        { title: "Cliffside Ocean Villas", content: "Cantilevered panoramic villas featuring infinity plunge pools overlooking the vast Pacific horizon." },
        { title: "Mountain Peak Pavilions", content: "High-altitude cloud forest suites immersed in misty cedar canopy and private hot spring baths." },
        { title: "Sanctuary Expeditions", content: "Guided coastal whale-watching, private catamaran voyages, and foraging trails with master naturalists." }
      ]
    }
  },
  {
    id: 'verdant-cove',
    title: 'Verdant Cove Resort & Villas',
    clientName: 'Verdant Hospitality Group',
    industry: 'Luxury Resort & Hospitality',
    category: 'Hospitality',
    tagline: 'High-converting direct booking engine for an ultra-luxury eco-resort & private villa enclave.',
    liveUrl: 'https://verdantcove.vercel.app/',
    heroImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85',
    mobileImage: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=85',
    mockupBgColor: 'from-stone-950/20 to-slate-900',
    metrics: [
      { label: 'Direct Bookings', value: '+240%', subtext: 'Bypassed third-party commission fees' },
      { label: 'Revenue Growth', value: '$4.2M', subtext: 'Generated in first 6 months post-launch' },
      { label: 'Avg Session Duration', value: '4m 38s', subtext: 'Immersive video & villa tours' }
    ],
    description: 'Designed an exclusive digital sanctuary that conveys ultra-luxury tranquility while driving direct villa reservations through a friction-free booking funnel.',
    keyFeatures: [
      'Interactive 3D Island & Villa Walkthrough',
      'Instant Concierge Direct Reservation Engine',
      'Multi-Currency VIP Payment Integration',
      'Private Transfer Booking Flow'
    ],
    challenge: 'Verdant Cove was losing 20% in third-party OTA commissions and struggling to convey the bespoke luxury experience through their legacy website.',
    solution: 'Engineered an editorial-grade web flagship with ambient video headers, interactive floorplans, and a seamless 2-step reservation funnel.',
    conversionStrategy: [
      'Framed scarcity with limited villa calendar availability badges',
      'Integrated live concierge chat trigger on high-intent villa view pages',
      'Replaced static gallery with high-speed video walkthroughs'
    ],
    clientQuote: {
      quote: "Apex transformed our online presence into our highest-performing sales channel. Direct bookings jumped 240% within weeks.",
      author: "Julian Vance-Moreau",
      role: "Managing Director, Verdant Cove",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
    },
    demoContent: {
      heroTitle: "Bespoke Island Sanctuary",
      heroSubtitle: "Experience untamed luxury in private turquoise waters and secluded villas.",
      ctaText: "Reserve Your Villa",
      secondaryText: "Explore Private Residences",
      accentColor: "#6B8050",
      sections: [
        { title: "The Villa Collection", content: "Overwater residences with private infinity pools and 24/7 butler service." },
        { title: "Bespoke Gastronomy", content: "Michelin-starred dining and private beach culinary experiences." },
        { title: "Holistic Spa", content: "Over-water wellness pavilions utilizing oceanic botanicals." }
      ]
    }
  },
  {
    id: 'apex-shine',
    title: 'Apex Shine Auto Detailing',
    clientName: 'Apex Shine Studio',
    industry: 'Luxury Detailing & Ceramic Coatings',
    category: 'Luxury Services',
    tagline: 'High-ticket automotive detailing portal driving ceramic coating & PPF reservations.',
    liveUrl: 'https://apexshine.vercel.app/',
    heroImage: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=85',
    mobileImage: 'https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?auto=format&fit=crop&w=800&q=85',
    mockupBgColor: 'from-slate-900 to-stone-950/20',
    metrics: [
      { label: 'Booking Rate', value: '+310%', subtext: 'High-margin PPF & ceramic packages' },
      { label: 'Avg Order Value', value: '$2,850', subtext: 'Bespoke multi-stage detailing' },
      { label: 'Quote Requests', value: '88%', subtext: 'Instant 2-minute package estimator' }
    ],
    description: 'An aggressive, high-contrast auto studio platform designed to position paint protection as an investment, driving high-ticket booking deposits.',
    keyFeatures: [
      'Interactive Paint Protection Package Builder',
      'Before & After Paint Correction Visualizer',
      'Instant Quote Estimator & Deposit Flow',
      'Exotic & Supercar Gallery Showcase'
    ],
    challenge: 'Generic auto repair templates failed to reflect the ultra-clean, high-end environment needed for supercar owners.',
    solution: 'Crafted a dark-mode luxury aesthetic with macro photography, before/after paint inspection sliders, and deposit-backed scheduling.',
    conversionStrategy: [
      'Interactive package selector highlighting warranty and gloss depth',
      'Deposit requirement ensuring 0% no-show rate for multi-day jobs',
      'Certified Installer certification badges'
    ],
    clientQuote: {
      quote: "Our shop calendar is booked solid 3 months out. Clients walk in already convinced of our craftsmanship.",
      author: "Dominic Thorne",
      role: "Master Detailer & Owner",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
    },
    demoContent: {
      heroTitle: "Precision Auto Perfection",
      heroSubtitle: "Flawless paint correction, self-healing PPF, and hydrophobic ceramic protection.",
      ctaText: "Book Detailing Package",
      secondaryText: "Calculate Package Price",
      accentColor: "#FFFFFF",
      sections: [
        { title: "Ceramic Coatings", content: "Multi-year gloss enhancement and permanent hydrophobic shield." },
        { title: "Paint Protection Film", content: "Optically clear self-healing armor against rock chips and abrasions." },
        { title: "Paint Correction", content: "Multi-stage machine polishing removing 95%+ swirl marks." }
      ]
    }
  },
  {
    id: 'aurelia-travel',
    title: 'Aurelia Luxury Travel & Escapes',
    clientName: 'Aurelia Travel Collection',
    industry: 'Luxury Travel & Bespoke Journeys',
    category: 'Travel',
    tagline: 'High-converting bespoke travel portal & private expedition booking funnel.',
    liveUrl: 'https://aurelia-six-ashy.vercel.app/',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85',
    mobileImage: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=85',
    mockupBgColor: 'from-slate-900 to-stone-900/30',
    metrics: [
      { label: 'Travel Inquiries', value: '+280%', subtext: 'High-intent bespoke itinerary requests' },
      { label: 'Avg Booking Value', value: '$32,500', subtext: 'Private expedition packages' },
      { label: 'VIP Retention', value: '92%', subtext: 'Private travel club repeat members' }
    ],
    description: 'A breathtaking digital voyage designed for luxury travelers, featuring private island retreats, charter jet integration, and custom itinerary planning.',
    keyFeatures: [
      'Interactive Private Island & Destination Navigator',
      'Bespoke 3-Step Travel Itinerary Builder',
      'Private Jet & Superyacht Charter Reservation Flow',
      '24/7 VIP Travel Concierge Member Portal'
    ],
    challenge: 'Traditional luxury travel agencies relied on slow PDF quotes and phone calls, losing wealthy clients seeking seamless digital booking experiences.',
    solution: 'Engineered an ultra-sleek, immersive travel flagship with ambient videos, interactive destination maps, and direct concierge booking.',
    conversionStrategy: [
      'Interactive 3-step luxury trip builder pre-qualifying travel dates & preferences',
      'Direct 24/7 VIP Concierge chat trigger on high-intent destination pages',
      'Virtuoso & luxury hotel collection partner trust badges'
    ],
    clientQuote: {
      quote: "Apex designed a website as extraordinary as our private expeditions. Our average booking value skyrocketed to $32.5k.",
      author: "Aurelia Vance",
      role: "Founder & Chief Expedition Officer, Aurelia Travel",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
    },
    demoContent: {
      heroTitle: "Unrivaled Bespoke Travel & Private Escapes",
      heroSubtitle: "Curating private island retreats, superyacht charters, and extraordinary global expeditions.",
      ctaText: "Design Your Journey",
      secondaryText: "Explore Destinations",
      accentColor: "#6B8050",
      sections: [
        { title: "Private Island Retreats", content: "Secluded tropical sanctuaries with dedicated personal staff and private airfield transfers." },
        { title: "Aviation & Yacht Charters", content: "Global private jet fleet and superyacht access tailored to your flight schedule." },
        { title: "Cultural Expeditions", content: "Exclusive behind-the-scenes access to world landmarks and culinary masters." }
      ]
    }
  },
  {
    id: 'pawluxe-resort',
    title: 'PawLuxe Pet Resort & Spa',
    clientName: 'PawLuxe Hospitality',
    industry: 'Ultra-Luxury Pet Care & Hotel',
    category: 'Luxury Services',
    tagline: 'High-ticket suite reservation & grooming portal for pampered pets.',
    liveUrl: 'https://pawluxe-chi.vercel.app/',
    heroImage: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1600&q=85',
    mobileImage: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=85',
    mockupBgColor: 'from-slate-900 to-stone-900/30',
    metrics: [
      { label: 'Suite Occupancy', value: '98%', subtext: 'Year-round hotel reservations' },
      { label: 'Add-on Services', value: '+145%', subtext: 'Spa & blueberry facial upsells' },
      { label: 'Repeat Clients', value: '89%', subtext: 'VIP Paw Pass subscription members' }
    ],
    description: 'A warm yet prestigious pet hospitality experience featuring suite webcams, spa appointment scheduling, and automated boarding intake forms.',
    keyFeatures: [
      'Interactive VIP Suite Selector & Live Webcams',
      'Grooming & Hydrotherapy Spa Booking Engine',
      'Automated Vet Vaccination Verification Upload',
      'Real-Time Daily Pet Activity Report Portal'
    ],
    challenge: 'Pet parents felt hesitant leaving their dogs without seeing luxury accommodations and proof of 24/7 care.',
    solution: 'Engineered a transparent, reassuring interface showcasing climate-controlled luxury suites, organic gourmet menus, and live HD webcam previews.',
    conversionStrategy: [
      'Gated webcam previews giving pet parents peace of mind',
      '1-click spa package bundle add-ons at checkout',
      'Verified veterinary partner trust seals'
    ],
    clientQuote: {
      quote: "Our luxury suites stay fully booked month after month. The online booking flow is effortless for our clients.",
      author: "Samantha Sterling",
      role: "Founder, PawLuxe Resort",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80"
    },
    demoContent: {
      heroTitle: "Ultra-Luxury Pet Hotel & Spa",
      heroSubtitle: "5-star boarding, organic gourmet dining, and soothing hydrotherapy spa treatments.",
      ctaText: "Reserve Suite",
      secondaryText: "Explore Spa Menu",
      accentColor: "#6B8050",
      sections: [
        { title: "Presidential Suites", content: "Memory foam beds, ambient classical music, and private HD webcams." },
        { title: "Hydrotherapy Spa", content: "Dead Sea mud baths, blueberry facials, and paw pad conditioning." },
        { title: "Organic Cuisine", content: "Chef-prepared bone broth, wild salmon, and custom dietary plans." }
      ]
    }
  },
  {
    id: 'pulsecast-studio',
    title: 'PulseCast Podcast & Media Studio',
    clientName: 'PulseCast Media Group',
    industry: 'Podcast & Content Production',
    category: 'Arts',
    tagline: 'High-converting studio booking & production agency platform for top 1% podcasts.',
    liveUrl: 'https://pulsecast-podcast.vercel.app/',
    heroImage: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1600&q=85',
    mobileImage: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=85',
    mockupBgColor: 'from-slate-900 to-purple-950/30',
    metrics: [
      { label: 'Studio Hours', value: '+260%', subtext: '4K multi-cam studio bookings' },
      { label: 'Retainer Contracts', value: '34', subtext: 'Monthly show production clients' },
      { label: 'Distribution Reach', value: '12M+', subtext: 'Combined monthly listeners' }
    ],
    description: 'A dynamic, high-tech media studio platform featuring live acoustic room previews, multi-camera setup selectors, and full post-production package reservations.',
    keyFeatures: [
      'Interactive 4K Multi-Cam Studio Booking Engine',
      'Acoustic Set Design & Lighting Selector',
      'AI Audio Cleaning & Social Clip Add-On Selector',
      'Creator Retainer Membership Calculator'
    ],
    challenge: 'Creators were unsure about technical equipment quality and struggled to schedule studio time with video engineers.',
    solution: 'Designed a high-impact cyberpunk-meets-luxury studio portal showcasing Shure SM7B mics, RED Cinema cameras, and instant studio time locking.',
    conversionStrategy: [
      'Interactive studio room selector with live lighting previews',
      'Instant add-on upsell for 10x viral TikTok/Reels short clips',
      'Featured Creator badges building instant production clout'
    ],
    clientQuote: {
      quote: "PulseCast\'s website immediately sets us apart from amateur podcast spaces. Top-tier creators book with us without hesitation.",
      author: "Marcus Vance",
      role: "Executive Producer, PulseCast",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
    },
    demoContent: {
      heroTitle: "Broadcast-Grade Podcast Production",
      heroSubtitle: "4K multi-camera recording, acoustic perfection, and viral short-form editing.",
      ctaText: "Book Studio Time",
      secondaryText: "View Equipment Specs",
      accentColor: "#FFFFFF",
      sections: [
        { title: "Acoustic Suites", content: "Soundproofed studios with customizable LED set lighting and 4K cinema cameras." },
        { title: "Turnkey Editing", content: "Same-day multi-cam video switching, color grading, and audio mastering." },
        { title: "Viral Short Clips", content: "Extracted high-engagement reels optimized for TikTok, Shorts, and Instagram." }
      ]
    }
  },
  {
    id: 'aura-luxe-surgery',
    title: 'Aura Luxe Cosmetic Surgery',
    clientName: 'Dr. Evelyn Sterling, MD',
    industry: 'Cosmetic Surgery & Aesthetics',
    category: 'Medical',
    tagline: 'Trust-first digital clinic portal driving high-ticket surgical consultation bookings.',
    liveUrl: 'https://aura-luxe-cosmetic-sugery.vercel.app/',
    heroImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=85',
    mobileImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=85',
    mockupBgColor: 'from-slate-900 to-stone-900/30',
    metrics: [
      { label: 'Consultation Leads', value: '+210%', subtext: 'Qualified surgical inquiries' },
      { label: 'Show-Up Rate', value: '94%', subtext: 'Pre-qualified consultation deposits' },
      { label: 'Avg Deal Size', value: '$18,500', subtext: 'High-ticket surgical procedures' }
    ],
    description: 'A clinical yet warm luxury interface that establishes medical authority, highlights natural before-and-after transformations, and streamlines private consultation scheduling.',
    keyFeatures: [
      'Interactive Procedure Selection Navigator',
      'HIPAA-Compliant Private Consultation Portal',
      'High-Resolution Before/After Slider Gallery',
      'Virtual Surgical Preparation Guide'
    ],
    challenge: 'High drop-off on lead forms due to prospective patients feeling overwhelmed by medical jargon and lacking confidence in surgeon credentials.',
    solution: 'Designed an ultra-clean, reassuring aesthetic featuring patient transformation stories, surgeon credential highlights, and a friction-free consultation booking quiz.',
    conversionStrategy: [
      '4-step consultation intake quiz pre-qualifying surgical candidate budget & goals',
      'Discreet, privacy-focused before & after transformation slider',
      'Prominent medical board certification and peer-reviewed publication badges'
    ],
    clientQuote: {
      quote: "Our consultation calendar is fully booked 4 months in advance. The level of patient trust established before they even walk in is remarkable.",
      author: "Dr. Evelyn Sterling, MD",
      role: "Chief Surgical Director, Aura Luxe",
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&q=80"
    },
    demoContent: {
      heroTitle: "Precision Facial & Body Architecture",
      heroSubtitle: "Board-certified aesthetic surgery focused on natural harmony and youthful elegance.",
      ctaText: "Book Private Consultation",
      secondaryText: "View Patient Transformations",
      accentColor: "#FFFFFF",
      sections: [
        { title: "Surgical Mastery", content: "State-of-the-art procedures in accredited surgical suites with double board-certified specialists." },
        { title: "Patient Confidentiality", content: "Bespoke recovery suites and private VIP entrance protocols for ultimate discretion." },
        { title: "Longevity Medicine", content: "Cellular rejuvenation therapies combined with surgical precision." }
      ]
    }
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-design',
    title: 'Website Design',
    subtitle: 'Bespoke, award-winning UI/UX crafted to establish undeniable market authority.',
    iconName: 'Layout',
    deliverables: [
      'Custom Figma Wireframes & High-Fidelity Prototypes',
      'Conversion-Optimized User Journeys',
      'Responsive Mobile & Desktop Ergonomics',
      'Luxury Visual Assets & Custom Micro-Interactions'
    ],
    conversionFocus: 'Elicits immediate trust, reduces bounce rate, and guides visitors to high-value actions.',
    typicalTimeline: '3 - 5 Weeks',
    priceRange: 'From $12,500'
  },
  {
    id: 'landing-pages',
    title: 'Landing Pages',
    subtitle: 'Hyper-focused campaign pages built for maximum PPC and Ad conversion performance.',
    iconName: 'Target',
    deliverables: [
      'Direct-Response Copywriting Framework',
      'Fast-Loading Hero Sections with High-Impact CTAs',
      'A/B Testing Variant Readiness',
      'Frictionless Lead Capture & CRM Integration'
    ],
    conversionFocus: 'Maximizes ROI on ad spend by converting paid traffic into qualified leads.',
    typicalTimeline: '1 - 2 Weeks',
    priceRange: 'From $5,000'
  },
  {
    id: 'booking-websites',
    title: 'Booking Websites',
    subtitle: 'Seamless scheduling and deposit platforms that fill your calendar 24/7.',
    iconName: 'CalendarCheck',
    deliverables: [
      'Automated Calendar & Time Zone Synchronization',
      'Stripe & Apple Pay Deposit Integration',
      'Pre-Appointment Qualification Intake Forms',
      'SMS & Email Automated Reminders'
    ],
    conversionFocus: 'Eliminates scheduling friction and secures upfront financial commitment.',
    typicalTimeline: '3 - 4 Weeks',
    priceRange: 'From $9,500'
  },
  {
    id: 'business-websites',
    title: 'Business Websites',
    subtitle: 'Comprehensive digital flagships that turn corporate visitors into long-term clients.',
    iconName: 'Building2',
    deliverables: [
      'Multi-Page Architecture & Service Breakdowns',
      'Team & Executive Credibility Portals',
      'Case Study & Proof Engine Infrastructure',
      'Enterprise CMS Setup'
    ],
    conversionFocus: 'Positions your company as the dominant market leader in your industry.',
    typicalTimeline: '4 - 6 Weeks',
    priceRange: 'From $15,000'
  },
  {
    id: 'portfolio-websites',
    title: 'Portfolio Websites',
    subtitle: 'Editorial-grade showcases for luxury architects, designers, and high-ticket service pros.',
    iconName: 'Sparkles',
    deliverables: [
      'High-Resolution Gallery Lightboxes',
      'Interactive Case Study Layouts',
      'Client Proof & Press Highlight Panels',
      'Direct Inbound Inquiry System'
    ],
    conversionFocus: 'Justifies premium pricing by showcasing your work in its finest digital light.',
    typicalTimeline: '3 - 4 Weeks',
    priceRange: 'From $8,500'
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    subtitle: 'Transform an outdated website into a modern, revenue-generating flagship.',
    iconName: 'RefreshCw',
    deliverables: [
      'Complete Conversion & UX Audit',
      'SEO Rankings Preservation & Redirect Mapping',
      'Modern Luxury Visual Overhaul',
      'Speed & Performance Optimization'
    ],
    conversionFocus: 'Fixes leak points in existing funnels and dramatically increases conversion percentage.',
    typicalTimeline: '3 - 5 Weeks',
    priceRange: 'From $11,000'
  },
  {
    id: 'lead-generation',
    title: 'Lead Generation Websites',
    subtitle: 'Engineered sales machines designed to capture, qualify, and route warm inbound leads.',
    iconName: 'TrendingUp',
    deliverables: [
      'Multi-Step Diagnostic Lead Quizzes',
      'Dynamic Value Calculators & Estimators',
      'Lead Magnet Gating & Instant PDF Delivery',
      'CRM Routing (HubSpot, Salesforce, Zapier)'
    ],
    conversionFocus: 'Captures intent-rich prospects and pre-qualifies them before your first phone call.',
    typicalTimeline: '3 - 4 Weeks',
    priceRange: 'From $10,000'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We deep-dive into your business model, target clientele psychology, and competitive landscape to define winning positioning.',
    details: [
      'Strategic intake session & goal alignment',
      'Ideal Client Persona (ICP) behavioral mapping',
      'Competitor conversion weakness analysis',
      'Value proposition & messaging sharpening'
    ],
    icon: 'Search',
    output: 'Strategic Architecture Brief'
  },
  {
    number: '02',
    title: 'Strategy',
    description: 'We construct a bulletproof sitemap, high-converting wireframe blueprints, and frictionless user journey flows.',
    details: [
      'Information architecture & sitemap design',
      'UX wireframe prototypes testing layout hierarchy',
      'Call-To-Action (CTA) placement strategy',
      'Lead capture funnel blueprinting'
    ],
    icon: 'Compass',
    output: 'Interactive Wireframe Prototype'
  },
  {
    number: '03',
    title: 'Design',
    description: 'We craft bespoke luxury visual interfaces, elegant typography pairings, and micro-interactions that captivate visitors.',
    details: [
      'High-fidelity luxury UI design system',
      'Custom typography, color harmony & imagery selection',
      'Interactive 3D mockups & motion concepts',
      'Client feedback & refinement iterations'
    ],
    icon: 'Palette',
    output: 'Figma Luxury Design System'
  },
  {
    number: '04',
    title: 'Development',
    description: 'We write clean, production-ready TypeScript, React, and WebGL code engineered for sub-second page loads and zero glitching.',
    details: [
      'Pixel-perfect responsive frontend build',
      'GSAP & WebGL smooth micro-interactions',
      'CMS integration for seamless client content management',
      'Accessibility & cross-browser QA testing'
    ],
    icon: 'Code',
    output: 'Production Codebase'
  },
  {
    number: '05',
    title: 'Optimization',
    description: 'We rigorously test page speed, mobile touch responsiveness, SEO tags, and conversion analytics tracking.',
    details: [
      'Lighthouse 99+ speed optimization',
      'On-page technical SEO & structured schema data',
      'Mobile ergonomics & touch target refinement',
      'Google Analytics 4 & conversion pixel setup'
    ],
    icon: 'Zap',
    output: '99+ Lighthouse Score'
  },
  {
    number: '06',
    title: 'Launch',
    description: 'We execute a smooth, zero-downtime deployment to high-performance Cloud infrastructure with custom domain verification.',
    details: [
      'Cloud Run / Vercel CDN edge deployment',
      'SSL certificate & custom domain routing',
      'Form submission & email routing verification',
      '301 redirect map execution for existing rankings'
    ],
    icon: 'Rocket',
    output: 'Live Flagship Website'
  },
  {
    number: '07',
    title: 'Support',
    description: 'We provide post-launch performance monitoring, A/B testing insights, and ongoing maintenance to maximize revenue.',
    details: [
      '30-day post-launch warranty & team training',
      'Conversion tracking review & heatmap insights',
      'Quarterly performance check-ins',
      'Priority ongoing retainer support'
    ],
    icon: 'ShieldCheck',
    output: 'Continuous Revenue Growth'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    clientName: 'Julian Vance-Moreau',
    role: 'Managing Director',
    company: 'Verdant Cove Resort & Villas',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    metric: '+240% Direct Bookings',
    quote: "Apex is in a league of their own. They didn't just design a website; they engineered our single most profitable sales asset. Direct bookings increased by 240% within 90 days, completely liberating us from third-party commission fees.",
    industry: 'Luxury Hospitality'
  },
  {
    id: '2',
    clientName: 'Dominic Thorne',
    role: 'Master Detailer & Owner',
    company: 'Apex Shine Auto Detailing',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    metric: '+310% PPF & Ceramic Bookings',
    quote: "Our shop calendar is booked solid 3 months out with supercar owners. Clients walk in already convinced of our craftsmanship because our website looks like a high-end automotive launch room.",
    industry: 'Luxury Auto Services'
  },
  {
    id: '3',
    clientName: 'David Sterling, PGA',
    role: 'Director of Golf Instruction',
    company: 'Augusta Crest Golf Academy & Club',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    metric: '+195% Coaching Bookings',
    quote: "Our TrackMan simulator bays are filled continuously and lesson sales increased nearly 200%. Apex engineered a game-changer digital portal that attracts committed golfers.",
    industry: 'Golf & Sports Coaching'
  },
  {
    id: '4',
    clientName: 'Aurelia Vance',
    role: 'Founder & CEO',
    company: 'Aurelia Luxury Travel Collection',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    metric: '$32.5k Avg Booking Value',
    quote: "Apex created a digital environment as extraordinary as our private expeditions. Custom itinerary inquiries surged 280%, and our average trip booking value jumped significantly.",
    industry: 'Luxury Travel'
  },
  {
    id: '5',
    clientName: 'Dr. Evelyn Sterling, MD',
    role: 'Chief Surgical Director',
    company: 'Aura Luxe Cosmetic Surgery',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    metric: '$18.5k Avg Surgical Deal',
    quote: "Our surgical consultation calendar went from having open gaps to being fully booked four months out. The level of patient trust established before they step foot in our clinic is unbelievable.",
    industry: 'Medical Aesthetics'
  },
  {
    id: '6',
    clientName: 'Samantha Sterling',
    role: 'Founder & CEO',
    company: 'PawLuxe Pet Resort & Spa',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    metric: '98% Suite Occupancy',
    quote: "Pet parents need absolute peace of mind. Apex built an interactive suite booking portal with live webcam previews that completely converted our local market. Our suites stay fully booked year-round.",
    industry: 'Luxury Pet Hospitality'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Timeline',
    question: 'How long does a custom luxury website project take?',
    answer: 'Most complete flagship website projects take between 3 to 5 weeks from initial discovery kick-off to final launch. Landing pages can be delivered in as little as 1 to 2 weeks. Every timeline includes dedicated phases for strategic wireframing, bespoke design, custom development, and rigorous QA speed optimization.'
  },
  {
    id: 'faq-2',
    category: 'Pricing',
    question: 'What is the typical investment required?',
    answer: 'Custom website projects typically range between $8,500 and $25,000+ depending on project scope, custom interactive features, CMS complexity, and custom 3D or animation requirements. We charge transparent flat fees with no hidden costs, giving you full certainty on your return on investment.'
  },
  {
    id: 'faq-3',
    category: 'Support',
    question: 'What happens after the website is launched?',
    answer: 'Every project includes a comprehensive 30-day post-launch warranty, full video walkthrough training for your team, and continuous speed monitoring. We also offer ongoing monthly advisory & optimization retainers to ensure your website remains at peak performance as your business grows.'
  },
  {
    id: 'faq-4',
    category: 'Maintenance',
    question: 'Will I be able to edit text and images myself?',
    answer: 'Yes, absolutely. We build websites with custom CMS integration (Sanity, Framer, Webflow, or headless React CMS) allowing you or your team to easily update portfolio items, blog posts, pricing, and team profiles in seconds without touching code.'
  },
  {
    id: 'faq-5',
    category: 'Hosting',
    question: 'Where will my website be hosted and how fast will it load?',
    answer: 'We deploy websites onto global enterprise CDN edge networks (such as Cloud Run or Vercel Edge). Your site will benefit from global SSL, automatic DDoS protection, and sub-second page load times worldwide, consistently scoring 95-100 on Google Lighthouse.'
  },
  {
    id: 'faq-6',
    category: 'SEO',
    question: 'Is Search Engine Optimization (SEO) included?',
    answer: 'Yes! On-page technical SEO is built into every project at its foundation. This includes clean semantic HTML5 code structure, Open Graph social share metadata, XML sitemaps, schema.org JSON-LD structured data, fast image compression, and proper 301 redirect mapping if you are migrating from an old site.'
  }
];
