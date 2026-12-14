/**
 * Sample Seed Data for TimberCraft Woodwork
 * 6-8 Products per category with authentic Sri Lankan & Tropical Hardwood selections
 */

const sampleProducts = [
  // ================= CATEGORY: DOORS (8 products) =================
  {
    id: "door-01",
    name: "Architectural Teak Pivot Entry Door",
    category: "doors",
    categoryName: "Doors",
    woodTypes: ["Teak (තේක්ක)", "Nadun (නැදුන්)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 48, height: 96, thickness: 2.25, unit: "inches" },
    basePrice: 850,
    shortDescription: "Grand pivot entry door crafted from aged Ceylon Teak with integrated vertical handle and precision German pivot hardware.",
    fullDescription: "Make a striking first impression with our signature Architectural Pivot Door. Constructed with multi-layer kiln-seasoned core to eliminate warping under tropical humidity. Sealed with hydrophobic UV matte polyurethane.",
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: true,
    availableFinishes: ["Natural Matte Oil", "Satin Polyurethane", "Dark Walnut Stain", "Raw Teak Look"]
  },
  {
    id: "door-02",
    name: "Traditional Hand-Carved Temple Motif Door",
    category: "doors",
    categoryName: "Doors",
    woodTypes: ["Nadun (නැදුන්)", "Jak (කොස්)", "Teak (තේක්ක)"],
    defaultDimensions: { width: 38, height: 84, thickness: 1.75, unit: "inches" },
    basePrice: 680,
    shortDescription: "Intricate floral and lotus woodcarvings hand-chiselled by master generational craftsmen into premium seasoned Nadun hardwood.",
    fullDescription: "Honoring centuries-old traditional carpentry, each panel is deeply hand-carved with traditional Sri Lankan floral rosettes and swan/lotus motifs. Ideal for main puja rooms or distinctive cultural villas.",
    images: [
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: true,
    availableFinishes: ["Antique Wax Polish", "Deep Amber Varnish", "Semi-Gloss Lacquer"]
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
    fullDescription: "Designed for contemporary tropical modern architecture. Features concealed fastener joinery that permits natural wood breathability while maintaining strict geometric alignment.",
    images: [
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Natural Teak Satin", "Ebony Charcoal Stain", "Clear Protective Coat"]
  },
  {
    id: "door-04",
    name: "Classic French Double Glass Door",
    category: "doors",
    categoryName: "Doors",
    woodTypes: ["Mahogany (මහෝගනී)", "Teak (තේක්ක)", "Jak (කොස්)"],
    defaultDimensions: { width: 60, height: 84, thickness: 1.75, unit: "inches" },
    basePrice: 740,
    shortDescription: "Pair of 10-lite divided glass doors framed with hand-profiled solid mahogany stiles and rails.",
    fullDescription: "Brings abundant natural light between living verandas and interior spaces. Fitted with 6mm beveled tempered glass panes, acoustic perimeter rubber gaskets, and brass mortise hardware.",
    images: [
      "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: true,
    availableFinishes: ["Pure White Enamel", "Mahogany Cherry Glow", "Natural Clear Varnish"]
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
    fullDescription: "Solid seasoned timber floating panels that never crack with season changes. Superb sound isolation (STC 34) and timeless colonial estate elegance.",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Warm Honey Varnish", "Dark Walnut", "Clear Polyurethane"]
  },
  {
    id: "door-06",
    name: "Rustic Solid Sliding Barn Door",
    category: "doors",
    categoryName: "Doors",
    woodTypes: ["Mara (මාර)", "Teak (තේක්ක)", "Nadun (නැදුන්)"],
    defaultDimensions: { width: 42, height: 88, thickness: 1.75, unit: "inches" },
    basePrice: 490,
    shortDescription: "Z-brace solid wood barn door equipped with heavy-duty black matte carbon steel sliding track.",
    fullDescription: "Space-saving sliding barn door perfect for master bathrooms, walk-in closets, or pantry dividers. Highlights rich natural sapwood streaks and rustic timber character.",
    images: [
      "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Distressed Rustic Oil", "Dark Weathered Charcoal", "Natural Satin"]
  },
  {
    id: "door-07",
    name: "Louvered Plantation Shutter Door",
    category: "doors",
    categoryName: "Doors",
    woodTypes: ["Jak (කොස්)", "Teak (තේක්ක)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 32, height: 80, thickness: 1.5, unit: "inches" },
    basePrice: 410,
    shortDescription: "Full-height angled timber louvers promoting natural cross-breeze airflow while ensuring privacy.",
    fullDescription: "Essential for tropical laundry rooms, wardrobes, and balcony hallways. Every louver is individually tenoned into the stiles to prevent drooping over decades.",
    images: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Natural Jak Golden Yellow", "Matte White", "Light Walnut"]
  },
  {
    id: "door-08",
    name: "Soundproof Acoustic Bedroom Door",
    category: "doors",
    categoryName: "Doors",
    woodTypes: ["Nadun (නැදුන්)", "Teak (තේක්ක)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 36, height: 84, thickness: 2.0, unit: "inches" },
    basePrice: 590,
    shortDescription: "Heavy high-density solid wood construction with automatic drop-down bottom seal for total privacy.",
    fullDescription: "Crafted specifically for modern residences near traffic, home theaters, and executive study rooms. Features dual perimeter acoustic seals and solid 50mm seasoned timber core.",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Espresso Dark Brown", "Natural Teak Glow", "Satin Clear Poly"]
  },

  // ================= CATEGORY: WINDOWS (7 products) =================
  {
    id: "win-01",
    name: "Colonial Casement Window with Louver Shutters",
    category: "windows",
    categoryName: "Windows",
    woodTypes: ["Jak (කොස්)", "Teak (තේක්ක)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 48, height: 60, thickness: 2.0, unit: "inches" },
    basePrice: 420,
    shortDescription: "Dual-sash casement window flanked by external folding louvered timber shutters and solid brass stays.",
    fullDescription: "The quintessence of Geoffrey Bawa inspired tropical architecture. Allows gentle monsoon rain deflection with open louvers while keeping interiors cool and shaded.",
    images: [
      "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: true,
    availableFinishes: ["Classic Jak Golden Tone", "Deep Teak Stain", "Heritage Off-White"]
  },
  {
    id: "win-02",
    name: "Arched Top Church Glass Window",
    category: "windows",
    categoryName: "Windows",
    woodTypes: ["Nadun (නැදුන්)", "Teak (තේක්kha)"],
    defaultDimensions: { width: 36, height: 72, thickness: 2.25, unit: "inches" },
    basePrice: 620,
    shortDescription: "Custom steam-bent solid hardwood arch framing with custom mullion pattern and insulated glass.",
    fullDescription: "A masterwork of curved joinery. Our master craftsmen bend and tongue-groove solid hardwood curves with zero seam distortion. Accommodates stained or tinted security glass.",
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: true,
    availableFinishes: ["Antique Walnut", "Natural Clear Lacquer"]
  },
  {
    id: "win-03",
    name: "Contemporary 3-Panel Sliding Window",
    category: "windows",
    categoryName: "Windows",
    woodTypes: ["Teak (තේක්ක)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 72, height: 48, thickness: 1.75, unit: "inches" },
    basePrice: 510,
    shortDescription: "Ultra-smooth sliding wooden sash on stainless steel bottom tracks with recessed brass handles.",
    fullDescription: "Combines the warm tactile richness of natural hardwood with the effortless glide of precision engineered roller carriages. Weatherproof wool pile insulation on all tracks.",
    images: [
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Natural Teak Matt", "Dark Ebony", "Teak Honey Oil"]
  },
  {
    id: "win-04",
    name: "Classic Awning / Top-Hung Window",
    category: "windows",
    categoryName: "Windows",
    woodTypes: ["Jak (කොස්)", "Mara (මාර)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 36, height: 24, thickness: 1.5, unit: "inches" },
    basePrice: 260,
    shortDescription: "Rain-safe outward tilting sash for bathroom and high wall cross-ventilation.",
    fullDescription: "Can stay open during gentle rainfall without water entering. Features solid brass friction stays and dual compression gaskets against humidity.",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Natural Varnish", "Marine Grade UV Polyurethane"]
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
    fullDescription: "Creates an immersive wrap-around garden or ocean view. Built with structural solid teak corner posts capable of supporting roof loads without deflection.",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Natural Golden Teak", "Satin Clear Coat"]
  },
  {
    id: "win-06",
    name: "Traditional Sri Lankan 'Pila' Center-Pivot Window",
    category: "windows",
    categoryName: "Windows",
    woodTypes: ["Jak (කොස්)", "Nadun (නැදුන්)"],
    defaultDimensions: { width: 40, height: 48, thickness: 1.75, unit: "inches" },
    basePrice: 380,
    shortDescription: "Central vertical pivot axis sash opening 180 degrees to direct the garden breeze.",
    fullDescription: "A nostalgic classic found in authentic Sri Lankan manor houses (Walauwas). Rotates 360 degrees for easy cleaning from inside and maximum wind scooping.",
    images: [
      "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Traditional Beeswax Polish", "Jak Amber Gloss"]
  },
  {
    id: "win-07",
    name: "Geometric Transom Window & Fanlight",
    category: "windows",
    categoryName: "Windows",
    woodTypes: ["Teak (තේක්ක)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 36, height: 18, thickness: 1.5, unit: "inches" },
    basePrice: 195,
    shortDescription: "Decorative sunburst or diamond grille transom placed over door headers.",
    fullDescription: "Hand-mortised delicate wooden muntins dividing colored or frosted glass. Accentuates high ceilings and transfers soft ambient daylight into hallways.",
    images: [
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Antique Teak", "Natural Mahogany", "Enamel Satin"]
  },

  // ================= CATEGORY: DOOR FRAMES & CASINGS (6 products) =================
  {
    id: "frame-01",
    name: "Heavy-Duty 4\"x3\" Solid Teak Door Frame",
    category: "frames",
    categoryName: "Door Frames",
    woodTypes: ["Teak (තේක්ක)", "Jak (කොස්)", "Nadun (නැදුන්)"],
    defaultDimensions: { width: 38, height: 86, thickness: 4.0, unit: "inches" },
    basePrice: 220,
    shortDescription: "Full solid wood door frame with precision CNC single rebate and termite-resistant primer treatment.",
    fullDescription: "Milled from 100% heartwood timbers. Deep 4\" wall seating ensures a rock-solid anchor for heavy pivot or solid wood entry doors. Includes factory-cut mortise and tenon header joints.",
    images: [
      "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: true,
    availableFinishes: ["Raw Calibrated Sawn", "Smooth Sanded Ready for Stain", "Prefinished Teak Poly"]
  },
  {
    id: "frame-02",
    name: "5\"x3\" Double Rebate Frame for Flyscreen & Door",
    category: "frames",
    categoryName: "Door Frames",
    woodTypes: ["Jak (කොස්)", "Teak (තේක්ක)", "Mara (මාර)"],
    defaultDimensions: { width: 40, height: 86, thickness: 5.0, unit: "inches" },
    basePrice: 290,
    shortDescription: "Dual stepped rebate profile allowing simultaneous mounting of a solid main door and a secondary security/mesh door.",
    fullDescription: "A must-have for tropical homes to allow cool evening air circulation while keeping insects out. Built extra wide to bridge plastered brickwork neatly.",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Sanded Fine (P180)", "Teak Stain Sealed", "Dark Mahogany Finish"]
  },
  {
    id: "frame-03",
    name: "Moulded Architectural Architrave Casing Kit",
    category: "frames",
    categoryName: "Door Frames",
    woodTypes: ["Mahogany (මහෝගනී)", "Teak (තේක්ක)"],
    defaultDimensions: { width: 3.5, height: 90, thickness: 0.75, unit: "inches" },
    basePrice: 130,
    shortDescription: "Set of 3 decorative face moulding trims with elegant colonial Roman curves to conceal wall gaps.",
    fullDescription: "Transforms an ordinary door opening into a high-end architectural portal. Precision-moulded with zero knife marks and matched timber grain.",
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Stained & Lacquered", "Pure White Satin", "Raw Wood"]
  },
  {
    id: "frame-04",
    name: "Carved Header Door Frame with Bullseye Rosettes",
    category: "frames",
    categoryName: "Door Frames",
    woodTypes: ["Nadun (නැදුන්)", "Teak (තේක්ක)"],
    defaultDimensions: { width: 42, height: 88, thickness: 4.5, unit: "inches" },
    basePrice: 340,
    shortDescription: "Ornamental top lintel frame featuring hand-turned rosette corner blocks and fluted side jambs.",
    fullDescription: "Imbues hallways and entrances with majestic period charm. Often paired with our traditional temple doors or luxury office double doors.",
    images: [
      "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: true,
    availableFinishes: ["Antique Brown Wax", "Natural Golden Glow"]
  },
  {
    id: "frame-05",
    name: "Concealed Secret Flush Door Frame Sub-assembly",
    category: "frames",
    categoryName: "Door Frames",
    woodTypes: ["Teak (තේක්ක)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 36, height: 84, thickness: 3.5, unit: "inches" },
    basePrice: 280,
    shortDescription: "Frameless frameless profile designed to plaster flush with wall sheetrock or masonry.",
    fullDescription: "For ultra-clean minimalist interiors where the door seems to disappear seamlessly into the wall when closed. Uses hidden 3D adjustable pivot hinges.",
    images: [
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Pre-primed for Paint", "Clear Matte Hardwood"]
  },
  {
    id: "frame-06",
    name: "Exterior Weather-Bar Beveled Window Sill & Frame",
    category: "frames",
    categoryName: "Door Frames",
    woodTypes: ["Jak (කොස්)", "Teak (තේක්ක)"],
    defaultDimensions: { width: 52, height: 64, thickness: 4.0, unit: "inches" },
    basePrice: 240,
    shortDescription: "Integrated sloping drip sill window frame designed to shed heavy monsoon driving rains.",
    fullDescription: "Features an engineered bottom drip-groove that stops water capillary action before it can penetrate interior plaster walls. Made from rot-proof Jak or Teak.",
    images: [
      "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Clear Marine Seal", "Exterior Wood Stain"]
  },

  // ================= CATEGORY: BEDS (7 products) =================
  {
    id: "bed-01",
    name: "Minimalist Floating Teak King Platform Bed",
    category: "beds",
    categoryName: "Beds",
    woodTypes: ["Teak (තේක්ක)", "Nadun (නැදුන්)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 76, height: 42, thickness: 80, unit: "inches" },
    basePrice: 1150,
    shortDescription: "Recessed cantilever base that gives an ethereal floating appearance, with integrated soft-close nightstand ledges.",
    fullDescription: "Crafted with 100% solid timber slatted deck for superior orthopedic mattress support and airflow. The low-profile headboard showcases unbroken continuous wood grain patterns across 6.5 feet.",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: true,
    availableFinishes: ["Natural Danish Oil", "Satin Honey Teak", "Dark Mocha Walnut"]
  },
  {
    id: "bed-02",
    name: "Colonial 4-Poster Canopy Bed",
    category: "beds",
    categoryName: "Beds",
    woodTypes: ["Nadun (නැදුන්)", "Mahogany (මහෝගනී)", "Teak (තේක්ක)"],
    defaultDimensions: { width: 78, height: 86, thickness: 82, unit: "inches" },
    basePrice: 1450,
    shortDescription: "Majestic four turned-pillar canopy bed with delicate finials and traditional hand-carved crest.",
    fullDescription: "A breathtaking centerpiece inspired by Galle Fort colonial estates. Posts are turned from single solid hardwood logs and joined with heavy internal steel knockdown bolts for generations of wobble-free rigidity.",
    images: [
      "https://images.unsplash.com/photo-1582582621959-48d27397dc69?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: true,
    availableFinishes: ["Antique Polished Wax", "Gloss Mahogany", "Dark Royal Teak"]
  },
  {
    id: "bed-03",
    name: "Hydraulic Lift-Up Storage Bed with Live Edge Headboard",
    category: "beds",
    categoryName: "Beds",
    woodTypes: ["Mara (මාර)", "Teak (තේක්ක)"],
    defaultDimensions: { width: 72, height: 48, thickness: 80, unit: "inches" },
    basePrice: 1280,
    shortDescription: "Full live edge organic wood slab headboard with powerful gas-lift pistons revealing 700L of concealed dust-free storage.",
    fullDescription: "Maximizes luxury bedroom space without compromising on natural timber aesthetics. The German gas struts allow effortless lifting of even the heaviest 12-inch latex mattress.",
    images: [
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Natural Clear Oil highlighting Live Edge", "Satin Polyurethane"]
  },
  {
    id: "bed-04",
    name: "Japanese Tatami Low Platform Bed",
    category: "beds",
    categoryName: "Beds",
    woodTypes: ["Teak (තේක්ක)", "Jak (කොස්)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 84, height: 26, thickness: 88, unit: "inches" },
    basePrice: 980,
    shortDescription: "Extended outer perimeter border framing creating a serene, grounded Zen aesthetic in solid timber.",
    fullDescription: "Features traditional Japanese interlocking finger and bridle joinery without exposed screws. The wide perimeter timber ledge doubles as a place to rest books or morning tea.",
    images: [
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Natural Teak Matte", "Charcoal Sumi Stain", "Light Amber Oak"]
  },
  {
    id: "bed-05",
    name: "Hand-Woven Rattan Cane & Teak Bed",
    category: "beds",
    categoryName: "Beds",
    woodTypes: ["Teak (තේක්ක)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 74, height: 46, thickness: 80, unit: "inches" },
    basePrice: 1090,
    shortDescription: "Curved bentwood teak frame inlaid with natural hand-woven Sri Lankan hexagonal cane rattan.",
    fullDescription: "The rattan webbing provides gentle elastic back support while allowing pleasant air circulation on warm tropical nights. Framed in sculpted rounded solid teak timbers.",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: true,
    availableFinishes: ["Natural Teak with Blond Cane", "Vintage Smoked Cane"]
  },
  {
    id: "bed-06",
    name: "Solid Wood Double Bunk Bed with Safety Stairs",
    category: "beds",
    categoryName: "Beds",
    woodTypes: ["Mahogany (මහෝගනී)", "Jak (කොස්)", "Mara (මාර)"],
    defaultDimensions: { width: 44, height: 68, thickness: 80, unit: "inches" },
    basePrice: 870,
    shortDescription: "Ultra-sturdy twin-over-twin or twin-over-full bunk bed with built-in storage drawer stairs.",
    fullDescription: "Tested to hold over 500 lbs per tier. Smooth rounded corners, non-toxic food-grade water-based sealers, and convertibility into two standalone adult single beds later.",
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Natural Mahogany", "Honey Amber", "Chalk White Solid"]
  },
  {
    id: "bed-07",
    name: "Upholstered Velvet & Solid Nadun Wingback Bed",
    category: "beds",
    categoryName: "Beds",
    woodTypes: ["Nadun (නැදුන්)", "Teak (තේක්ක)"],
    defaultDimensions: { width: 78, height: 54, thickness: 84, unit: "inches" },
    basePrice: 1320,
    shortDescription: "Carved dark timber outer exoskeleton frame hugging plush stain-resistant diamond-tufted velvet.",
    fullDescription: "The best of both worlds: tactile wooden architectural framing with luxurious cozy cushioning for late-night reading. Custom upholstery fabric options available.",
    images: [
      "https://images.unsplash.com/photo-1582582621959-48d27397dc69?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Dark Espresso Stain", "Antique Nadun Hand Rubbed"]
  },

  // ================= CATEGORY: OTHER FURNITURE (7 products) =================
  {
    id: "oth-01",
    name: "10-Seater Live Edge Solid Mara Dining Table",
    category: "other",
    categoryName: "Other Furniture",
    woodTypes: ["Mara (මාර)", "Nadun (නැදුන්)", "Teak (තේක්ක)"],
    defaultDimensions: { width: 42, height: 30, thickness: 108, unit: "inches" },
    basePrice: 1650,
    shortDescription: "Single contiguous 3-inch thick hardwood slab preserving natural bark contours, paired with heavy timber trestle legs.",
    fullDescription: "Each dining slab is hand-selected, kiln dried over 8 weeks to 9% equilibrium moisture, and filled with transparent or tinted epoxy resin where natural voids occur. Finished with heat and stain-resistant satin topcoat.",
    images: [
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: true,
    availableFinishes: ["Natural Live Edge Satin Oil", "Matte Poly Shield"]
  },
  {
    id: "oth-02",
    name: "Solid Teak 4-Door Louvered Wardrobe Armoire",
    category: "other",
    categoryName: "Other Furniture",
    woodTypes: ["Teak (තේක්ක)", "Jak (කොස්)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 78, height: 82, thickness: 24, unit: "inches" },
    basePrice: 1850,
    shortDescription: "Spacious luxury wardrobe with internal cedar-scented drawers, heavy hanging rail, and louvered doors.",
    fullDescription: "Crafted to withstand humid tropical conditions without clothing mildew. The natural oils of Teak and cedar interior lining naturally repel moths and silverfish.",
    images: [
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: true,
    availableFinishes: ["Warm Amber Varnish", "Classic Teak Natural Wax"]
  },
  {
    id: "oth-03",
    name: "Executive Waterfall Edge Office Desk",
    category: "other",
    categoryName: "Other Furniture",
    woodTypes: ["Nadun (නැදුන්)", "Teak (තේක්ක)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 36, height: 30, thickness: 72, unit: "inches" },
    basePrice: 1100,
    shortDescription: "Dramatic 45-degree mitered waterfall edge that flows seamlessly from top into side leg panel, with hidden cable routing.",
    fullDescription: "Built for senior executives and luxury home studies. Concealed flip-top power port wells, soft-close velvet lined drawers, and book-matched timber grain.",
    images: [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Dark Walnut Tone", "Natural Teak Satin"]
  },
  {
    id: "oth-04",
    name: "Sculptural Solid Wood Coffee Table with Glass Top",
    category: "other",
    categoryName: "Other Furniture",
    woodTypes: ["Teak (තේක්ක)", "Mara (මාර)"],
    defaultDimensions: { width: 38, height: 17, thickness: 50, unit: "inches" },
    basePrice: 480,
    shortDescription: "Organic interlocking sculpted wood base supporting a heavy 12mm tempered beveled glass top.",
    fullDescription: "A showstopping conversation piece for your living room. The dynamic timber base is hand-shaped using traditional spokeshaves and sanders to achieve fluid curvilinear forms.",
    images: [
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Natural Amber Teak", "Bleached Light Sand", "Charcoal Stain"]
  },
  {
    id: "oth-05",
    name: "Architectural Slatted TV Media Credenza",
    category: "other",
    categoryName: "Other Furniture",
    woodTypes: ["Mahogany (මහෝගනී)", "Teak (තේක්ක)"],
    defaultDimensions: { width: 80, height: 22, thickness: 18, unit: "inches" },
    basePrice: 790,
    shortDescription: "Tambour slatted sliding doors that allow infrared remote signals and airflow while concealing gaming consoles.",
    fullDescription: "Designed for modern living rooms. Solid wood slatted doors glide smoothly along internal tracks. Cable raceways behind every bay for neat concealment.",
    images: [
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Warm Caramel Mahogany", "Satin Black Charcoal", "Teak Honey"]
  },
  {
    id: "oth-06",
    name: "Custom Kitchen Island Solid Wood Butcher Block",
    category: "other",
    categoryName: "Other Furniture",
    woodTypes: ["Teak (තේක්ක)", "Nadun (නැදුන්)"],
    defaultDimensions: { width: 40, height: 36, thickness: 68, unit: "inches" },
    basePrice: 1250,
    shortDescription: "End-grain solid teak food-safe butcher block prep island with deep spice drawers and pot racks.",
    fullDescription: "End-grain construction is gentle on kitchen knife blades and self-healing. Sealed exclusively with non-toxic organic beeswax and mineral oils.",
    images: [
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["100% Organic Food-Safe Oil & Beeswax"]
  },
  {
    id: "oth-07",
    name: "Heritage Entryway Console Table with Brass Accents",
    category: "other",
    categoryName: "Other Furniture",
    woodTypes: ["Jak (කොස්)", "Nadun (නැදුන්)", "Mahogany (මහෝගනී)"],
    defaultDimensions: { width: 14, height: 32, thickness: 54, unit: "inches" },
    basePrice: 420,
    shortDescription: "Slender hallway console featuring tapered saber legs, dovetail jointed drawers, and antique solid brass pulls.",
    fullDescription: "Narrow footprint tailored for entrance foyers. Offers dual keys/mail drawers with traditional wooden drawer slides that improve with age.",
    images: [
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80"
    ],
    isFeatured: false,
    availableFinishes: ["Traditional French Polish", "Antique Golden Jak"]
  }
];

const sampleMaterials = [
  {
    id: "mat-teak",
    name: "Ceylon Teak (තේක්ක)",
    scientificName: "Tectona grandis",
    rating: 5,
    durability: "Class 1: Extreme (50+ years)",
    hardness: "1,155 lbf (Janka)",
    grain: "Straight to slightly wavy with prominent coarse texture and golden luster",
    color: "Warm golden honey darkening into deep rich bronze amber with age",
    termiteResistance: "Impervious to termites, beetles, and marine borers due to natural silica & tectoquinone oils",
    bestUses: ["Main Entrance Doors", "Outdoor Furniture", "Luxury Platform Beds", "Water-resistant Bathroom Vanities"],
    image: "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=800&q=80",
    description: "The indisputable king of hardwoods. High natural oil content makes Teak dimensionally stable even in heavy tropical monsoons."
  },
  {
    id: "mat-jak",
    name: "Ceylon Jak / Kos (කොස්)",
    scientificName: "Artocarpus heterophyllus",
    rating: 5,
    durability: "Class 1: Exceptional (Centuries proven in traditional Sri Lankan homes)",
    hardness: "1,220 lbf (Janka)",
    grain: "Interlocked grain, medium to coarse texture, develops an exquisite antique glow",
    color: "Bright yellow when freshly sawn, transforming gracefully into deep mahogany brown over time",
    termiteResistance: "Very High natural tannin resistance to subterranean termites and fungal rot",
    bestUses: ["Heavy Duty Door & Window Frames (උළුවහු)", "Sashes & Casements", "Traditional Heritage Furniture"],
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    description: "Revered in Sri Lankan architectural culture for centuries. Known locally as the premier timber for window and door frames due to virtually zero shrinkage."
  },
  {
    id: "mat-nadun",
    name: "Ceylon Nadun (නැදුන්)",
    scientificName: "Pericopsis mooniana",
    rating: 5,
    durability: "Class 1: Super Heavy Hardwood",
    hardness: "1,680 lbf (Janka)",
    grain: "Magnificent fiddle-back and ribbon figure, extremely dense and silky when polished",
    color: "Dark olive brown to purple-brown with striking contrasting black bands",
    termiteResistance: "Maximum possible resistance; practically immune to decay and insect damage",
    bestUses: ["Intricate Hand-Carved Masterpiece Doors", "Luxury 4-Poster Beds", "Prestige Dining Tables", "Heirloom Furniture"],
    image: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=800&q=80",
    description: "The jewel of tropical luxury timber. Nadun takes an incomparable glass-like sheen when French polished and is prized for museum-grade heirloom furniture."
  },
  {
    id: "mat-mahogany",
    name: "Honduras / Swietenia Mahogany (මහෝගනී)",
    scientificName: "Swietenia macrophylla",
    rating: 4,
    durability: "Class 2: High (30+ years indoors)",
    hardness: "900 lbf (Janka)",
    grain: "Straight, even, and consistent fine grain with superb workability",
    color: "Reddish brown to deep wine red, developing an unmistakable luminescent chatoyancy",
    termiteResistance: "Moderately high; requires kiln seasoning and anti-borer priming for outdoor use",
    bestUses: ["Classic French Doors", "Colonial Wardrobes", "Bedroom Furniture", "Architraves & Interior Mouldings"],
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
    description: "Loved by carpenters worldwide for crisp carving definition and smooth sanding. Perfect for sophisticated indoor joinery and bedroom suites."
  },
  {
    id: "mat-mara",
    name: "Rain Tree / Mara (මාර)",
    scientificName: "Samanea saman",
    rating: 4,
    durability: "Class 2: Durable",
    hardness: "1,050 lbf (Janka)",
    grain: "Bold wild swirling grain with distinct demarcation between golden sapwood and chocolate heartwood",
    color: "Golden walnut brown with dramatic caramel and dark streaks",
    termiteResistance: "High heartwood resistance to rot and termites",
    bestUses: ["Live Edge Dining Tables", "Rustic Sliding Barn Doors", "Modern Accent Benches", "Floating Shelves"],
    image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80",
    description: "Famous for massive continuous tree slabs. Mara's swirling dramatic figures make every dining table and live edge centerpiece a one-of-a-kind natural artwork."
  }
];

const sampleProjects = [
  {
    id: "proj-01",
    title: "Luxury Eco-Villa Pivot Entrance & Glazed Frames",
    client: "Villa Serendipity, Mirissa Coast",
    category: "doors",
    year: "2025",
    woodUsed: "Grade A Ceylon Teak",
    summary: "Crafted 12-foot oversized pivot main door and 28 matching casement frames designed to withstand intense ocean salt spray.",
    beforeImg: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "proj-02",
    title: "Colonial Manor Restoration & 4-Poster Beds",
    client: "Heritage Walauwa Estate, Kandy",
    category: "beds",
    year: "2024",
    woodUsed: "Aged Nadun & Jak Hardwood",
    summary: "Restored historical door casings and hand-carved four king-size colonial four-poster canopy beds faithfully matching 19th-century archives.",
    beforeImg: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1582582621959-48d27397dc69?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "proj-03",
    title: "Contemporary Minimalist Residence Full Joinery Package",
    client: "Private Residence, Colombo 07",
    category: "other",
    year: "2025",
    woodUsed: "Teak & Honduras Mahogany",
    summary: "Complete architectural woodwork suite: 18 flush concealed doors, 10-seater live edge dining table, and custom kitchen island.",
    beforeImg: "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "proj-04",
    title: "Boutique Hotel Louvered Windows & Balcony Doors",
    client: "The River Retreat, Bentota",
    category: "windows",
    year: "2024",
    woodUsed: "Kiln-Dried Jak Wood",
    summary: "Fabricated 44 double-shutter louvered window assemblies with rain-drip sills providing passive natural cooling for guest suites.",
    beforeImg: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=800&q=80"
  }
];

module.exports = {
  sampleProducts,
  sampleMaterials,
  sampleProjects
};
