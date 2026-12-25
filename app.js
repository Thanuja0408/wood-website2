/**
 * Heritage Woodcraft - Master Application Logic
 * Features:
 * 1. Smooth Scroll-Driven Intersection Reveal & Number Counter Animations
 * 2. Perspective Card Tilt Effect on Hover
 * 3. Interactive Draggable Split-Screen Before/After Comparison Sliders
 * 4. Ambient Timber Particle Dust Canvas in Hero
 * 5. Custom Quotation Estimator & WhatsApp Quote Integration
 * 6. Multilingual Support (English, Sinhala, Tamil) & Password-Protected Admin Dashboard
 */

// ================= GLOBAL APPLICATION STATE =================
const appState = {
  lang: localStorage.getItem('timbercraft_lang') || 'en',
  activeCategory: 'doors',
  activeWood: 'all',
  searchQuery: '',
  sortBy: 'featured',
  adminLoggedIn: sessionStorage.getItem('timbercraft_admin_auth') === 'true',
  quotes: JSON.parse(localStorage.getItem('timbercraft_quotes') || '[]'),
  products: JSON.parse(localStorage.getItem('timbercraft_products') || '[]'),
  materials: JSON.parse(localStorage.getItem('timbercraft_materials') || '[]'),
  siteSettings: JSON.parse(localStorage.getItem('timbercraft_site_settings') || 'null'),
  selectedQuoteCategory: 'doors',
  selectedQuoteWood: '',
  selectedQuoteUnit: 'inches',
  selectedFrameSubType: 'Door Frame / දොර රාමුව',
  designSourceMode: 'website', // 'website' | 'upload'
  selectedWebsiteDesignId: '',
  uploadedDesignDataUrl: ''
};

const woodMultipliers = {
  'Teak (තේක්ක)': 1.5,
  'Nadun (නැදුන්)': 1.65,
  'Jak (කොස්)': 1.35,
  'Mahogany (මහෝගනී)': 1.25,
  'Mara (මාර)': 1.15
};

// Initial Sample Inquiries Seed
if (appState.quotes.length === 0) {
  appState.quotes = [
    {
      id: 'quote-101',
      customerName: 'Sunil Perera',
      phone: '+94 77 987 6543',
      email: 'sunil.perera@gmail.com',
      productName: 'Architectural Teak Pivot Entry Door',
      category: 'doors',
      dimensions: { width: 48, height: 96, thickness: 2.25, unit: 'inches' },
      selectedWood: 'Teak (තේක්ක)',
      finish: 'Natural Matte Oil',
      extraNotes: 'Need German pivot hardware and heavy brass handles included. Delivery to Kandy.',
      estimatedPrice: 850,
      status: 'New',
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
    },
    {
      id: 'quote-102',
      customerName: 'Anoma Jayasinghe',
      phone: '+94 71 555 1212',
      email: 'anoma.j@sltnet.lk',
      productName: 'Minimalist Floating Teak King Platform Bed',
      category: 'beds',
      dimensions: { width: 76, height: 42, thickness: 80, unit: 'inches' },
      selectedWood: 'Nadun (නැදුන්)',
      finish: 'Satin Polyurethane',
      extraNotes: 'Would like matching bedside floating ledges with hidden wireless phone charger cutouts.',
      estimatedPrice: 1350,
      status: 'In Progress',
      createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
    }
  ];
  localStorage.setItem('timbercraft_quotes', JSON.stringify(appState.quotes));
}

// Initial Sample Inquiries Seed
const catalogData = [
  // DOORS
  {
    id: "door-01",
    name: "Architectural Teak Pivot Entry Door",
    category: "doors",
    categoryName: "Doors",
    woodTypes: ["Teak (තේක්ක)", "Nadun (නැදුන්)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 48, height: 96, thickness: 2.25, unit: "inches" },
    basePrice: 850,
    shortDescription: "Grand pivot entry door crafted from aged Ceylon Teak with integrated vertical handle.",
    fullDescription: "Make a striking first impression with our signature Architectural Pivot Door. Constructed with multi-layer kiln-seasoned core to eliminate warping under tropical humidity.",
    images: ["https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"],
    isFeatured: true
  },
  {
    id: "door-02",
    name: "Traditional Hand-Carved Temple Motif Door",
    category: "doors",
    categoryName: "Doors",
    woodTypes: ["Nadun (නැදුන්)", "Jak (කොස්)", "Teak (තේක්ක)"],
    defaultDimensions: { width: 38, height: 84, thickness: 1.75, unit: "inches" },
    basePrice: 680,
    shortDescription: "Intricate floral and lotus woodcarvings hand-chiselled by master generational craftsmen.",
    fullDescription: "Honoring centuries-old traditional carpentry, each panel is deeply hand-carved with traditional Sri Lankan floral rosettes and swan/lotus motifs.",
    images: ["https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80"],
    isFeatured: true
  },
  {
    id: "door-03",
    name: "Modern Minimalist Horizontal Slatted Door",
    category: "doors",
    categoryName: "Doors",
    woodTypes: ["Teak (තේක්ක)", "Mahogany (මහෝගනී)", "Mara (මාර)"],
    defaultDimensions: { width: 36, height: 84, thickness: 1.75, unit: "inches" },
    basePrice: 520,
    shortDescription: "Clean horizontal tongue-and-groove solid wood slats with subtle dark shadow lines.",
    fullDescription: "Designed for contemporary tropical modern architecture. Features concealed fastener joinery that permits natural wood breathability.",
    images: ["https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80"],
    isFeatured: false
  },
  {
    id: "door-04",
    name: "Classic French Double Glass Door",
    category: "doors",
    categoryName: "Doors",
    woodTypes: ["Mahogany (මහෝගනී)", "Teak (තේක්ක)", "Jak (කොස්)"],
    defaultDimensions: { width: 60, height: 84, thickness: 1.75, unit: "inches" },
    basePrice: 740,
    shortDescription: "Pair of 10-lite divided glass doors framed with hand-profiled solid mahogany.",
    fullDescription: "Brings abundant natural light between living verandas and interior spaces. Fitted with 6mm beveled tempered glass panes and brass mortise hardware.",
    images: ["https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=800&q=80"],
    isFeatured: true
  },
  {
    id: "door-05",
    name: "Heritage Raised 6-Panel Interior Door",
    category: "doors",
    categoryName: "Doors",
    woodTypes: ["Jak (කොස්)", "Mahogany (මහෝගනී)", "Mara (මාර)"],
    defaultDimensions: { width: 34, height: 82, thickness: 1.5, unit: "inches" },
    basePrice: 380,
    shortDescription: "Colonial style raised field panels with classic ogee profile framing for bedroom and study rooms.",
    fullDescription: "Solid seasoned timber floating panels that never crack with season changes. Superb sound isolation and timeless colonial elegance.",
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"],
    isFeatured: false
  },
  {
    id: "door-06",
    name: "Rustic Solid Sliding Barn Door",
    category: "doors",
    categoryName: "Doors",
    woodTypes: ["Mara (මාර)", "Teak (තේක්ක)", "Nadun (නැදුන්)"],
    defaultDimensions: { width: 42, height: 88, thickness: 1.75, unit: "inches" },
    basePrice: 490,
    shortDescription: "Z-brace solid wood barn door equipped with heavy-duty black matte sliding track.",
    fullDescription: "Space-saving sliding barn door perfect for master bathrooms or walk-in closets. Highlights rich natural sapwood streaks and rustic timber character.",
    images: ["https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=800&q=80"],
    isFeatured: false
  },
  {
    id: "door-07",
    name: "Louvered Plantation Shutter Door",
    category: "doors",
    categoryName: "Doors",
    woodTypes: ["Jak (කොස්)", "Teak (තේක්ක)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 32, height: 80, thickness: 1.5, unit: "inches" },
    basePrice: 410,
    shortDescription: "Full-height angled timber louvers promoting natural cross-breeze airflow with privacy.",
    fullDescription: "Essential for tropical laundry rooms, wardrobes, and balcony hallways. Every louver is individually tenoned into stiles.",
    images: ["https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"],
    isFeatured: false
  },
  {
    id: "door-08",
    name: "Soundproof Acoustic Bedroom Door",
    category: "doors",
    categoryName: "Doors",
    woodTypes: ["Nadun (නැදුන්)", "Teak (තේක්ක)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 36, height: 84, thickness: 2.0, unit: "inches" },
    basePrice: 590,
    shortDescription: "Heavy high-density solid wood construction with automatic drop-down bottom seal.",
    fullDescription: "Crafted specifically for modern residences near traffic and home theaters. Features perimeter acoustic seals and 50mm seasoned core.",
    images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"],
    isFeatured: false
  },

  // WINDOWS
  {
    id: "win-01",
    name: "Colonial Casement Window with Louver Shutters",
    category: "windows",
    categoryName: "Windows",
    woodTypes: ["Jak (කොස්)", "Teak (තේක්ක)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 48, height: 60, thickness: 2.0, unit: "inches" },
    basePrice: 420,
    shortDescription: "Dual-sash casement window flanked by external folding timber shutters.",
    fullDescription: "Geoffrey Bawa inspired tropical architecture. Allows gentle monsoon rain deflection with open louvers while keeping interiors cool.",
    images: ["https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=800&q=80"],
    isFeatured: true
  },
  {
    id: "win-02",
    name: "Arched Top Church Glass Window",
    category: "windows",
    categoryName: "Windows",
    woodTypes: ["Nadun (නැදුන්)", "Teak (තේක්ක)"],
    defaultDimensions: { width: 36, height: 72, thickness: 2.25, unit: "inches" },
    basePrice: 620,
    shortDescription: "Custom steam-bent solid hardwood arch framing with custom mullion pattern.",
    fullDescription: "A masterwork of curved joinery. Our master craftsmen bend and tongue-groove solid hardwood curves with zero seam distortion.",
    images: ["https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"],
    isFeatured: true
  },
  {
    id: "win-03",
    name: "Contemporary 3-Panel Sliding Window",
    category: "windows",
    categoryName: "Windows",
    woodTypes: ["Teak (තේක්ක)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 72, height: 48, thickness: 1.75, unit: "inches" },
    basePrice: 510,
    shortDescription: "Ultra-smooth sliding wooden sash on stainless steel bottom tracks.",
    fullDescription: "Combines the warm tactile richness of natural hardwood with effortless glide. Weatherproof wool pile insulation on all tracks.",
    images: ["https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80"],
    isFeatured: false
  },
  {
    id: "win-04",
    name: "Classic Top-Hung Rain Awning Window",
    category: "windows",
    categoryName: "Windows",
    woodTypes: ["Jak (කොස්)", "Mara (මාර)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 36, height: 24, thickness: 1.5, unit: "inches" },
    basePrice: 260,
    shortDescription: "Rain-safe outward tilting sash for bathroom and high wall ventilation.",
    fullDescription: "Can stay open during gentle rainfall without water entering. Features solid brass friction stays.",
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"],
    isFeatured: false
  },
  {
    id: "win-05",
    name: "Corner Bay Panoramic Window Frame Set",
    category: "windows",
    categoryName: "Windows",
    woodTypes: ["Teak (තේක්ක)", "Nadun (නැදුන්)"],
    defaultDimensions: { width: 84, height: 60, thickness: 2.5, unit: "inches" },
    basePrice: 890,
    shortDescription: "Architectural 90-degree timber corner junction with expansive picture glass panels.",
    fullDescription: "Creates an immersive wrap-around garden or ocean view. Built with structural solid teak corner posts capable of supporting roof loads.",
    images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"],
    isFeatured: false
  },

  // DOOR FRAMES
  {
    id: "frame-01",
    name: "Heavy-Duty 4\"x3\" Solid Teak Door Frame",
    category: "frames",
    categoryName: "Door Frames",
    woodTypes: ["Teak (තේක්ක)", "Jak (කොස්)", "Nadun (නැදුන්)"],
    defaultDimensions: { width: 38, height: 86, thickness: 4.0, unit: "inches" },
    basePrice: 220,
    shortDescription: "Full solid wood door frame with precision CNC single rebate.",
    fullDescription: "Milled from 100% heartwood timbers. Deep 4\" wall seating ensures a rock-solid anchor for heavy pivot or solid wood entry doors.",
    images: ["https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=800&q=80"],
    isFeatured: true
  },
  {
    id: "frame-02",
    name: "5\"x3\" Double Rebate Frame for Flyscreen & Door",
    category: "frames",
    categoryName: "Door Frames",
    woodTypes: ["Jak (කොස්)", "Teak (තේක්ක)", "Mara (මාර)"],
    defaultDimensions: { width: 40, height: 86, thickness: 5.0, unit: "inches" },
    basePrice: 290,
    shortDescription: "Dual stepped rebate profile allowing simultaneous mounting of solid door & flyscreen.",
    fullDescription: "A must-have for tropical homes to allow cool evening breeze while keeping insects out. Built extra wide to bridge plastered brickwork.",
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"],
    isFeatured: false
  },

  // BEDS
  {
    id: "bed-01",
    name: "Minimalist Floating Teak King Platform Bed",
    category: "beds",
    categoryName: "Beds",
    woodTypes: ["Teak (තේක්ක)", "Nadun (නැදුන්)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 76, height: 42, thickness: 80, unit: "inches" },
    basePrice: 1150,
    shortDescription: "Recessed cantilever base that gives an ethereal floating appearance.",
    fullDescription: "Crafted with 100% solid timber slatted deck for superior mattress airflow. Headboard showcases unbroken continuous wood grain patterns.",
    images: ["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80"],
    isFeatured: true
  },
  {
    id: "bed-02",
    name: "Colonial 4-Poster Canopy Bed",
    category: "beds",
    categoryName: "Beds",
    woodTypes: ["Nadun (නැදුන්)", "Mahogany (මහෝගනී)", "Teak (තේක්ක)"],
    defaultDimensions: { width: 78, height: 86, thickness: 82, unit: "inches" },
    basePrice: 1450,
    shortDescription: "Majestic four turned-pillar canopy bed with delicate finials and hand-carved crest.",
    fullDescription: "A breathtaking centerpiece inspired by Galle Fort colonial estates. Posts are turned from single solid hardwood logs.",
    images: ["https://images.unsplash.com/photo-1582582621959-48d27397dc69?auto=format&fit=crop&w=800&q=80"],
    isFeatured: true
  },

  // OTHER FURNITURE
  {
    id: "oth-01",
    name: "10-Seater Live Edge Solid Mara Dining Table",
    category: "other",
    categoryName: "Other Furniture",
    woodTypes: ["Mara (මාර)", "Nadun (නැදුන්)", "Teak (තේක්ක)"],
    defaultDimensions: { width: 42, height: 30, thickness: 108, unit: "inches" },
    basePrice: 1650,
    shortDescription: "Single contiguous 3-inch thick hardwood slab preserving natural bark contours.",
    fullDescription: "Each dining slab is kiln dried over 8 weeks to 9% equilibrium moisture. Finished with heat and stain-resistant satin topcoat.",
    images: ["https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80"],
    isFeatured: true
  },
  {
    id: "oth-02",
    name: "Solid Teak 4-Door Louvered Wardrobe Armoire",
    category: "other",
    categoryName: "Other Furniture",
    woodTypes: ["Teak (තේක්ක)", "Jak (කොස්)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 78, height: 82, thickness: 24, unit: "inches" },
    basePrice: 1850,
    shortDescription: "Spacious luxury wardrobe with internal cedar drawers and louvered doors.",
    fullDescription: "Crafted to withstand humid conditions without clothing mildew. The natural oils of Teak naturally repel moths.",
    images: ["https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80"],
    isFeatured: true
  }
];

if (appState.products.length === 0) {
  appState.products = [...catalogData];
  localStorage.setItem('timbercraft_products', JSON.stringify(appState.products));
}

const defaultMaterials = [
  {
    id: 'mat-teak',
    name: 'Ceylon Teak (තේක්ක)',
    durability: 'Class 1 Durability • 50+ Years',
    description: 'High natural silica and tectoquinone oils make it immune to termites, beetles, and moisture rot. The premier choice for grand entrance doors and luxury platform beds.',
    bestUses: 'Main Doors, Exterior Joinery, Bathroom Vanities',
    image: 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'mat-nadun',
    name: 'Ceylon Nadun (නැදුන්)',
    durability: 'Class 1 Super Heavy Hardwood',
    description: 'The jewel of luxury timber. Silky when polished with contrasting purple-black stripes. Unrivaled hardness for museum-grade heirloom 4-poster beds and hand-carved doors.',
    bestUses: 'Hand-Carved Masterpiece Doors, 4-Poster Beds',
    image: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'mat-jak',
    name: 'Ceylon Jak / Kos (කොස්)',
    durability: 'Class 1 Architectural Classic',
    description: 'Revered in Sri Lankan architectural history. Naturally turns from bright golden amber to deep mahogany glow with zero seasonal shrinkage. The undisputed king of frames (උළුවහු).',
    bestUses: 'Door & Window Frames (උළුවහු), Casements',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'mat-mahogany',
    name: 'Mahogany (මහෝගනී)',
    durability: 'Class 2 Fine Grain Hardwood',
    description: 'Famous worldwide for exquisite workability, luminescent reddish chatoyancy, and fine uniform texture. Ideal for bedroom suites, colonial wardrobes, and interior architraves.',
    bestUses: 'French Glass Doors, Wardrobes, Moldings',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'mat-mara',
    name: 'Rain Tree Mara (මාර)',
    durability: 'Wild Swirling Grain',
    description: 'Known for dramatic continuous tree slabs and swirling chocolate heartwood. The premier timber for live-edge dining tables and rustic sliding barn doors.',
    bestUses: 'Live Edge Dining Tables, Barn Doors',
    image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=600&q=80'
  }
];

if (appState.materials.length === 0) {
  appState.materials = [...defaultMaterials];
  localStorage.setItem('timbercraft_materials', JSON.stringify(appState.materials));
}

const defaultSiteSettings = {
  businessName: 'Heritage Woodcraft',
  tagline: 'Custom Timber Studio',
  topNotice: 'Accepting Custom Woodwork Orders • Free Sizing & Hardwood Consultations',
  heroHeadline: 'Custom Solid Wood Doors, Windows & Furniture.',
  heroSubtitle: 'Choose from our curated door, window, frame, bed, and furniture designs. We precision-craft each piece to your measurements using vacuum kiln-seasoned hardwoods like Ceylon Teak, Nadun, Jak, and Mahogany.',
  heroImg: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
  phone: '+94 77 424 6008',
  email: 'info@heritagewoodcraft.lk',
  address: 'No. 48, Industrial Zone, Moratuwa, Sri Lanka',
  hours: 'Mon-Sat: 8:00 AM – 6:00 PM',
  aboutHeadline: 'Preserving Sacred Joinery with Modern Precision',
  aboutPara1: 'Based in Moratuwa—the historic heartland of Sri Lankan carpentry—Heritage Woodcraft was built on a simple conviction: genuine timber has an enduring warmth and soul that synthetic board can never replace.',
  aboutPara2: 'Our 15,000 sq.ft facility combines computer-monitored kiln drying to 8-11% moisture equilibria with generational hand gouge carving and beeswax polishing.',
  aboutImg1: 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=600&q=80',
  aboutImg2: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=600&q=80',
  proj1Title: 'Luxury Eco-Villa Pivot Entrance & Glazed Frames',
  proj1Subtitle: '2025 • Mirissa Coast Villa',
  proj1Summary: 'Crafted 12-foot oversized pivot main door and 28 matching casement frames designed to withstand intense ocean salt spray.',
  proj1Wood: 'Hardwood: Grade A Ceylon Teak',
  proj1BeforeImg: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
  proj1AfterImg: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
  proj2Title: 'Colonial Manor Restoration & 4-Poster Beds',
  proj2Subtitle: '2024 • Heritage Estate, Kandy',
  proj2Summary: 'Hand-carved four king-size colonial canopy beds and restored intricate door casings faithfully matching historical archives.',
  proj2Wood: 'Hardwood: Aged Nadun & Jak Timber',
  proj2BeforeImg: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=900&q=80',
  proj2AfterImg: 'https://images.unsplash.com/photo-1582582621959-48d27397dc69?auto=format&fit=crop&w=900&q=80'
};

if (!appState.siteSettings) {
  appState.siteSettings = { ...defaultSiteSettings };
  localStorage.setItem('timbercraft_site_settings', JSON.stringify(appState.siteSettings));
}

// ================= GLOBAL PUBLISH & BACKEND SYNC =================
function getBackendApiUrl() {
  const saved = (localStorage.getItem('timbercraft_api_url') || '').trim().replace(/\/+$/, '');
  if (saved) return saved;
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    return 'http://localhost:5000';
  }
  return '';
}

function updateBackendApiUrl(url) {
  const clean = (url || '').trim().replace(/\/+$/, '');
  if (clean) {
    localStorage.setItem('timbercraft_api_url', clean);
  } else {
    localStorage.removeItem('timbercraft_api_url');
  }
  loadPublishedSiteData();
}

function setCmsSyncStatus(mode, text) {
  const dot = document.getElementById('cmsSyncStatusDot');
  const label = document.getElementById('cmsSyncStatusText');
  if (dot) {
    dot.className = 'w-2.5 h-2.5 rounded-full ' + (
      mode === 'live' ? 'bg-emerald-500' :
        mode === 'static' ? 'bg-sky-500' :
          'bg-amber-500'
    );
  }
  if (label) label.innerText = text;
}

function applyPublishedPayload(data) {
  if (!data || typeof data !== 'object') return false;
  let changed = false;

  if (Array.isArray(data.products) && data.products.length > 0) {
    appState.products = data.products;
    localStorage.setItem('timbercraft_products', JSON.stringify(appState.products));
    changed = true;
  }
  if (Array.isArray(data.materials) && data.materials.length > 0) {
    appState.materials = data.materials;
    localStorage.setItem('timbercraft_materials', JSON.stringify(appState.materials));
    changed = true;
  }
  if (data.siteSettings && typeof data.siteSettings === 'object' && Object.keys(data.siteSettings).length > 0) {
    appState.siteSettings = { ...defaultSiteSettings, ...data.siteSettings };
    localStorage.setItem('timbercraft_site_settings', JSON.stringify(appState.siteSettings));
    changed = true;
  }

  if (changed) {
    applySiteSettings();
    renderMaterials();
    renderProducts();
    populateWebsiteDesignDropdown(appState.selectedQuoteCategory);
    if (appState.adminLoggedIn) {
      renderAdminProductsTable();
      renderAdminMaterialsTable();
      populateSiteSettingsForm();
    }
  }
  return changed;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 2500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function loadPublishedSiteData() {
  const apiUrl = getBackendApiUrl();
  const urlInput = document.getElementById('cmsBackendUrlInput');
  if (urlInput) urlInput.value = apiUrl;

  // 1. Try Backend API first
  if (apiUrl || location.protocol.startsWith('http')) {
    try {
      const res = await fetchWithTimeout(`${apiUrl}/api/site-data`, { cache: 'no-store' }, 2500);
      if (res.ok) {
        const json = await res.json();
        if (json?.success) {
          if (json.data) applyPublishedPayload(json.data);
          setCmsSyncStatus('live', 'Connected to Backend API (Live Sync Active)');
          return;
        }
      }
    } catch (_) {
      // Backend unreachable; fall back to static site-data.json
    }
  }

  // 2. Fallback to static site-data.json
  try {
    const res = await fetchWithTimeout(`./site-data.json?t=${Date.now()}`, { cache: 'no-store' }, 2500);
    if (res.ok) {
      const data = await res.json();
      const applied = applyPublishedPayload(data);
      setCmsSyncStatus('static', applied
        ? 'Static Mode: Loaded published site-data.json'
        : 'Static Mode: Backend offline (download site-data.json to publish)');
      return;
    }
  } catch (_) {
    // No static site-data.json available
  }

  setCmsSyncStatus('local', 'Local Browser Mode (Start backend or download site-data.json)');
}

async function syncSiteDataToBackend(showAlert = false) {
  const apiUrl = getBackendApiUrl();
  const token = sessionStorage.getItem('timbercraft_admin_token') || 'woodcraft2026!';
  const payload = {
    products: appState.products,
    materials: appState.materials,
    siteSettings: appState.siteSettings
  };

  try {
    const res = await fetchWithTimeout(`${apiUrl}/api/site-data`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    }, 5000);

    if (res.ok) {
      setCmsSyncStatus('live', 'Published Live to Backend API (Visible to all users)');
      if (showAlert) alert('Published live to Backend! All visitors will now see your updates.');
      return true;
    } else {
      const err = await res.json().catch(() => ({}));
      if (showAlert) alert(`Backend sync failed: ${err.message || res.statusText}`);
    }
  } catch (_) {
    setCmsSyncStatus('static', 'Backend offline — click "Download site-data.json" to publish');
    if (showAlert) {
      alert('Backend server is not reachable. Use "Download site-data.json" and upload it beside index.html to publish for all users.');
    }
  }
  return false;
}

function downloadSiteDataJson() {
  const payload = {
    products: appState.products,
    materials: appState.materials,
    siteSettings: appState.siteSettings,
    updatedAt: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'site-data.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function revealSiteContent() {
  document.documentElement.classList.remove('cms-loading');
}

// ================= DOM INITIALIZATION =================
document.addEventListener('DOMContentLoaded', async () => {
  setupLanguage();
  applySiteSettings();
  renderMaterials();
  renderProducts();
  setupMobileDrawer();
  populateWebsiteDesignDropdown('doors');
  updateQuotationSummary();
  initAdminAccessControl();
  checkAdminAuth();

  // Wait for published site-data.json / backend data before revealing page to prevent flash of old details
  try {
    await loadPublishedSiteData();
  } finally {
    revealSiteContent();
  }

  // Smooth Animations & Interactions
  initHeroParticlesCanvas();
  initTiltCard3DEffect();
  initScrollRevealObserver();
  initDraggableCompareSliders();
  initAnimatedCounters();
});

// ================= CARD PERSPECTIVE TILT EFFECT =================
function initTiltCard3DEffect() {
  const cards = document.querySelectorAll('.tilt-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate tilt angles (-10deg to +10deg)
      const rotateX = ((y - centerY) / centerY) * -9;
      const rotateY = ((x - centerX) / centerX) * 9;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });
}

// ================= AMBIENT 3D PARTICLES IN HERO =================
function initHeroParticlesCanvas() {
  const canvas = document.getElementById('heroParticlesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = canvas.parentElement.clientHeight || 700;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = canvas.parentElement.clientHeight || 700;
  });

  // Amber wood dust motes
  const particles = Array.from({ length: 42 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 2.8 + 1,
    alpha: Math.random() * 0.45 + 0.15,
    speedX: Math.random() * 0.5 - 0.25,
    speedY: Math.random() * 0.6 + 0.2,
    color: Math.random() > 0.4 ? '#C87D32' : '#D4AF37'
  }));

  function renderParticles() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();

      // Drift physics
      p.x += p.speedX;
      p.y -= p.speedY; // float upward like warm workshop shavings

      if (p.y < 0) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
    });

    requestAnimationFrame(renderParticles);
  }
  renderParticles();
}

// ================= DRAGGABLE 3D SPLIT SLIDER (PORTFOLIO) =================
function initDraggableCompareSliders() {
  ['1', '2'].forEach(id => {
    const container = document.getElementById(`compareProj${id}`);
    const overlay = document.getElementById(`compareOverlay${id}`);
    const handle = document.getElementById(`compareHandle${id}`);

    if (!container || !overlay || !handle) return;

    let isDragging = false;

    function moveDivider(clientX) {
      const rect = container.getBoundingClientRect();
      let pos = (clientX - rect.left) / rect.width;
      if (pos < 0.05) pos = 0.05;
      if (pos > 0.95) pos = 0.95;

      const pct = (pos * 100).toFixed(1) + '%';
      overlay.style.width = pct;
      handle.style.left = pct;
    }

    // Mouse handlers
    handle.addEventListener('mousedown', () => { isDragging = true; });
    window.addEventListener('mouseup', () => { isDragging = false; });
    container.addEventListener('mousemove', (e) => {
      if (isDragging) moveDivider(e.clientX);
    });

    // Touch handlers for mobile
    handle.addEventListener('touchstart', () => { isDragging = true; }, { passive: true });
    window.addEventListener('touchend', () => { isDragging = false; });
    container.addEventListener('touchmove', (e) => {
      if (isDragging && e.touches[0]) moveDivider(e.touches[0].clientX);
    }, { passive: true });
  });
}

// ================= SCROLL-TRIGGERED SMOOTH REVEAL =================
function initScrollRevealObserver() {
  const elements = document.querySelectorAll('.reveal-init');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach(el => observer.observe(el));
  } else {
    elements.forEach(el => el.classList.add('reveal-active'));
  }
}

// ================= SMOOTH ANIMATED COUNTERS =================
function initAnimatedCounters() {
  const counters = document.querySelectorAll('.counter-num');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.getAttribute('data-target'), 10) || 100;
          let current = 0;
          const step = Math.ceil(target / 45);
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              entry.target.innerText = target.toLocaleString() + '+';
              clearInterval(timer);
            } else {
              entry.target.innerText = current.toLocaleString();
            }
          }, 30);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }
}

// ================= LANGUAGE TOGGLE ENGINE =================
function setSiteLanguage(lang) {
  appState.lang = lang;
  localStorage.setItem('timbercraft_lang', lang);
  document.querySelectorAll('.lang-select').forEach(sel => sel.value = lang);
  updateTranslationsUI();
}

function setupLanguage() {
  const current = appState.lang || 'en';
  document.querySelectorAll('.lang-select').forEach(sel => {
    sel.value = current;
    sel.addEventListener('change', (e) => setSiteLanguage(e.target.value));
  });
}

function updateTranslationsUI() {
  const isSi = appState.lang === 'si';
  const isTa = appState.lang === 'ta';

  const heroTitle = document.getElementById('heroHeadline');
  if (heroTitle) {
    if (isSi) {
      heroTitle.innerHTML = 'ඔබට අවශ්‍ය ප්‍රමාණයට නිමවන දොර, ජනෙල් සහ ගෘහභාණ්ඩ.<span class="block italic font-normal text-wood-700 mt-2">100% ඝන ස්වාභාවික දැවයෙන්.</span>';
    } else if (isTa) {
      heroTitle.innerHTML = 'உயர்தர மர கதவுகள், ஜன்னல்கள் மற்றும் தளபாடங்கள்.<span class="block italic font-normal text-wood-700 mt-2">உங்கள் அளவுக்கு கைவினைஞர்களால் உருவாக்கப்படுகிறது.</span>';
    } else {
      heroTitle.innerHTML = 'Custom Solid Wood Doors, Windows & Furniture.<span class="block italic font-normal text-wood-700 mt-2">Crafted to your exact measurements.</span>';
    }
  }
}

// ================= MOBILE NAVIGATION =================
function setupMobileDrawer() {
  const btn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileMenu');
  if (!btn || !drawer) return;

  btn.addEventListener('click', () => {
    drawer.classList.toggle('hidden');
  });

  drawer.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => drawer.classList.add('hidden'));
  });
}

// ================= CATALOG RENDERING & FILTERING =================
function renderProducts() {
  const container = document.getElementById('productsGrid');
  if (!container) return;

  let list = [...appState.products];

  if (appState.activeCategory !== 'all') {
    list = list.filter(p => p.category === appState.activeCategory);
  }

  if (appState.activeWood !== 'all') {
    list = list.filter(p => p.woodTypes.some(w => w.toLowerCase().includes(appState.activeWood.toLowerCase())));
  }

  if (appState.searchQuery.trim()) {
    const q = appState.searchQuery.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.shortDescription.toLowerCase().includes(q));
  }

  if (appState.sortBy === 'price-low') {
    list.sort((a, b) => a.basePrice - b.basePrice);
  } else if (appState.sortBy === 'price-high') {
    list.sort((a, b) => b.basePrice - a.basePrice);
  }

  const countBadge = document.getElementById('productCountText');
  if (countBadge) countBadge.innerText = `${list.length} designs available`;

  if (list.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center bg-white rounded-3xl border border-wood-200">
        <i class="fa-solid fa-sliders text-4xl text-wood-300 mb-3 block"></i>
        <h3 class="font-serif text-xl font-bold text-wood-900">No Matching Designs Found</h3>
        <p class="text-xs text-wood-600 mt-1">Try clearing your filters or contact us for a custom design.</p>
        <button onclick="resetFilters()" class="mt-4 px-4 py-2 bg-wood-800 text-white rounded-xl text-xs font-semibold">Clear Filters</button>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(item => `
    <div class="group bg-white rounded-2xl overflow-hidden border border-wood-200 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between tilt-card reveal-init">
      <div class="relative aspect-[4/3] bg-wood-100 overflow-hidden cursor-pointer" onclick="openProductDetailModal('${item.id}')">
        <img src="${item.images[0]}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out">
        ${item.isFeatured ? '<span class="absolute top-3 left-3 bg-amberwood text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase shadow">Featured</span>' : ''}
        <span class="absolute bottom-3 left-3 bg-white/95 text-wood-900 text-xs font-semibold px-2.5 py-0.5 rounded shadow-sm">${item.categoryName}</span>
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between tilt-inner">
        <div>
          <h3 onclick="openProductDetailModal('${item.id}')" class="font-serif text-lg font-bold text-wood-900 hover:text-amberwood transition cursor-pointer line-clamp-1">${item.name}</h3>
          <p class="text-xs text-wood-600 line-clamp-2 mt-1 leading-relaxed">${item.shortDescription}</p>
          <div class="flex flex-wrap gap-1 mt-2.5">
            ${item.woodTypes.map(w => `<span class="bg-wood-100 text-wood-800 text-[10px] px-2 py-0.5 rounded border border-wood-200">${w}</span>`).join('')}
          </div>
        </div>
        <div class="mt-4 pt-3 border-t border-wood-100 flex items-center justify-between">
          <div>
            <span class="text-[10px] uppercase font-bold text-wood-400 block">From</span>
            <span class="text-base font-bold text-wood-900">$${item.basePrice}</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button onclick="openProductDetailModal('${item.id}')" class="p-2 border border-wood-300 rounded-lg text-wood-700 hover:bg-wood-100 text-xs" title="View Specifications">
              <i class="fa-solid fa-ruler-combined"></i>
            </button>
            <button onclick="prefillCustomizer('${item.category}', '${item.woodTypes[0]}', '${item.name}', ${item.basePrice})" class="px-3.5 py-2 bg-wood-800 hover:bg-wood-900 text-white text-xs font-semibold rounded-lg shadow-sm hover:scale-105 active:scale-95 transition">
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Re-attach 3D tilt
  initTiltCard3DEffect();
  initScrollRevealObserver();
}

function filterCatalog(category) {
  appState.activeCategory = category;
  document.querySelectorAll('.cat-pill').forEach(btn => {
    if (btn.getAttribute('data-cat') === category) {
      btn.classList.add('bg-wood-800', 'text-white');
      btn.classList.remove('bg-wood-100', 'text-wood-700');
    } else {
      btn.classList.remove('bg-wood-800', 'text-white');
      btn.classList.add('bg-wood-100', 'text-wood-700');
    }
  });
  renderProducts();
}

function filterWoodSpecies(wood) {
  appState.activeWood = wood;
  renderProducts();
}

function handleSearchInput(val) {
  appState.searchQuery = val;
  renderProducts();
}

function handleSortChange(val) {
  appState.sortBy = val;
  renderProducts();
}

function resetFilters() {
  appState.activeCategory = 'all';
  appState.activeWood = 'all';
  appState.searchQuery = '';
  appState.sortBy = 'featured';
  const searchInput = document.getElementById('catalogSearch');
  if (searchInput) searchInput.value = '';
  filterCatalog('all');
}

// ================= PRODUCT DETAIL MODAL =================
function openProductDetailModal(productId) {
  const product = appState.products.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('productDetailModal');
  const title = document.getElementById('modalProductTitle');
  const cat = document.getElementById('modalProductCat');
  const img = document.getElementById('modalProductImg');
  const desc = document.getElementById('modalProductDesc');
  const woodContainer = document.getElementById('modalProductWoods');
  const price = document.getElementById('modalProductPrice');
  const btnQuote = document.getElementById('modalProductQuoteBtn');
  const btnWa = document.getElementById('modalProductWaBtn');

  if (title) title.innerText = product.name;
  if (cat) cat.innerText = product.categoryName;
  if (img) img.src = product.images[0];
  if (desc) desc.innerText = product.fullDescription;
  if (price) price.innerText = `$${product.basePrice}`;

  if (woodContainer) {
    woodContainer.innerHTML = product.woodTypes.map(w => `
      <span class="inline-block bg-wood-100 text-wood-900 px-2.5 py-1 rounded-md text-xs font-semibold border border-wood-200">
        ${w}
      </span>
    `).join('');
  }

  if (btnQuote) {
    btnQuote.onclick = () => {
      closeProductDetailModal();
      prefillCustomizer(product.category, product.woodTypes[0], product.name, product.basePrice);
    };
  }

  if (btnWa) {
    btnWa.onclick = () => {
      const msg = encodeURIComponent(`Hello Heritage Woodcraft! I am inquiring about "${product.name}" ($${product.basePrice}). What is the current lead time and delivery schedule?`);
      window.open(`https://wa.me/94771234567?text=${msg}`, '_blank');
    };
  }

  modal.classList.remove('hidden');
}

function closeProductDetailModal() {
  const modal = document.getElementById('productDetailModal');
  if (modal) modal.classList.add('hidden');
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('productDetailModal');
    if (modal && !modal.classList.contains('hidden')) {
      closeProductDetailModal();
    }
  }
});

// ================= QUOTATION REQUEST & PDF WHATSAPP LOGIC =================
const WHATSAPP_TARGET_NUMBER = '94774246008';

const categoryBilingualNames = {
  doors: 'Door / දොර',
  windows: 'Window / ජනේලය',
  frames: 'Frame / රාමුව (උළුවහු)',
  beds: 'Bed / ඇඳ',
  other: 'Other Furniture / වෙනත් ගෘහභාණ්ඩ'
};

function normalizeQuoteCategory(catKey) {
  const map = { door: 'doors', window: 'windows', frame: 'frames', bed: 'beds' };
  return map[catKey] || catKey || 'doors';
}

function prefillCustomizer(category, wood, title) {
  const normalizedCat = normalizeQuoteCategory(category);
  const sec = document.getElementById('request-quotation');
  if (sec) sec.scrollIntoView({ behavior: 'smooth' });

  selectConfigCategory(normalizedCat);
  if (wood) selectWoodSpecies(wood);

  if (title) {
    setDesignSourceMode('website');
    const select = document.getElementById('websiteDesignSelect');
    const matched = appState.products.find(p => p.name === title);
    if (select && matched) {
      select.value = matched.id;
      handleWebsiteDesignChange(matched.id);
    }
  }
  updateQuotationSummary();
}

function selectConfigCategory(catKey) {
  const normalizedCat = normalizeQuoteCategory(catKey);
  appState.selectedQuoteCategory = normalizedCat;

  document.querySelectorAll('.config-cat-btn').forEach(btn => {
    if (btn.getAttribute('data-cat') === normalizedCat) {
      btn.classList.add('border-wood-800', 'bg-wood-50');
      btn.classList.remove('border-wood-200', 'bg-white');
    } else {
      btn.classList.remove('border-wood-800', 'bg-wood-50');
      btn.classList.add('border-wood-200', 'bg-white');
    }
  });

  // Show Frame-only options (Door/Window Frame & Louver Type) only when Frame is selected
  const frameBox = document.getElementById('frameTypeContainer');
  const louverBox = document.getElementById('louverTypeContainer');
  const sumFrameRow = document.getElementById('summaryFrameTypeRow');
  const sumLouverRow = document.getElementById('summaryLouverRow');

  if (normalizedCat === 'frames') {
    frameBox?.classList.remove('hidden');
    louverBox?.classList.remove('hidden');
    sumFrameRow?.classList.remove('hidden');
    sumLouverRow?.classList.remove('hidden');
  } else {
    frameBox?.classList.add('hidden');
    louverBox?.classList.add('hidden');
    sumFrameRow?.classList.add('hidden');
    sumLouverRow?.classList.add('hidden');
  }

  populateWebsiteDesignDropdown(normalizedCat);
  updateQuotationSummary();
}

function selectFrameSubType(frameType) {
  appState.selectedFrameSubType = frameType;
  document.querySelectorAll('.frame-subtype-btn').forEach(btn => {
    if (btn.getAttribute('data-frametype') === frameType) {
      btn.classList.add('border-wood-800', 'font-bold', 'text-wood-900');
      btn.classList.remove('border-wood-200', 'font-semibold', 'text-wood-700');
    } else {
      btn.classList.remove('border-wood-800', 'font-bold', 'text-wood-900');
      btn.classList.add('border-wood-200', 'font-semibold', 'text-wood-700');
    }
  });
  updateQuotationSummary();
}

function setQuoteDimensionUnit(unit) {
  if (appState.selectedQuoteUnit === unit) return;
  const oldUnit = appState.selectedQuoteUnit;
  appState.selectedQuoteUnit = unit;

  document.querySelectorAll('.dim-unit-btn').forEach(btn => {
    if (btn.getAttribute('data-unit') === unit) {
      btn.classList.add('bg-wood-800', 'text-white', 'shadow-sm');
      btn.classList.remove('text-wood-700');
    } else {
      btn.classList.remove('bg-wood-800', 'text-white', 'shadow-sm');
      btn.classList.add('text-wood-700');
    }
  });

  document.querySelectorAll('.dim-unit-label').forEach(el => {
    el.innerText = unit === 'feet' ? 'ft / අඩි' : 'in / අඟල්';
  });

  // Convert existing dimension values between inches and feet (only if entered)
  const wEl = document.getElementById('dimWidth');
  const hEl = document.getElementById('dimHeight');
  const tEl = document.getElementById('dimThickness');
  if (wEl && hEl && tEl) {
    const convertVal = (el, factor) => {
      if (el.value === '') return;
      const num = parseFloat(el.value);
      if (!isNaN(num)) el.value = (num * factor).toFixed(factor < 1 ? 2 : 1);
    };
    if (oldUnit === 'inches' && unit === 'feet') {
      convertVal(wEl, 1 / 12);
      convertVal(hEl, 1 / 12);
      convertVal(tEl, 1 / 12);
    } else if (oldUnit === 'feet' && unit === 'inches') {
      convertVal(wEl, 12);
      convertVal(hEl, 12);
      convertVal(tEl, 12);
    }
  }

  updateQuotationSummary();
}

function selectWoodSpecies(woodName) {
  appState.selectedQuoteWood = woodName;

  document.querySelectorAll('.wood-species-btn').forEach(btn => {
    if (btn.getAttribute('data-wood') === woodName) {
      btn.classList.add('border-wood-800', 'bg-wood-100', 'ring-1', 'ring-wood-800');
    } else {
      btn.classList.remove('border-wood-800', 'bg-wood-100', 'ring-1', 'ring-wood-800');
    }
  });

  updateQuotationSummary();
}

function setDesignSourceMode(mode) {
  appState.designSourceMode = mode;

  document.querySelectorAll('.design-mode-btn').forEach(btn => {
    if (btn.getAttribute('data-dmode') === mode) {
      btn.classList.add('border-wood-800', 'font-bold', 'text-wood-900');
      btn.classList.remove('border-wood-200', 'font-semibold', 'text-wood-700');
    } else {
      btn.classList.remove('border-wood-800', 'font-bold', 'text-wood-900');
      btn.classList.add('border-wood-200', 'font-semibold', 'text-wood-700');
    }
  });

  const webPicker = document.getElementById('websiteDesignPicker');
  const uploadPicker = document.getElementById('uploadDesignPicker');
  if (mode === 'website') {
    webPicker?.classList.remove('hidden');
    uploadPicker?.classList.add('hidden');
  } else {
    webPicker?.classList.add('hidden');
    uploadPicker?.classList.remove('hidden');
  }

  updateQuotationSummary();
}

function populateWebsiteDesignDropdown(category) {
  const select = document.getElementById('websiteDesignSelect');
  if (!select) return;

  const items = appState.products.filter(p => p.category === category);
  const list = items.length > 0 ? items : appState.products;

  select.innerHTML = `<option value="">-- Select a Design / මෝස්තරයක් තෝරන්න --</option>` +
    list.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
  appState.selectedWebsiteDesignId = '';
  handleWebsiteDesignChange('');
}

function handleWebsiteDesignChange(productId) {
  appState.selectedWebsiteDesignId = productId;
  const prod = appState.products.find(p => p.id === productId);
  const box = document.getElementById('websiteDesignPreviewBox');
  const img = document.getElementById('websiteDesignPreviewImg');
  const name = document.getElementById('websiteDesignPreviewName');

  if (prod && box && img && name) {
    img.src = prod.images[0];
    name.innerText = prod.name;
    box.classList.remove('hidden');
  } else if (box) {
    box.classList.add('hidden');
  }
  updateQuotationSummary();
}

function handleQuoteDesignUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onloadend = () => {
    appState.uploadedDesignDataUrl = reader.result;
    const preview = document.getElementById('quoteDesignUploadPreview');
    const img = document.getElementById('quoteDesignUploadImg');
    if (preview && img) {
      img.src = reader.result;
      preview.classList.remove('hidden');
    }
    updateQuotationSummary();
  };
  reader.readAsDataURL(file);
}

function removeQuoteDesignUpload() {
  appState.uploadedDesignDataUrl = '';
  const input = document.getElementById('quoteDesignFileInput');
  const preview = document.getElementById('quoteDesignUploadPreview');
  if (input) input.value = '';
  if (preview) preview.classList.add('hidden');
  updateQuotationSummary();
}

function updateQuotationSummary() {
  const name = document.getElementById('quoteCustomerName')?.value.trim() || '—';
  const address = document.getElementById('quoteCustomerAddress')?.value.trim() || '—';
  const phone = document.getElementById('quoteCustomerPhone')?.value.trim() || '—';
  const w = document.getElementById('dimWidth')?.value.trim() || '';
  const h = document.getElementById('dimHeight')?.value.trim() || '';
  const t = document.getElementById('dimThickness')?.value.trim() || '';
  const unitLabel = appState.selectedQuoteUnit === 'feet' ? 'ft / අඩි' : 'in / අඟල්';
  const louver = document.getElementById('louverTypeSelect')?.value || 'No Louvers';

  const dimsText = (w || h || t)
    ? `${w || '—'}W × ${h || '—'}H × ${t || '—'}T (${unitLabel})`
    : '—';

  let designText = '—';
  if (appState.designSourceMode === 'upload') {
    designText = appState.uploadedDesignDataUrl
      ? 'Uploaded Sample Photo / සාම්පල ඡායාරූපය'
      : 'Sample Photo (Not uploaded yet)';
  } else {
    const prod = appState.products.find(p => p.id === appState.selectedWebsiteDesignId);
    designText = prod ? prod.name : '—';
  }

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.innerText = val;
  };

  setTxt('summaryName', name);
  setTxt('summaryAddress', address);
  setTxt('summaryPhone', phone);
  setTxt('summaryCategory', categoryBilingualNames[appState.selectedQuoteCategory] || appState.selectedQuoteCategory);
  setTxt('summaryFrameType', appState.selectedFrameSubType);
  setTxt('summaryLouver', louver);
  setTxt('summaryDimensions', dimsText);
  setTxt('summaryWood', appState.selectedQuoteWood || '—');
  setTxt('summaryItem', designText);
}

function generateQuotationPDF(quoteData) {
  if (!window.jspdf || !window.jspdf.jsPDF) {
    return null;
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // Header Banner
  doc.setFillColor(50, 32, 16);
  doc.rect(0, 0, 210, 34, 'F');
  doc.setTextColor(250, 246, 240);
  doc.setFontSize(20);
  doc.text('Heritage Woodcraft Studio', 15, 16);
  doc.setFontSize(10);
  doc.setTextColor(200, 125, 50);
  doc.text('QUOTATION REQUEST DOCUMENT | +94 77 424 6008', 15, 25);

  // Details Body
  doc.setTextColor(30, 20, 10);
  doc.setFontSize(11);
  let y = 48;

  const addLine = (label, value) => {
    doc.setFont(undefined, 'bold');
    doc.text(label, 15, y);
    doc.setFont(undefined, 'normal');
    const wrapped = doc.splitTextToSize(String(value || '-'), 115);
    doc.text(wrapped, 75, y);
    y += Math.max(8, wrapped.length * 6) + 2;
  };

  addLine('1. Name:', quoteData.customerName);
  addLine('2. Address:', quoteData.address);
  addLine('3. Phone Number:', quoteData.phone);
  addLine('4. Product Category:', quoteData.categoryLabel);

  if (quoteData.category === 'frames') {
    addLine('   Frame Type:', quoteData.frameSubType);
  }

  addLine('   Dimensions (W x H x T):', `${quoteData.dimensions.width}W x ${quoteData.dimensions.height}H x ${quoteData.dimensions.thickness}T (${quoteData.dimensions.unit})`);

  if (quoteData.category === 'frames') {
    addLine('   Louver Type:', quoteData.louverType);
  }

  addLine('   Wood Type:', quoteData.selectedWood);
  addLine('   Design:', quoteData.productName);
  addLine('   Special Notes:', quoteData.extraNotes || 'None');

  // Embed uploaded sample photo if available
  if (quoteData.uploadedDesignDataUrl && quoteData.uploadedDesignDataUrl.startsWith('data:image/')) {
    y += 4;
    doc.setFont(undefined, 'bold');
    doc.text('Uploaded Design Sample Photo:', 15, y);
    y += 5;
    try {
      const imgType = quoteData.uploadedDesignDataUrl.includes('image/png') ? 'PNG' : 'JPEG';
      doc.addImage(quoteData.uploadedDesignDataUrl, imgType, 15, y, 80, 60);
      y += 66;
    } catch (e) {
      console.warn('Could not embed image in PDF:', e);
    }
  }

  doc.setFontSize(9);
  doc.setTextColor(120, 90, 60);
  doc.text(`Generated on ${new Date().toLocaleString()}`, 15, 282);

  const safeName = (quoteData.customerName || 'Client').replace(/[^a-zA-Z0-9_-]/g, '_');
  const fileName = `Quotation-Request-${safeName}.pdf`;
  const blob = doc.output('blob');
  const dataUriString = doc.output('datauristring');
  doc.save(fileName);
  return { fileName, blob, dataUriString };
}

async function sendQuotationPdfToWhatsApp() {
  const customerName = document.getElementById('quoteCustomerName')?.value.trim();
  const address = document.getElementById('quoteCustomerAddress')?.value.trim();
  const phone = document.getElementById('quoteCustomerPhone')?.value.trim();

  if (!customerName || !address || !phone) {
    alert('Please enter your Name, Address, and Phone Number / කරුණාකර ඔබගේ නම, ලිපිනය සහ දුරකථන අංකය ඇතුළත් කරන්න.');
    return;
  }

  const wRaw = document.getElementById('dimWidth')?.value.trim() || '';
  const hRaw = document.getElementById('dimHeight')?.value.trim() || '';
  const tRaw = document.getElementById('dimThickness')?.value.trim() || '';
  const w = wRaw || '-';
  const h = hRaw || '-';
  const t = tRaw || '-';
  const unit = appState.selectedQuoteUnit;
  const unitText = unit === 'feet' ? 'Feet (අඩි)' : 'Inches (අඟල්)';
  const louverType = document.getElementById('louverTypeSelect')?.value || '';
  const extraNotes = document.getElementById('customNotes')?.value.trim() || '';

  let designLabel = '';
  if (appState.designSourceMode === 'upload') {
    designLabel = appState.uploadedDesignDataUrl ? 'Uploaded Design Sample Photo (attached in PDF)' : 'Not specified';
  } else {
    const prod = appState.products.find(p => p.id === appState.selectedWebsiteDesignId);
    designLabel = prod ? prod.name : 'Not specified';
  }

  const quoteData = {
    id: 'quote-' + Date.now(),
    customerName,
    address,
    phone,
    email: '',
    productName: designLabel,
    category: appState.selectedQuoteCategory,
    categoryLabel: categoryBilingualNames[appState.selectedQuoteCategory] || appState.selectedQuoteCategory,
    frameSubType: appState.selectedFrameSubType,
    louverType,
    dimensions: { width: w, height: h, thickness: t, unit: unitText },
    selectedWood: appState.selectedQuoteWood || 'Not specified',
    extraNotes,
    uploadedDesignDataUrl: appState.designSourceMode === 'upload' ? appState.uploadedDesignDataUrl : '',
    estimatedPrice: 0,
    status: 'New',
    createdAt: new Date().toISOString()
  };

  // Save in admin list
  appState.quotes.unshift(quoteData);
  localStorage.setItem('timbercraft_quotes', JSON.stringify(appState.quotes));
  renderAdminQuotes();

  // Generate & download PDF
  const pdfResult = generateQuotationPDF(quoteData);
  const pdfFileName = pdfResult?.fileName || null;

  // Try uploading PDF to backend so a direct PDF link can be included in the WhatsApp message
  let hostedPdfUrl = '';
  if (pdfResult?.dataUriString) {
    const apiUrl = getBackendApiUrl();
    if (apiUrl || location.protocol.startsWith('http')) {
      try {
        const res = await fetchWithTimeout(`${apiUrl}/api/quotes/upload-pdf`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fileName: pdfFileName, pdfBase64: pdfResult.dataUriString })
        }, 4000);
        if (res.ok) {
          const json = await res.json();
          if (json?.success && json.url) {
            const originBase = apiUrl || location.origin;
            hostedPdfUrl = `${originBase}${json.url}`;
          }
        }
      } catch (_) {
        // Backend offline; continue with Web Share / wa.me fallback
      }
    }
  }

  // Build WhatsApp message to 0774246008
  let msg = `*Quotation Request / මිල ඇස්තමේන්තු ඉල්ලීම*\n`;
  msg += `1. Name / නම: ${customerName}\n`;
  msg += `2. Address / ලිපිනය: ${address}\n`;
  msg += `3. Phone / දුරකථන අංකය: ${phone}\n`;
  msg += `4. Category / වර්ගය: ${quoteData.categoryLabel}\n`;
  if (quoteData.category === 'frames') {
    msg += `   - Frame Type / රාමු වර්ගය: ${quoteData.frameSubType}\n`;
  }
  msg += `   - Dimensions / මානයන්: ${w}W × ${h}H × ${t}T (${unitText})\n`;
  if (quoteData.category === 'frames') {
    msg += `   - Louver Type / ලුවර් වර්ගය: ${louverType}\n`;
  }
  msg += `   - Wood Type / ලී වර්ගය: ${quoteData.selectedWood}\n`;
  msg += `   - Design / මෝස්තරය: ${designLabel}\n`;
  msg += `   - Notes / විශේෂ අවශ්‍යතා: ${extraNotes || 'None'}\n`;
  if (hostedPdfUrl) {
    msg += `\n📄 Quotation PDF Link:\n${hostedPdfUrl}`;
  } else if (pdfFileName) {
    msg += `\n(PDF Document "${pdfFileName}" generated & downloaded)`;
  }

  // Always open WhatsApp chat directly to 0774246008
  const waUrl = `https://wa.me/${WHATSAPP_TARGET_NUMBER}?text=${encodeURIComponent(msg)}`;
  const waWin = window.open(waUrl, '_blank');
  if (!waWin) {
    window.location.href = waUrl;
  }

  if (pdfFileName && !hostedPdfUrl) {
    alert(`Your PDF "${pdfFileName}" has been downloaded! Please attach it in the WhatsApp chat to 0774246008.`);
  }
}

// ================= ADMIN DASHBOARD (HIDDEN BY DEFAULT) =================
function showAdminSection(shouldScroll = true) {
  const adminSec = document.getElementById('admin');
  if (!adminSec) return;
  adminSec.classList.remove('hidden');
  adminSec.style.display = 'block';
  if (shouldScroll) {
    adminSec.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      if (!appState.adminLoggedIn) {
        document.getElementById('adminPasswordInput')?.focus();
      }
    }, 350);
  }
}

function hideAdminSection() {
  const adminSec = document.getElementById('admin');
  if (adminSec) {
    adminSec.classList.add('hidden');
    adminSec.style.display = 'none';
  }
  if (window.location.hash === '#admin') {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

function initAdminAccessControl() {
  // Clear any legacy persistent localStorage login so visitors never inherit an old session
  localStorage.removeItem('timbercraft_admin_auth');
  localStorage.removeItem('timbercraft_admin_token');

  const hasAdminTrigger = () =>
    window.location.hash === '#admin' ||
    new URLSearchParams(window.location.search).has('admin');

  if (appState.adminLoggedIn || hasAdminTrigger()) {
    showAdminSection(hasAdminTrigger());
  } else {
    hideAdminSection();
  }

  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#admin') {
      showAdminSection(true);
    }
  });

  // Keyboard shortcut: Ctrl + Shift + A (or Cmd + Shift + A)
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      const adminSec = document.getElementById('admin');
      if (adminSec && adminSec.classList.contains('hidden')) {
        showAdminSection(true);
      } else {
        hideAdminSection();
      }
    }
  });
}

function checkAdminAuth() {
  const loginBox = document.getElementById('adminLoginBox');
  const dashboard = document.getElementById('adminDashboardContent');

  if (appState.adminLoggedIn) {
    showAdminSection(false);
    loginBox?.classList.add('hidden');
    dashboard?.classList.remove('hidden');
    renderAdminQuotes();
    renderAdminProductsTable();
    renderAdminMaterialsTable();
    populateSiteSettingsForm();
  } else {
    loginBox?.classList.remove('hidden');
    dashboard?.classList.add('hidden');
  }
}

function handleAdminLoginSubmit(e) {
  e.preventDefault();
  const pass = document.getElementById('adminPasswordInput')?.value;
  if (pass === 'admin123' || pass === 'woodcraft2026!') {
    appState.adminLoggedIn = true;
    sessionStorage.setItem('timbercraft_admin_auth', 'true');
    sessionStorage.setItem('timbercraft_admin_token', pass);
    checkAdminAuth();
    const urlInput = document.getElementById('cmsBackendUrlInput');
    if (urlInput) urlInput.value = getBackendApiUrl();
  } else {
    alert('Incorrect administrative password.');
  }
}

function handleAdminLogout() {
  appState.adminLoggedIn = false;
  sessionStorage.removeItem('timbercraft_admin_auth');
  sessionStorage.removeItem('timbercraft_admin_token');
  localStorage.removeItem('timbercraft_admin_auth');
  localStorage.removeItem('timbercraft_admin_token');
  checkAdminAuth();
  hideAdminSection();
}

function switchAdminTab(tab) {
  document.querySelectorAll('.admin-tab-btn').forEach(btn => {
    if (btn.getAttribute('data-tab') === tab) {
      btn.classList.add('border-b-2', 'border-amberwood', 'text-amberwood');
      btn.classList.remove('text-wood-600');
    } else {
      btn.classList.remove('border-b-2', 'border-amberwood', 'text-amberwood');
      btn.classList.add('text-wood-600');
    }
  });

  const tabs = {
    quotes: document.getElementById('adminTabQuotes'),
    products: document.getElementById('adminTabProducts'),
    materials: document.getElementById('adminTabMaterials'),
    site: document.getElementById('adminTabSite')
  };

  Object.entries(tabs).forEach(([key, el]) => {
    if (!el) return;
    if (key === tab) el.classList.remove('hidden');
    else el.classList.add('hidden');
  });
}

// Helper for uploading any photo from device into a text input + optional preview img
function handleCmsImageUpload(event, targetInputId, previewImgId = null) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onloadend = () => {
    const input = document.getElementById(targetInputId);
    if (input) input.value = reader.result;
    if (previewImgId) {
      const img = document.getElementById(previewImgId);
      if (img) img.src = reader.result;
    }
  };
  reader.readAsDataURL(file);
}

// ================= DYNAMIC MATERIALS RENDER & ADMIN CRUD =================
function renderMaterials() {
  const grid = document.getElementById('materialsGrid');
  if (!grid) return;

  grid.innerHTML = appState.materials.map(m => `
    <div class="bg-white rounded-2xl overflow-hidden border border-wood-200 shadow-sm p-6 space-y-3 tilt-card reveal-init">
      <div class="relative overflow-hidden rounded-xl mb-3 h-40">
        <img src="${m.image}" alt="${m.name}" loading="lazy" class="w-full h-full object-cover">
      </div>
      <h3 class="font-serif text-xl font-bold text-wood-950">${m.name}</h3>
      <span class="text-xs text-amberwood font-semibold block">${m.durability}</span>
      <p class="text-xs text-wood-600 leading-relaxed">${m.description}</p>
      <div class="pt-2 border-t border-wood-100 text-[11px] text-wood-500"><strong>Best for:</strong> ${m.bestUses}</div>
    </div>
  `).join('');

  initTiltCard3DEffect();
  initScrollRevealObserver();
}

function renderAdminMaterialsTable() {
  const tbody = document.getElementById('adminMaterialsTbody');
  if (!tbody) return;

  const countBadge = document.getElementById('adminStatMaterialsCount');
  if (countBadge) countBadge.innerText = appState.materials.length;

  tbody.innerHTML = appState.materials.map(m => `
    <tr class="hover:bg-wood-50/70 border-b border-wood-100 transition">
      <td class="p-3 flex items-center gap-3">
        <img src="${m.image}" class="w-10 h-10 object-cover rounded-lg border border-wood-200">
        <div>
          <strong class="text-wood-900 block font-semibold">${m.name}</strong>
          <span class="text-wood-500 text-[11px] line-clamp-1">${m.description}</span>
        </div>
      </td>
      <td class="p-3 text-amberwood font-semibold text-xs">${m.durability}</td>
      <td class="p-3 text-wood-600 text-xs">${m.bestUses}</td>
      <td class="p-3 text-right">
        <div class="flex items-center justify-end gap-1.5">
          <button onclick="openEditMaterialModal('${m.id}')" class="p-1.5 rounded bg-wood-100 text-wood-800 hover:bg-wood-200" title="Edit Material">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
          <button onclick="deleteMaterialAdmin('${m.id}')" class="p-1.5 rounded bg-red-50 text-red-600 hover:bg-red-100" title="Delete Material">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function openAddMaterialModal() {
  document.getElementById('matModalTitle').innerText = 'Add New Wood Material';
  document.getElementById('editMatId').value = '';
  document.getElementById('matNameInput').value = '';
  document.getElementById('matDurabilityInput').value = 'Class 1 Durability';
  document.getElementById('matBestUsesInput').value = 'Doors, Windows, Furniture';
  const defaultImg = 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=600&q=80';
  document.getElementById('matImgInput').value = defaultImg;
  document.getElementById('matImgPreview').src = defaultImg;
  document.getElementById('matDescInput').value = '';
  document.getElementById('matImgFileInput').value = '';
  document.getElementById('adminMaterialModal')?.classList.remove('hidden');
}

function openEditMaterialModal(id) {
  const m = appState.materials.find(item => item.id === id);
  if (!m) return;
  document.getElementById('matModalTitle').innerText = 'Edit Wood Material';
  document.getElementById('editMatId').value = m.id;
  document.getElementById('matNameInput').value = m.name;
  document.getElementById('matDurabilityInput').value = m.durability;
  document.getElementById('matBestUsesInput').value = m.bestUses;
  document.getElementById('matImgInput').value = m.image;
  document.getElementById('matImgPreview').src = m.image;
  document.getElementById('matDescInput').value = m.description;
  document.getElementById('matImgFileInput').value = '';
  document.getElementById('adminMaterialModal')?.classList.remove('hidden');
}

function closeMaterialModal() {
  document.getElementById('adminMaterialModal')?.classList.add('hidden');
}

function handleSaveMaterialSubmit(e) {
  e.preventDefault();
  const editId = document.getElementById('editMatId')?.value;
  const matObj = {
    id: editId || 'mat-' + Date.now(),
    name: document.getElementById('matNameInput')?.value.trim(),
    durability: document.getElementById('matDurabilityInput')?.value.trim(),
    bestUses: document.getElementById('matBestUsesInput')?.value.trim(),
    image: document.getElementById('matImgInput')?.value.trim(),
    description: document.getElementById('matDescInput')?.value.trim()
  };

  if (editId) {
    appState.materials = appState.materials.map(m => m.id === editId ? matObj : m);
  } else {
    appState.materials.push(matObj);
  }

  localStorage.setItem('timbercraft_materials', JSON.stringify(appState.materials));
  closeMaterialModal();
  renderMaterials();
  renderAdminMaterialsTable();
  syncSiteDataToBackend(false);
  alert(editId ? 'Material updated and published!' : 'New material added and published!');
}

function deleteMaterialAdmin(id) {
  if (confirm('Remove this wood material from the website?')) {
    appState.materials = appState.materials.filter(m => m.id !== id);
    localStorage.setItem('timbercraft_materials', JSON.stringify(appState.materials));
    renderMaterials();
    renderAdminMaterialsTable();
    syncSiteDataToBackend(false);
  }
}

// ================= WEBSITE CONTENT & PHOTOS CMS =================
function applySiteSettings() {
  const s = appState.siteSettings;
  if (!s) return;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.innerText = val;
  };
  const setSrc = (id, val) => {
    const el = document.getElementById(id);
    if (el && val) el.src = val;
  };

  setText('brandNameText', s.businessName);
  setText('brandTaglineText', s.tagline);
  setText('topNoticeText', s.topNotice);

  const heroTitleEl = document.getElementById('heroHeadline');
  if (heroTitleEl && appState.lang === 'en') {
    heroTitleEl.innerHTML = `${s.heroHeadline}<span class="block italic font-normal text-wood-700 mt-2">Crafted to your exact measurements.</span>`;
  }
  setText('heroSubtitle', s.heroSubtitle);
  setSrc('heroMainImg', s.heroImg);

  setText('contactAddress', s.address);
  setText('contactPhone', s.phone);
  setText('contactEmail', s.email);
  setText('contactHours', s.hours);

  setText('aboutHeadline', s.aboutHeadline);
  setText('aboutPara1', s.aboutPara1);
  setText('aboutPara2', s.aboutPara2);
  setSrc('aboutImg1', s.aboutImg1);
  setSrc('aboutImg2', s.aboutImg2);

  setText('proj1Title', s.proj1Title);
  setText('proj1Subtitle', s.proj1Subtitle);
  setText('proj1Summary', s.proj1Summary);
  setText('proj1Wood', s.proj1Wood);
  setSrc('proj1BeforeImg', s.proj1BeforeImg);
  setSrc('proj1AfterImg', s.proj1AfterImg);

  setText('proj2Title', s.proj2Title);
  setText('proj2Subtitle', s.proj2Subtitle);
  setText('proj2Summary', s.proj2Summary);
  setText('proj2Wood', s.proj2Wood);
  setSrc('proj2BeforeImg', s.proj2BeforeImg);
  setSrc('proj2AfterImg', s.proj2AfterImg);
}

function populateSiteSettingsForm() {
  const s = appState.siteSettings || defaultSiteSettings;
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || '';
  };

  setVal('cmsBusinessName', s.businessName);
  setVal('cmsTagline', s.tagline);
  setVal('cmsTopNotice', s.topNotice);
  setVal('cmsHeroHeadline', s.heroHeadline);
  setVal('cmsHeroSubtitle', s.heroSubtitle);
  setVal('cmsHeroImg', s.heroImg);

  setVal('cmsPhone', s.phone);
  setVal('cmsEmail', s.email);
  setVal('cmsAddress', s.address);
  setVal('cmsHours', s.hours);

  setVal('cmsAboutHeadline', s.aboutHeadline);
  setVal('cmsAboutPara1', s.aboutPara1);
  setVal('cmsAboutPara2', s.aboutPara2);
  setVal('cmsAboutImg1', s.aboutImg1);
  setVal('cmsAboutImg2', s.aboutImg2);

  setVal('cmsProj1Title', s.proj1Title);
  setVal('cmsProj1Subtitle', s.proj1Subtitle);
  setVal('cmsProj1Summary', s.proj1Summary);
  setVal('cmsProj1Wood', s.proj1Wood);
  setVal('cmsProj1BeforeImg', s.proj1BeforeImg);
  setVal('cmsProj1AfterImg', s.proj1AfterImg);

  setVal('cmsProj2Title', s.proj2Title);
  setVal('cmsProj2Subtitle', s.proj2Subtitle);
  setVal('cmsProj2Summary', s.proj2Summary);
  setVal('cmsProj2Wood', s.proj2Wood);
  setVal('cmsProj2BeforeImg', s.proj2BeforeImg);
  setVal('cmsProj2AfterImg', s.proj2AfterImg);
}

function handleSaveSiteSettings(e) {
  e.preventDefault();
  const getVal = (id, fallback) => document.getElementById(id)?.value.trim() || fallback;

  appState.siteSettings = {
    businessName: getVal('cmsBusinessName', defaultSiteSettings.businessName),
    tagline: getVal('cmsTagline', defaultSiteSettings.tagline),
    topNotice: getVal('cmsTopNotice', defaultSiteSettings.topNotice),
    heroHeadline: getVal('cmsHeroHeadline', defaultSiteSettings.heroHeadline),
    heroSubtitle: getVal('cmsHeroSubtitle', defaultSiteSettings.heroSubtitle),
    heroImg: getVal('cmsHeroImg', defaultSiteSettings.heroImg),
    phone: getVal('cmsPhone', defaultSiteSettings.phone),
    email: getVal('cmsEmail', defaultSiteSettings.email),
    address: getVal('cmsAddress', defaultSiteSettings.address),
    hours: getVal('cmsHours', defaultSiteSettings.hours),
    aboutHeadline: getVal('cmsAboutHeadline', defaultSiteSettings.aboutHeadline),
    aboutPara1: getVal('cmsAboutPara1', defaultSiteSettings.aboutPara1),
    aboutPara2: getVal('cmsAboutPara2', defaultSiteSettings.aboutPara2),
    aboutImg1: getVal('cmsAboutImg1', defaultSiteSettings.aboutImg1),
    aboutImg2: getVal('cmsAboutImg2', defaultSiteSettings.aboutImg2),
    proj1Title: getVal('cmsProj1Title', defaultSiteSettings.proj1Title),
    proj1Subtitle: getVal('cmsProj1Subtitle', defaultSiteSettings.proj1Subtitle),
    proj1Summary: getVal('cmsProj1Summary', defaultSiteSettings.proj1Summary),
    proj1Wood: getVal('cmsProj1Wood', defaultSiteSettings.proj1Wood),
    proj1BeforeImg: getVal('cmsProj1BeforeImg', defaultSiteSettings.proj1BeforeImg),
    proj1AfterImg: getVal('cmsProj1AfterImg', defaultSiteSettings.proj1AfterImg),
    proj2Title: getVal('cmsProj2Title', defaultSiteSettings.proj2Title),
    proj2Subtitle: getVal('cmsProj2Subtitle', defaultSiteSettings.proj2Subtitle),
    proj2Summary: getVal('cmsProj2Summary', defaultSiteSettings.proj2Summary),
    proj2Wood: getVal('cmsProj2Wood', defaultSiteSettings.proj2Wood),
    proj2BeforeImg: getVal('cmsProj2BeforeImg', defaultSiteSettings.proj2BeforeImg),
    proj2AfterImg: getVal('cmsProj2AfterImg', defaultSiteSettings.proj2AfterImg)
  };

  localStorage.setItem('timbercraft_site_settings', JSON.stringify(appState.siteSettings));
  applySiteSettings();
  syncSiteDataToBackend(false);
  alert('Website details and photos have been updated and published!');
}

function resetSiteSettings() {
  if (!confirm('Reset website text and photos back to original defaults?')) return;
  appState.siteSettings = { ...defaultSiteSettings };
  localStorage.setItem('timbercraft_site_settings', JSON.stringify(appState.siteSettings));
  populateSiteSettingsForm();
  applySiteSettings();
  syncSiteDataToBackend(false);
  alert('Website details restored to defaults.');
}

function renderAdminQuotes() {
  const tbody = document.getElementById('adminQuotesTbody');
  if (!tbody) return;

  const countBadge = document.getElementById('adminStatQuotesCount');
  if (countBadge) countBadge.innerText = appState.quotes.length;

  tbody.innerHTML = appState.quotes.map(q => `
    <tr class="hover:bg-wood-50/70 border-b border-wood-100 transition">
      <td class="p-3">
        <strong class="text-wood-900 block font-semibold">${q.customerName}</strong>
        <a href="tel:${q.phone}" class="text-amberwood text-xs block">${q.phone}</a>
        <span class="text-wood-500 text-[10px] block">${q.address || q.email || ''}</span>
      </td>
      <td class="p-3">
        <span class="font-semibold text-wood-900 block">${q.productName}</span>
        <span class="text-[11px] text-amberwood">${q.selectedWood}</span>
      </td>
      <td class="p-3 font-mono text-xs">
        ${q.dimensions?.width}W × ${q.dimensions?.height}H × ${q.dimensions?.thickness || ''}T (${q.dimensions?.unit || 'in'})
      </td>
      <td class="p-3 font-bold text-wood-900">${q.estimatedPrice ? '$' + q.estimatedPrice : 'Custom'}</td>
      <td class="p-3">
        <select onchange="updateQuoteStatusAdmin('${q.id}', this.value)" class="text-xs font-bold px-2 py-1 rounded border bg-white outline-none cursor-pointer">
          <option value="New" ${q.status === 'New' ? 'selected' : ''}>New</option>
          <option value="In Progress" ${q.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
          <option value="Completed" ${q.status === 'Completed' ? 'selected' : ''}>Completed</option>
          <option value="Cancelled" ${q.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
        </select>
      </td>
      <td class="p-3 text-right">
        <div class="flex items-center justify-end gap-1.5">
          <a href="https://wa.me/${q.phone.replace(/[^0-9]/g, '')}" target="_blank" class="p-1 rounded bg-emerald-100 text-emerald-700 hover:bg-emerald-200" title="WhatsApp">
            <i class="fa-brands fa-whatsapp"></i>
          </a>
          <button onclick="deleteQuoteAdmin('${q.id}')" class="p-1 rounded bg-red-50 text-red-600 hover:bg-red-100" title="Delete">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function updateQuoteStatusAdmin(id, status) {
  const item = appState.quotes.find(q => q.id === id);
  if (item) {
    item.status = status;
    localStorage.setItem('timbercraft_quotes', JSON.stringify(appState.quotes));
  }
}

function deleteQuoteAdmin(id) {
  if (confirm('Delete this quote inquiry?')) {
    appState.quotes = appState.quotes.filter(q => q.id !== id);
    localStorage.setItem('timbercraft_quotes', JSON.stringify(appState.quotes));
    renderAdminQuotes();
  }
}

function renderAdminProductsTable() {
  const tbody = document.getElementById('adminProductsTbody');
  if (!tbody) return;

  const countBadge = document.getElementById('adminStatCatalogCount');
  if (countBadge) countBadge.innerText = appState.products.length;

  tbody.innerHTML = appState.products.map(p => `
    <tr class="hover:bg-wood-50/70 border-b border-wood-100 transition">
      <td class="p-3 flex items-center gap-3">
        <img src="${p.images[0]}" class="w-10 h-10 object-cover rounded-lg border border-wood-200">
        <div>
          <strong class="text-wood-900 block font-semibold">${p.name}</strong>
          <span class="text-wood-500 text-[11px]">${p.categoryName}</span>
        </div>
      </td>
      <td class="p-3 font-bold text-wood-900">$${p.basePrice}</td>
      <td class="p-3 text-wood-600 text-xs">${p.woodTypes.join(', ')}</td>
      <td class="p-3 text-right">
        <div class="flex items-center justify-end gap-1.5">
          <button onclick="openEditProductModal('${p.id}')" class="p-1.5 rounded bg-wood-100 text-wood-800 hover:bg-wood-200" title="Edit Design">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
          <button onclick="deleteProductAdmin('${p.id}')" class="p-1.5 rounded bg-red-50 text-red-600 hover:bg-red-100" title="Delete Design">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function deleteProductAdmin(id) {
  if (confirm('Delete this design from online catalog?')) {
    appState.products = appState.products.filter(p => p.id !== id);
    localStorage.setItem('timbercraft_products', JSON.stringify(appState.products));
    renderAdminProductsTable();
    renderProducts();
    populateWebsiteDesignDropdown(appState.selectedQuoteCategory);
    syncSiteDataToBackend(false);
  }
}

function openAddProductModal() {
  document.getElementById('prodModalTitle').innerText = 'Add New Design Item';
  document.getElementById('editProdId').value = '';
  document.getElementById('newProdTitle').value = '';
  document.getElementById('newProdCategory').value = 'doors';
  document.getElementById('newProdPrice').value = 450;
  document.getElementById('newProdWoods').value = 'Teak (තේක්ක), Nadun (නැදුන්), Jak (කොස්)';
  const defaultImg = 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80';
  document.getElementById('newProdImg').value = defaultImg;
  document.getElementById('prodImgPreview').src = defaultImg;
  document.getElementById('newProdDesc').value = '';
  document.getElementById('newProdFeatured').checked = false;
  document.getElementById('prodImgFileInput').value = '';
  document.getElementById('adminAddProductModal')?.classList.remove('hidden');
}

function openEditProductModal(id) {
  const p = appState.products.find(item => item.id === id);
  if (!p) return;
  document.getElementById('prodModalTitle').innerText = 'Edit Design Item';
  document.getElementById('editProdId').value = p.id;
  document.getElementById('newProdTitle').value = p.name;
  document.getElementById('newProdCategory').value = p.category;
  document.getElementById('newProdPrice').value = p.basePrice;
  document.getElementById('newProdWoods').value = (p.woodTypes || []).join(', ');
  document.getElementById('newProdImg').value = p.images?.[0] || '';
  document.getElementById('prodImgPreview').src = p.images?.[0] || '';
  document.getElementById('newProdDesc').value = p.shortDescription || p.fullDescription || '';
  document.getElementById('newProdFeatured').checked = Boolean(p.isFeatured);
  document.getElementById('prodImgFileInput').value = '';
  document.getElementById('adminAddProductModal')?.classList.remove('hidden');
}

function closeAddProductModal() {
  const modal = document.getElementById('adminAddProductModal');
  if (modal) modal.classList.add('hidden');
}

function handleAddProductSubmit(e) {
  e.preventDefault();
  const editId = document.getElementById('editProdId')?.value;
  const name = document.getElementById('newProdTitle')?.value.trim();
  const cat = document.getElementById('newProdCategory')?.value;
  const price = parseFloat(document.getElementById('newProdPrice')?.value) || 450;
  const woods = document.getElementById('newProdWoods')?.value || 'Teak (තේක්ක)';
  const img = document.getElementById('newProdImg')?.value.trim() || 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80';
  const desc = document.getElementById('newProdDesc')?.value.trim() || 'Custom solid wood piece.';
  const isFeatured = Boolean(document.getElementById('newProdFeatured')?.checked);

  const catNames = {
    doors: 'Doors',
    windows: 'Windows',
    frames: 'Door Frames',
    beds: 'Beds',
    other: 'Other Furniture'
  };

  if (editId) {
    appState.products = appState.products.map(p => {
      if (p.id !== editId) return p;
      return {
        ...p,
        name,
        category: cat,
        categoryName: catNames[cat] || 'Wood Item',
        woodTypes: woods.split(',').map(s => s.trim()).filter(Boolean),
        basePrice: price,
        shortDescription: desc,
        fullDescription: desc,
        images: [img],
        isFeatured
      };
    });
  } else {
    const newP = {
      id: 'prod-' + Date.now(),
      name,
      category: cat,
      categoryName: catNames[cat] || 'Wood Item',
      woodTypes: woods.split(',').map(s => s.trim()).filter(Boolean),
      defaultDimensions: { width: 36, height: 84, thickness: 1.75, unit: 'inches' },
      basePrice: price,
      shortDescription: desc,
      fullDescription: desc,
      images: [img],
      isFeatured
    };
    appState.products.unshift(newP);
  }

  localStorage.setItem('timbercraft_products', JSON.stringify(appState.products));
  closeAddProductModal();
  renderAdminProductsTable();
  renderProducts();
  populateWebsiteDesignDropdown(appState.selectedQuoteCategory);
  syncSiteDataToBackend(false);
  alert(editId ? 'Design updated and published!' : 'New design successfully added to your catalog!');
}
