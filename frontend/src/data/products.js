/**
 * Structured mock product catalog for Mr.Designer (Frontend-Only).
 *
 * HOW TO ADD A NEW PRODUCT:
 * Add an object to `PRODUCTS` following the schema below.
 * Place local images in `public/images/` (or `public/`) and reference them as `/images/filename.jpg`.
 * When a real backend is connected later, replace `getAllProducts()` / `getProductBySlug()`
 * with API calls while keeping the exact same data shape.
 */

const PRODUCTS_STORAGE_KEY = 'mr_designer_products';

export const PRODUCTS = [
  // ═══════════════════════════════════════════
  // A. PRINTING SERVICES
  // ═══════════════════════════════════════════
  {
    id: 1,
    slug: 'luxury-matte-visiting-cards',
    name: 'Luxury Matte Visiting Cards',
    category: 'printing-services',
    subcategory: 'visiting-cards',
    shortDescription: '400 GSM velvet-matte business cards with crisp raised spot UV accents.',
    description:
      'Make an unforgettable first impression with our flagship 400 GSM matte-laminated visiting cards. Printed on precision digital offset presses with razor-sharp typography, rich deep blacks, and optional gold foil or raised spot UV highlights on your logo.',
    price: 699,
    discountPrice: 499,
    images: ['/Business-card.jpg', '/img3_.jpg', '/images/digital-printing.jpg'],
    specifications: {
      Material: '400 GSM Art Card / Velvet Matte',
      'Standard Size': '3.5 × 2 inches (89 × 51 mm)',
      Printing: 'CMYK Double-Sided HD Print',
      Finish: 'Matte Lamination / Spot UV Optional',
      'Pack Quantity': '100 / 250 / 500 Cards',
      Turnaround: '2–3 Business Days',
    },
    variants: {
      paper: ['350 GSM Classic Matte', '400 GSM Velvet Matte', 'Textured Cotton 380 GSM'],
      finish: ['Standard Matte', 'Spot UV Highlight', 'Gold Foil Accent'],
      pack: ['100 Cards', '250 Cards', '500 Cards'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Name / Company / Contact Details Note',
      textPlaceholder: 'e.g., Front: Logo & Name, Back: Phone, Email, Address',
      allowFileHint: true,
    },
    isFeatured: true,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.9,
    reviewCount: 142,
    createdAt: '2026-10-12',
  },
  {
    id: 2,
    slug: 'royal-wedding-invitation-cards',
    name: 'Royal Wedding Invitation Cards',
    category: 'printing-services',
    subcategory: 'invitation-cards',
    shortDescription: 'Elegant textured wedding & festive invitation suites with foil borders.',
    description:
      'Celebrate milestone moments with custom-crafted invitation cards. Printed on shimmering pearl or classic matte cardstock with intricate borders, matching envelopes, and optional RSVP inserts tailored to your event theme.',
    price: 1199,
    discountPrice: 899,
    images: ['/weddingCard.jpg', '/images/pamphlet-poster.jpg', '/Business-card.jpg'],
    specifications: {
      Material: '300 GSM Metallic Pearl / Matte Card',
      Size: '5 × 7 inches (Envelope Included)',
      Printing: 'Rich CMYK + Metallic Foil Option',
      'Pack Size': '50 Cards + Envelopes',
      Turnaround: '4–5 Business Days',
    },
    variants: {
      paper: ['Cream Matte 300 GSM', 'Pearl Shimmer 300 GSM', 'Handmade Textured'],
      finish: ['Classic Print', 'Gold Foil Border', 'Laser-Cut Sleeve'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Event Names & Date',
      textPlaceholder: 'e.g., Ananya & Rohan — 14 Feb 2027',
      allowFileHint: true,
    },
    isFeatured: true,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.8,
    reviewCount: 96,
    createdAt: '2026-09-25',
  },
  {
    id: 3,
    slug: 'pvc-corporate-student-id-cards',
    name: 'PVC Corporate & Student ID Cards',
    category: 'printing-services',
    subcategory: 'id-cards',
    shortDescription: 'Waterproof laminated PVC ID cards with QR/barcode & satin lanyards.',
    description:
      'Built for daily institutional and office wear, our thermal-printed PVC ID cards feature fade-resistant color, razor-sharp portrait clarity, and optional barcode/QR encoding paired with printed satin lanyards and holders.',
    price: 199,
    discountPrice: 149,
    images: ['/idCard.jpg', '/bedge.jpg', '/reportCard.jpg'],
    specifications: {
      Material: '800 Micron Rigid PVC',
      Size: 'CR80 Standard (86 × 54 mm)',
      Printing: 'Edge-to-Edge Double-Sided',
      Accessories: 'Satin Lanyard & Acrylic Holder Optional',
      Turnaround: '1–2 Business Days',
    },
    variants: {
      finish: ['Glossy PVC', 'Matte Frosted PVC'],
      pack: ['Single Card', 'Pack of 10', 'Pack of 50'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Organization Name & Lanyard Text',
      textPlaceholder: 'e.g., Apex Public School — Blue Lanyard',
      allowFileHint: true,
    },
    isFeatured: false,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.7,
    reviewCount: 74,
    createdAt: '2026-09-10',
  },
  {
    id: 4,
    slug: 'rollup-flex-display-banner',
    name: 'Roll-Up Flex & Vinyl Banner',
    category: 'printing-services',
    subcategory: 'flex-banners',
    shortDescription: 'Heavy-duty star flex & roll-up standee banners for storefronts and events.',
    description:
      'Command attention at exhibitions, retail fronts, and conferences with weather-proof eco-solvent flex and vinyl banners. Vibrant UV-stable inks guarantee readability indoors and outdoors, with optional lightweight aluminum roll-up stands.',
    price: 1499,
    discountPrice: 1149,
    images: ['/images/flex-banner.jpg', '/images/pamphlet-poster.jpg', '/cadPrints.jpg'],
    specifications: {
      Material: '340 GSM Star Flex / Matte Vinyl',
      'Standard Size': '6 × 3 ft (Roll-Up) or Custom',
      Printing: 'High-Res Eco-Solvent 1440 DPI',
      Mounting: 'Metal Eyelets or Aluminum Standee',
      Turnaround: '2 Business Days',
    },
    variants: {
      size: ['4 × 2 ft Banner', '6 × 3 ft Roll-Up Standee', '8 × 4 ft Outdoor Flex'],
      finish: ['Matte Anti-Glare', 'High-Gloss Vibrant'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Headline / Brand Tagline',
      textPlaceholder: 'e.g., Grand Opening — Flat 25% Off',
      allowFileHint: true,
    },
    isFeatured: true,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 4.8,
    reviewCount: 58,
    createdAt: '2026-12-08',
  },
  {
    id: 5,
    slug: 'glossy-pamphlets-promotional-posters',
    name: 'Pamphlets & Promotional Posters',
    category: 'printing-services',
    subcategory: 'pamphlets-posters',
    shortDescription: 'Vibrant bulk flyers, tri-fold brochures & A3/A2 marketing posters.',
    description:
      'Scale your local campaigns with crisp full-color pamphlets, flyers, and wall posters. Printed on silky 170 GSM art paper with smudge-resistant inks that make product photography and promotional offers pop.',
    price: 999,
    discountPrice: 749,
    images: ['/images/pamphlet-poster.jpg', '/images/digital-printing.jpg', '/Ticket.jpg'],
    specifications: {
      Material: '130 / 170 / 250 GSM Art Paper',
      Sizes: 'A5, A4, A3 & A2 Available',
      Printing: 'Full-Color Single or Double-Sided',
      Finish: 'Glossy or Silk Matte',
      Turnaround: '2–3 Business Days',
    },
    variants: {
      size: ['A5 Flyer (100 pcs)', 'A4 Pamphlet (100 pcs)', 'A3 Poster (25 pcs)'],
      paper: ['130 GSM Gloss', '170 GSM Silk Matte', '250 GSM Heavy Poster'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Campaign Headline / Folding Note',
      textPlaceholder: 'e.g., Tri-fold brochure with store map on back',
      allowFileHint: true,
    },
    isFeatured: false,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 4.6,
    reviewCount: 41,
    createdAt: '2026-11-28',
  },
  {
    id: 6,
    slug: 'laminated-restaurant-menu-cards',
    name: 'Laminated Restaurant Menu Cards',
    category: 'printing-services',
    subcategory: 'menu-cards',
    shortDescription: 'Spill-proof hardcover & tri-fold café menus with premium matte lamination.',
    description:
      'Upgrade your dining experience with durable, wipe-clean menu cards built to withstand busy hospitality service. Choose sleek single-sheet cards, tri-fold takeaways, or stitched hardcover folders tailored to your brand palette.',
    price: 899,
    discountPrice: 649,
    images: ['/images/menu-card.jpg', '/images/pamphlet-poster.jpg', '/images/digital-printing.jpg'],
    specifications: {
      Material: '300 GSM Art Card + Thermal Lamination',
      Size: 'A4 / Tri-Fold / Custom',
      Finish: 'Water-Resistant Matte or Gloss',
      'Pack Size': '10 Menu Cards',
      Turnaround: '3 Business Days',
    },
    variants: {
      finish: ['Matte Laminated', 'Hardcover Booklet', 'Tri-Fold Takeaway'],
      pack: ['10 Menus', '25 Menus', '50 Menus'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Café / Restaurant Name',
      textPlaceholder: 'e.g., Brew & Bloom Bistro — 4 pages',
      allowFileHint: true,
    },
    isFeatured: false,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 4.8,
    reviewCount: 37,
    createdAt: '2026-12-01',
  },
  {
    id: 7,
    slug: 'custom-die-cut-stickers-labels',
    name: 'Custom Die-Cut Stickers & Labels',
    category: 'printing-services',
    subcategory: 'stickers-labels',
    shortDescription: 'Waterproof vinyl packaging stickers, seals & custom product labels.',
    description:
      'Elevate product packaging, jars, boxes, and laptops with kiss-cut and die-cut adhesive stickers. Printed on tear-proof waterproof vinyl with crisp white backing or transparent clear finish.',
    price: 249,
    discountPrice: 149,
    images: ['/sticker.jpeg', '/images/uv-keychain.jpg', '/images/pamphlet-poster.jpg'],
    specifications: {
      Material: 'Waterproof White / Clear Vinyl',
      Adhesive: 'High-Tack Permanent Peel-Easy',
      Cut: 'Circle, Square, Die-Cut Custom Shape',
      'Pack Quantity': '50 / 100 / 250 Stickers',
      Turnaround: '2 Business Days',
    },
    variants: {
      finish: ['Glossy Vinyl', 'Matte Vinyl', 'Transparent Clear'],
      pack: ['50 Stickers', '100 Stickers', '250 Stickers'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Size & Cut Shape Note',
      textPlaceholder: 'e.g., 2.5 inch circle with white border',
      allowFileHint: true,
    },
    isFeatured: true,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.9,
    reviewCount: 118,
    createdAt: '2026-10-02',
  },
  {
    id: 8,
    slug: 'carbonless-duplicate-bill-books',
    name: 'Carbonless Duplicate Bill Books',
    category: 'printing-services',
    subcategory: 'bill-books',
    shortDescription: 'Custom numbered NCR invoice books & GST receipt pads for businesses.',
    description:
      'Keep accounting sharp and branded with sequentially numbered carbonless bill books. Crisp blue/black impressions transfer effortlessly without messy carbon sheets, complete with perforated tear-out pages and sturdy kraft backing.',
    price: 599,
    discountPrice: 449,
    images: ['/images/bill-book.jpg', '/reportCard.jpg', '/schoolCover.jpg'],
    specifications: {
      Material: '60 GSM NCR Carbonless Paper',
      'Book Size': 'A5 or A4 (100 Sets per Book)',
      Binding: 'Perforated Top Tape with Hardboard Base',
      Numbering: 'Sequential Red Ink Numbering',
      Turnaround: '3–4 Business Days',
    },
    variants: {
      size: ['A5 (Half Page)', 'A4 (Full Page)'],
      finish: ['Duplicate (1+1 Copy)', 'Triplicate (1+2 Copy)'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Company Name, GSTIN & Starting Serial No.',
      textPlaceholder: 'e.g., Start from #001, GSTIN included',
      allowFileHint: true,
    },
    isFeatured: false,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.7,
    reviewCount: 64,
    createdAt: '2026-08-21',
  },
  {
    id: 9,
    slug: 'self-inking-office-stamps-seals',
    name: 'Self-Inking Office Stamps & Seals',
    category: 'printing-services',
    subcategory: 'stamps-seals',
    shortDescription: 'Precision laser-engraved pre-inked rubber stamps with crisp impressions.',
    description:
      'Built for thousands of clean, smudge-free impressions, our refillable self-inking flash stamps eliminate separate ink pads. Ideal for company seals, authorized signatory stamps, and address blocks.',
    price: 349,
    discountPrice: 249,
    images: ['/Auto-Ink-Stamp.jpg', '/img4_.jpg', '/Business-card.jpg'],
    specifications: {
      Mechanism: 'Refillable Pre-Inked Flash Mount',
      'Ink Life': 'Approx. 5,000+ Crisp Impressions',
      Shapes: 'Rectangular, Round & Pocket Mount',
      Turnaround: 'Same / Next Business Day',
    },
    variants: {
      color: ['Royal Blue Ink', 'Jet Black Ink', 'Crimson Red Ink'],
      size: ['Rectangular (47 × 18 mm)', 'Round Seal (40 mm)', 'Address Block (58 × 22 mm)'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Exact Stamp Text',
      textPlaceholder: 'e.g., For Mr.Designer — Proprietor',
      allowFileHint: true,
    },
    isFeatured: false,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.9,
    reviewCount: 89,
    createdAt: '2026-08-14',
  },
  {
    id: 10,
    slug: 'hd-digital-color-printing-pack',
    name: 'HD Digital Color Printing Pack',
    category: 'printing-services',
    subcategory: 'digital-printing',
    shortDescription: 'Fast short-run color prints, certificates, portfolios & booklets.',
    description:
      'Achieve true-to-screen Pantone-inspired color accuracy on every print run. Our calibrated digital production presses handle portfolios, certificates, lookbooks, reports, and custom covers with crisp detail and quick dispatch.',
    price: 499,
    discountPrice: 379,
    images: ['/images/digital-printing.jpg', '/reportCard.jpg', '/schoolCover.jpg'],
    specifications: {
      Paper: '100 to 300 GSM Silk / Matte / Bond',
      Resolution: '2400 × 2400 DPI Calibrated Press',
      Binding: 'Loose, Spiral, or Saddle-Stitched',
      Turnaround: '24–48 Hours',
    },
    variants: {
      paper: ['130 GSM Silk Paper', '250 GSM Art Card', '300 GSM Certificate Stock'],
      pack: ['25 Sheets (A4)', '50 Sheets (A4)', '100 Sheets (A4)'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Binding / Orientation Instructions',
      textPlaceholder: 'e.g., Landscape spiral bound, glossy cover',
      allowFileHint: true,
    },
    isFeatured: false,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 4.8,
    reviewCount: 52,
    createdAt: '2026-12-03',
  },
  {
    id: 11,
    slug: 'cad-architectural-layout-prints',
    name: 'CAD & Architectural Layout Prints',
    category: 'printing-services',
    subcategory: 'layout-printing',
    shortDescription: 'High-precision A2, A1 & A0 engineering blueprints and site plans.',
    description:
      'Engineered for architects, civil engineers, and interior designers. Our wide-format pigment plotters produce razor-sharp line weights, true scale ratios, and glare-free bond paper finishes ready for site reviews and submissions.',
    price: 1099,
    discountPrice: 899,
    images: ['/cadPrints.jpg', '/Project.jpg', '/images/digital-printing.jpg'],
    specifications: {
      Paper: '90 / 120 GSM Matte Plotting Bond',
      'Scale Accuracy': '±0.1% True CAD Calibration',
      Sizes: 'A2, A1 & A0 Large Format',
      Finish: 'Tube-Rolled Moisture-Safe Packing',
      Turnaround: 'Same / Next Business Day',
    },
    variants: {
      size: ['A2 Sheet Pack (10)', 'A1 Sheet Pack (10)', 'A0 Sheet Pack (5)'],
      color: ['Monochrome Linework', 'Full Color Rendered'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Scale & Sheet Notes',
      textPlaceholder: 'e.g., Print at exact 1:100 scale, rolled tube',
      allowFileHint: true,
    },
    isFeatured: false,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.9,
    reviewCount: 47,
    createdAt: '2026-09-05',
  },
  {
    id: 12,
    slug: 'event-entry-tickets-passes',
    name: 'Custom Event Entry Tickets & Passes',
    category: 'printing-services',
    subcategory: 'invitation-cards',
    shortDescription: 'Perforated VIP passes, concert tickets & serialized entry stubs.',
    description:
      'Keep your event check-in seamless and secure with thick serialized entry tickets featuring clean tear-off stubs, QR code support, and bold brand styling.',
    price: 299,
    discountPrice: 199,
    images: ['/Ticket.jpg', '/weddingCard.jpg', '/images/pamphlet-poster.jpg'],
    specifications: {
      Material: '250 GSM Matte / Gloss Card',
      Security: 'Serial Numbering & Perforated Stub',
      'Pack Size': '100 Tickets',
      Turnaround: '2 Business Days',
    },
    variants: {
      finish: ['Standard Matte', 'Glossy Vibrant'],
      pack: ['100 Tickets', '250 Tickets', '500 Tickets'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Event Title & Starting Number',
      textPlaceholder: 'e.g., Annual Gala Night — Start #1001',
    },
    isFeatured: false,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.7,
    reviewCount: 33,
    createdAt: '2026-07-30',
  },

  // ═══════════════════════════════════════════
  // B. PHOTO & PERSONALIZED GIFTS
  // ═══════════════════════════════════════════
  {
    id: 13,
    slug: 'classic-gallery-mount-photo-frame',
    name: 'Classic Gallery Mount Photo Frame',
    category: 'photo-gifts',
    subcategory: 'photo-frames',
    shortDescription: 'Hand-finished wooden mount frame with anti-glare acrylic glass.',
    description:
      'Showcase family portraits, wedding photography, or fine art prints in timeless style. Crafted with solid engineered wood molding, crisp white bevel mat board, and shatter-resistant clear acrylic glazing.',
    price: 1299,
    discountPrice: 999,
    images: ['/mountFrame.webp', '/entryFrame.jpg', '/img1_.jpg'],
    specifications: {
      Frame: 'Solid Matte Engineered Wood',
      Glazing: 'Crystal Anti-Glare Acrylic Sheet',
      Backing: 'Moisture-Sealed MDF + Wall Hooks',
      Print: '260 GSM Archival Luster Photo Paper',
      Turnaround: '3 Business Days',
    },
    variants: {
      size: ['8 × 12 in', '12 × 18 in', '18 × 24 in'],
      color: ['Matte Black', 'Natural Walnut', 'Minimal White'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Caption / Date Engraving (Optional)',
      textPlaceholder: 'e.g., Forever Begins — Dec 2026',
      allowFileHint: true,
    },
    isFeatured: true,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.9,
    reviewCount: 112,
    createdAt: '2026-10-18',
  },
  {
    id: 14,
    slug: 'museum-stretched-canvas-print',
    name: 'Museum Stretched Canvas Print',
    category: 'photo-gifts',
    subcategory: 'canvas-prints',
    shortDescription: 'Gallery-wrapped textured cotton canvas ready to hang on pinewood frame.',
    description:
      'Turn cherished photographs or digital art into centerpiece wall décor. Printed with fade-resistant archival pigment inks on heavy 380 GSM textured cotton canvas and hand-stretched over kiln-dried pinewood bars.',
    price: 1699,
    discountPrice: 1299,
    images: ['/img1_.jpg', '/mountFrame.webp', '/img2_.jpg'],
    specifications: {
      Canvas: '380 GSM Matte Cotton Blend',
      Frame: '1.25 in Kiln-Dried Pine Stretcher Bar',
      Ink: 'Archival 12-Color Pigment Ink (75+ yr)',
      Mounting: 'Pre-Installed Sawtooth Hanger',
      Turnaround: '3–4 Business Days',
    },
    variants: {
      size: ['12 × 16 in', '16 × 24 in', '24 × 36 in'],
      finish: ['Gallery Wrap Edge', 'Floating Black Frame'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Image Orientation / Border Note',
      textPlaceholder: 'e.g., Landscape wrap, mirror edges',
      allowFileHint: true,
    },
    isFeatured: true,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 4.9,
    reviewCount: 84,
    createdAt: '2026-12-10',
  },
  {
    id: 15,
    slug: 'event-entry-selfie-photo-frame',
    name: 'Event Entry & Selfie Photo Frame',
    category: 'photo-gifts',
    subcategory: 'photo-frames',
    shortDescription: 'Oversized custom printed celebration board & selfie booth frame.',
    description:
      'Bring social-worthy fun to weddings, birthdays, and corporate launches. Printed on rigid 5mm sunboard with vibrant fade-free graphics and crisp inner cutouts tailored with your custom hashtag and event branding.',
    price: 1899,
    discountPrice: 1499,
    images: ['/entryFrame.jpg', '/mountFrame.webp', '/weddingCard.jpg'],
    specifications: {
      Material: '5 mm Rigid Sunboard / Foam PVC',
      Size: '2 × 3 ft or 3 × 4 ft',
      Printing: 'HD Matte Anti-Flash Lamination',
      Turnaround: '2–3 Business Days',
    },
    variants: {
      size: ['2 × 3 ft Standard', '3 × 4 ft Grand'],
      finish: ['Matte Anti-Flash', 'Glossy Party'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Custom Hashtag & Event Title',
      textPlaceholder: 'e.g., #MeeraWedsAarav • 2027',
      allowFileHint: true,
    },
    isFeatured: false,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.8,
    reviewCount: 45,
    createdAt: '2026-09-18',
  },
  {
    id: 16,
    slug: 'custom-printed-cotton-tshirt',
    name: 'Custom Printed Cotton T-Shirt',
    category: 'photo-gifts',
    subcategory: 'printed-tshirts',
    shortDescription: 'Breathable 180 GSM bio-washed tees with ultra-soft DTF custom print.',
    description:
      'Crafted from 100% bio-washed combed cotton, our custom T-shirts stay crisp wash after wash. Ideal for team uniforms, college fests, startup merch, or personalized birthday gifts with vibrant stretch-safe DTF printing.',
    price: 799,
    discountPrice: 549,
    images: ['/printedTshirt.webp', '/bedge.jpg', '/images/printed-bottle.jpg'],
    specifications: {
      Fabric: '180 GSM 100% Bio-Washed Cotton',
      Fit: 'Unisex Regular Crew Neck',
      Print: 'Vibrant Stretch-Resistant DTF',
      Washcare: 'Machine Wash Cold Inside-Out',
      Turnaround: '3 Business Days',
    },
    variants: {
      size: ['S', 'M', 'L', 'XL', 'XXL'],
      color: ['Pure White', 'Jet Black', 'Navy Blue', 'Heather Grey'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Print Placement / Custom Text',
      textPlaceholder: 'e.g., Small chest logo + bold back tagline',
      allowFileHint: true,
    },
    isFeatured: true,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.8,
    reviewCount: 129,
    createdAt: '2026-10-20',
  },
  {
    id: 17,
    slug: 'custom-insulated-printed-bottle',
    name: 'Custom UV Printed Insulated Bottle',
    category: 'photo-gifts',
    subcategory: 'printed-bottles',
    shortDescription: 'Double-wall stainless steel vacuum flask with custom name or logo print.',
    description:
      'Keep beverages hot for 12 hours or chilled for 24 hours in style. Finished in a velvety powder-coat surface featuring razor-sharp cylindrical UV printing that resists scratches, condensation, and daily travel.',
    price: 899,
    discountPrice: 649,
    images: ['/images/printed-bottle.jpg', '/images/uv-acrylic-gift.jpg', '/keychain.jpg'],
    specifications: {
      Material: 'Food-Grade 304 Stainless Steel',
      Capacity: '500 ml / 750 ml Vacuum Insulated',
      Print: '360° Scratch-Proof Cylindrical UV Print',
      Lid: 'Leak-Proof Bamboo / Steel Cap',
      Turnaround: '2–3 Business Days',
    },
    variants: {
      color: ['Matte Black', 'Ocean Teal', 'Slate Blue', 'Pearl White'],
      size: ['500 ml', '750 ml'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Name or Brand Text',
      textPlaceholder: 'e.g., Vertical print: AARAV',
      allowFileHint: true,
    },
    isFeatured: true,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 4.9,
    reviewCount: 68,
    createdAt: '2026-12-12',
  },
  {
    id: 18,
    slug: 'personalized-branded-wall-clock',
    name: 'Personalized Branded Wall Clock',
    category: 'photo-gifts',
    subcategory: 'customized-gifts',
    shortDescription: 'Silent-sweep custom photo & corporate logo wall clock gift.',
    description:
      'Transform office cabins or living rooms with a silent non-ticking quartz wall clock displaying your custom family photograph, minimalist typography, or corporate identity.',
    price: 1599,
    discountPrice: 1199,
    images: ['/digitalWatch.jpg', '/mountFrame.webp', '/images/uv-acrylic-gift.jpg'],
    specifications: {
      Diameter: '10 in / 12 in Round',
      Movement: 'Silent Non-Ticking Sweep Quartz',
      Dial: 'Glossy UV-Printed Acrylic Face',
      Power: '1× AA Battery (Not Included)',
      Turnaround: '3 Business Days',
    },
    variants: {
      size: ['10 Inch Classic', '12 Inch Executive'],
      color: ['Matte Black Rim', 'Brushed Silver Rim'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Dial Message / Brand Note',
      textPlaceholder: 'e.g., Est. 2024 — Classic Edition',
      allowFileHint: true,
    },
    isFeatured: false,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.7,
    reviewCount: 54,
    createdAt: '2026-09-29',
  },

  // ═══════════════════════════════════════════
  // C. ACRYLIC CNC & CRAFT PRODUCTS
  // ═══════════════════════════════════════════
  {
    id: 19,
    slug: 'luxury-acrylic-home-name-plate',
    name: 'Luxury Acrylic Home Name Plate',
    category: 'acrylic-cnc',
    subcategory: 'acrylic-name-plates',
    shortDescription: 'Layered matte black & mirror-gold laser-cut acrylic entrance plate.',
    description:
      'Frame your entrance with architectural sophistication. Precision laser-cut from weather-resistant cast acrylic with raised 3D mirror-gold lettering and brushed brass standoff mounting studs included.',
    price: 1699,
    discountPrice: 1299,
    images: ['/images/acrylic-name-design.jpg', '/namePlate.jpg', '/images/uv-name-plate.jpg'],
    specifications: {
      Material: '8 mm Matte Black + 3 mm Mirror Gold Cast Acrylic',
      'Weather Rating': '100% Waterproof & UV Fade Resistant',
      Mounting: '4× Brushed Brass Standoff Studs Included',
      Cut: 'Precision Laser / CNC Polished Edges',
      Turnaround: '4–5 Business Days',
    },
    variants: {
      size: ['12 × 6 in', '16 × 8 in', '20 × 10 in'],
      color: ['Black & Mirror Gold', 'White & Rose Gold', 'Walnut & Matte Black'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Family Name & House Number',
      textPlaceholder: 'e.g., THE SHARMAS • Flat 402',
    },
    isFeatured: true,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 5.0,
    reviewCount: 164,
    createdAt: '2026-12-15',
  },
  {
    id: 20,
    slug: 'custom-acrylic-led-edge-lit-sign',
    name: 'Custom Acrylic LED Edge-Lit Sign',
    category: 'acrylic-cnc',
    subcategory: 'acrylic-led-signs',
    shortDescription: 'Warm-glow engraved crystal acrylic sign on solid walnut LED base.',
    description:
      'Illuminate your brand logo, desk name, or office reception with our optical-grade engraved acrylic LED sign. Energy-efficient warm white LEDs tucked inside a handcrafted solid wood base deliver a soft halo glow.',
    price: 2199,
    discountPrice: 1699,
    images: ['/images/acrylic-led-sign.jpg', '/images/acrylic-name-design.jpg', '/namePlate.jpg'],
    specifications: {
      Material: '6 mm Optical Clear Cast Acrylic',
      Base: 'Hand-Finished Solid Walnut Wood',
      Lighting: 'Warm White / Multi-Color USB LED Strip',
      Power: '5V USB Cable with In-Line Switch',
      Turnaround: '4–5 Business Days',
    },
    variants: {
      size: ['8 × 6 in Desk', '12 × 8 in Reception', '18 × 10 in Wall Mount'],
      color: ['Warm White LED', 'Cool Daylight LED', 'RGB Remote LED'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Text / Brand Name to Engrave',
      textPlaceholder: 'e.g., MR.DESIGNER',
      allowFileHint: true,
    },
    isFeatured: true,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 4.9,
    reviewCount: 93,
    createdAt: '2026-12-18',
  },
  {
    id: 21,
    slug: 'bespoke-acrylic-desk-name-design',
    name: 'Bespoke Acrylic Desk Name Design',
    category: 'acrylic-cnc',
    subcategory: 'customized-acrylic-name-designs',
    shortDescription: 'Custom cut freestanding executive desk nameplate with brushed metallic finish.',
    description:
      'Elevate executive desks, doctor cabins, and creative workspaces with custom-contoured layered acrylic name blocks featuring crisp metallic script lettering.',
    price: 899,
    discountPrice: 649,
    images: ['/namePlate.jpg', '/images/acrylic-name-design.jpg', '/images/uv-name-plate.jpg'],
    specifications: {
      Material: '10 mm Solid Cast Acrylic Base',
      Finish: 'Mirror Gold / Silver / Matte Frost',
      Size: '10 × 2.5 in Freestanding Block',
      Turnaround: '3 Business Days',
    },
    variants: {
      color: ['Mirror Gold on Black', 'Brushed Silver on Navy', 'Frosted White & Rose Gold'],
      size: ['8 Inch Compact', '10 Inch Executive'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Name & Designation',
      textPlaceholder: 'e.g., Dr. Kavya Nair — Consultant',
    },
    isFeatured: false,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.8,
    reviewCount: 72,
    createdAt: '2026-11-02',
  },
  {
    id: 22,
    slug: 'acrylic-tabletop-decor-stand',
    name: 'Acrylic Decorative Tabletop Stand',
    category: 'acrylic-cnc',
    subcategory: 'acrylic-decorative-items',
    shortDescription: 'Modern layered geometric acrylic décor, event signage & welcome stands.',
    description:
      'Perfect for boutique receptions, weddings, and modern living shelves. Clean flame-polished edges and precision cutouts bring a sleek gallery aesthetic to any surface.',
    price: 1199,
    discountPrice: 899,
    images: ['/entryFrame.jpg', '/images/acrylic-led-sign.jpg', '/images/uv-acrylic-gift.jpg'],
    specifications: {
      Material: '5 mm Colored & Clear Cast Acrylic',
      Stand: 'Interlocking Heavy Acrylic Pedestal',
      Finish: 'Flame-Polished Crystal Edges',
      Turnaround: '3–4 Business Days',
    },
    variants: {
      size: ['Small (6 × 8 in)', 'Medium (9 × 12 in)'],
      color: ['Minimal Clear', 'Pastel Arch', 'Noir & Gold'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Event or Décor Text',
      textPlaceholder: 'e.g., Welcome to Our Office',
    },
    isFeatured: false,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 4.7,
    reviewCount: 31,
    createdAt: '2026-12-06',
  },
  {
    id: 23,
    slug: 'cnc-cut-architectural-wall-panel',
    name: 'CNC Cut Architectural Design Panel',
    category: 'acrylic-cnc',
    subcategory: 'cnc-cut-designs',
    shortDescription: 'Precision CNC-routed geometric jaali patterns & custom brand cutouts.',
    description:
      'Bring striking shadow-play to interiors, storefronts, and partitions with computer-routed CNC panels. Crafted from smooth high-density WPC, MDF, or acrylic sheets to your exact pattern dimensions.',
    price: 2499,
    discountPrice: 1999,
    images: ['/images/cnc-mdf-craft.jpg', '/Project.jpg', '/images/acrylic-name-design.jpg'],
    specifications: {
      Material: '6 mm / 12 mm HD MDF or WPC Board',
      Machining: 'High-Precision 3-Axis CNC Router',
      Finish: 'Raw Sanded or Matte Painted Option',
      Turnaround: '5–6 Business Days',
    },
    variants: {
      size: ['18 × 18 in Art Tile', '24 × 36 in Accent Panel'],
      finish: ['Raw Natural Wood', 'Matte Walnut Stain', 'Matte White Finish'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Pattern Style / Mounting Note',
      textPlaceholder: 'e.g., Geometric lotus motif, drill holes on corners',
      allowFileHint: true,
    },
    isFeatured: true,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 4.9,
    reviewCount: 39,
    createdAt: '2026-12-14',
  },
  {
    id: 24,
    slug: 'laser-cut-mdf-mandala-wall-art',
    name: 'Laser-Cut MDF Mandala Wall Art',
    category: 'acrylic-cnc',
    subcategory: 'mdf-wooden-crafts',
    shortDescription: 'Multi-layer intricate wooden mandala décor & DIY craft cutouts.',
    description:
      'Add warmth and artisan craft to hallways, prayer spaces, or living walls. Cut cleanly from smooth eco-friendly MDF with zero splinters and layered for rich 3D visual depth.',
    price: 1499,
    discountPrice: 1099,
    images: ['/images/cnc-mdf-craft.jpg', '/mountFrame.webp', '/Project.jpg'],
    specifications: {
      Material: '3-Layer Precision Cut 4 mm MDF',
      Finish: 'Hand-Sanded Matte Natural / Painted',
      Mounting: 'Flush Rear Wall Hooks Included',
      Turnaround: '4 Business Days',
    },
    variants: {
      size: ['12 in Diameter', '18 in Diameter', '24 in Statement'],
      color: ['Natural Birch Tone', 'Charcoal & Gold', 'Teak Finish'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Custom Initials or Blessing (Optional)',
      textPlaceholder: 'e.g., Center monogram: R & S',
    },
    isFeatured: false,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 4.9,
    reviewCount: 62,
    createdAt: '2026-11-30',
  },
  {
    id: 25,
    slug: 'personalized-wooden-keepsake-badge',
    name: 'Personalized Decorative Plaque & Badge',
    category: 'acrylic-cnc',
    subcategory: 'personalized-decorative-products',
    shortDescription: 'Custom engraved magnetic lapel badges & wooden desk keepsake plaques.',
    description:
      'Ideal for hospitality teams, corporate awards, and memorable gifting. Combines precision laser-engraved wooden or metallic accents with secure magnetic backing or angled desk stands.',
    price: 499,
    discountPrice: 349,
    images: ['/bedge.jpg', '/images/cnc-mdf-craft.jpg', '/images/acrylic-name-design.jpg'],
    specifications: {
      Material: 'Layered Acrylic / Walnut Veneer',
      Attachment: 'Strong Neodymium Magnet or Stand',
      Size: 'Custom Shapes Available',
      Turnaround: '3 Business Days',
    },
    variants: {
      finish: ['Walnut & Brass', 'Matte Black & Gold'],
      pack: ['Single Piece', 'Set of 5', 'Set of 10'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Engraved Name / Title',
      textPlaceholder: 'e.g., Rhea Menon — Creative Lead',
    },
    isFeatured: false,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.7,
    reviewCount: 28,
    createdAt: '2026-10-08',
  },

  // ═══════════════════════════════════════════
  // D. UV PRINTING PRODUCTS
  // ═══════════════════════════════════════════
  {
    id: 26,
    slug: 'uv-printed-crystal-acrylic-photo-block',
    name: 'UV Printed Crystal Acrylic Block',
    category: 'uv-printing',
    subcategory: 'uv-printed-acrylic-products',
    shortDescription: 'Thick freestanding 15mm glossy acrylic block with vivid direct UV print.',
    description:
      'Turn photos and awards into jewel-like freestanding displays. Our flatbed UV printer bonds crisp multi-layer color ink directly behind 15mm optical acrylic with a bright white backing for extraordinary depth and luminosity.',
    price: 1399,
    discountPrice: 999,
    images: ['/images/uv-acrylic-gift.jpg', '/img2_.jpg', '/images/acrylic-led-sign.jpg'],
    specifications: {
      Thickness: '15 mm Optical Crystal Cast Acrylic',
      Printing: 'Flatbed Direct CMYK + White UV Ink',
      Edges: 'Diamond-Polished Reflective Finish',
      Stand: 'Self-Standing Freestanding Block',
      Turnaround: '3–4 Business Days',
    },
    variants: {
      size: ['4 × 6 in Desk', '5 × 7 in Premium', '8 × 6 in Landscape'],
      finish: ['Crystal Gloss Clear', 'Frosted Back Halo'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Dedication Text (Optional)',
      textPlaceholder: 'e.g., Best Team Ever — 2026',
      allowFileHint: true,
    },
    isFeatured: true,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 5.0,
    reviewCount: 105,
    createdAt: '2026-12-20',
  },
  {
    id: 27,
    slug: 'uv-printed-frosted-name-plate',
    name: 'UV Printed Frosted Name Plate',
    category: 'uv-printing',
    subcategory: 'uv-printed-name-plates',
    shortDescription: 'All-weather raised-ink UV printed frosted acrylic home & office plate.',
    description:
      'Modern minimalist styling meets outdoor durability. Printed directly with raised tactile UV inks that resist rain, dust, and harsh sunlight while maintaining razor-sharp typography year after year.',
    price: 1299,
    discountPrice: 949,
    images: ['/images/uv-name-plate.jpg', '/namePlate.jpg', '/images/acrylic-name-design.jpg'],
    specifications: {
      Material: '6 mm Frosted Matte Cast Acrylic',
      Ink: 'Weatherproof Tactile Embossed UV Ink',
      Hardware: 'Stainless Steel Spacer Studs Included',
      Turnaround: '3–4 Business Days',
    },
    variants: {
      size: ['10 × 5 in Compact', '14 × 7 in Standard', '18 × 9 in Grand'],
      color: ['Frosted Ice', 'Smoked Charcoal', 'Warm Sandstone'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Name / Unit Number / Subtitle',
      textPlaceholder: 'e.g., A. Kapoor • Villa 12',
    },
    isFeatured: true,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 4.9,
    reviewCount: 77,
    createdAt: '2026-12-11',
  },
  {
    id: 28,
    slug: 'customized-uv-printed-award-gift',
    name: 'Customized UV Printed Gift & Trophy',
    category: 'uv-printing',
    subcategory: 'customized-uv-printed-gifts',
    shortDescription: 'Vibrant UV printed commemorative awards, desk trophies & milestone gifts.',
    description:
      'Recognize excellence or celebrate anniversaries with custom-shaped crystal acrylic trophies printed in luminous full-color UV ink. Zero sticker peeling — artwork is cured directly into the surface.',
    price: 1099,
    discountPrice: 799,
    images: ['/images/uv-acrylic-gift.jpg', '/images/printed-bottle.jpg', '/images/acrylic-led-sign.jpg'],
    specifications: {
      Material: '8 mm Cast Acrylic + Weighted Base',
      Print: 'Raised Spot-Gloss Direct UV',
      Packaging: 'Cushioned Matte Presentation Box',
      Turnaround: '3–4 Business Days',
    },
    variants: {
      size: ['6 in Height', '8 in Height', '10 in Grand'],
      finish: ['Clear Crystal Base', 'Jet Black Base'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Award Title & Recipient Name',
      textPlaceholder: 'e.g., Star Performer 2026 — Priya Verma',
      allowFileHint: true,
    },
    isFeatured: false,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 4.8,
    reviewCount: 49,
    createdAt: '2026-12-09',
  },
  {
    id: 29,
    slug: 'frameless-uv-printed-photo-panel',
    name: 'Frameless UV Printed Photo Panel',
    category: 'uv-printing',
    subcategory: 'uv-printed-photo-panels',
    shortDescription: 'Edge-to-edge ultra-glossy acrylic wall photo panel with floating studs.',
    description:
      'Give portraits museum-worthy clarity without bulky frames. Your photo is UV-printed directly onto the reverse of crystal-clear acrylic so light refracts naturally across rich shadows and vibrant highlights.',
    price: 1599,
    discountPrice: 1199,
    images: ['/img2_.jpg', '/images/uv-acrylic-gift.jpg', '/mountFrame.webp'],
    specifications: {
      Material: '5 mm Optical Clear Acrylic Panel',
      Print: 'Reverse-Mount Direct UV Gloss Print',
      Hardware: '4× Chrome Wall Mount Standoffs',
      Turnaround: '3–4 Business Days',
    },
    variants: {
      size: ['8 × 12 in', '12 × 18 in', '16 × 24 in'],
      finish: ['High-Gloss Floating', 'Anti-Glare Matte'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Orientation / Retouch Note',
      textPlaceholder: 'e.g., Portrait mount, bright warm tone',
      allowFileHint: true,
    },
    isFeatured: true,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.9,
    reviewCount: 88,
    createdAt: '2026-11-15',
  },
  {
    id: 30,
    slug: 'custom-uv-printed-acrylic-keychains',
    name: 'Custom UV Printed Acrylic Keychains',
    category: 'uv-printing',
    subcategory: 'uv-printed-keychains',
    shortDescription: 'Scratch-proof double-sided full-color die-cut acrylic keychains.',
    description:
      'Turn any mascot, brand logo, or illustration into durable pocket-ready merchandise. Precision laser-cut around your exact artwork silhouette and printed with vivid scratch-resistant UV ink.',
    price: 179,
    discountPrice: 99,
    images: ['/images/uv-keychain.jpg', '/keychain.jpg', '/sticker.jpeg'],
    specifications: {
      Material: '3.5 mm Clear Cast Acrylic',
      Ring: 'Rust-Resistant Chrome Keyring + Clasp',
      Print: 'Double-Sided Full-Color UV Cure',
      Turnaround: '2–3 Business Days',
    },
    variants: {
      finish: ['Clear Die-Cut', 'Matte Frosted Edge'],
      pack: ['Single Piece', 'Pack of 10', 'Pack of 25'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Shape / Brand Name Note',
      textPlaceholder: 'e.g., 2.2 inch logo die-cut with silver ring',
      allowFileHint: true,
    },
    isFeatured: true,
    isNew: true,
    stockStatus: 'in-stock',
    rating: 4.9,
    reviewCount: 156,
    createdAt: '2026-12-19',
  },
  {
    id: 31,
    slug: 'uv-printed-corporate-promo-kit',
    name: 'UV Printed Promotional Merchandise',
    category: 'uv-printing',
    subcategory: 'uv-printed-promotional-items',
    shortDescription: 'Coordinated branded keychains, desk badges & corporate giveaway packs.',
    description:
      'Make conferences, client onboarding, and festive gifting effortless with custom UV-printed promotional items built for vivid brand consistency across rigid surfaces.',
    price: 799,
    discountPrice: 599,
    images: ['/keychain.jpg', '/images/uv-keychain.jpg', '/images/printed-bottle.jpg'],
    specifications: {
      Contents: 'Keychain + Acrylic Badge + Desk Stand',
      Printing: 'Direct Flatbed Multi-Surface UV',
      MOQ: 'Starter Pack of 5 Sets',
      Turnaround: '4 Business Days',
    },
    variants: {
      pack: ['5 Promo Sets', '15 Promo Sets', '30 Corporate Sets'],
      color: ['Brand Blue Theme', 'Monochrome Black', 'Custom Brand Palette'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Company Logo / Campaign Theme',
      textPlaceholder: 'e.g., TechNova Annual Summit 2027',
      allowFileHint: true,
    },
    isFeatured: false,
    isNew: false,
    stockStatus: 'in-stock',
    rating: 4.7,
    reviewCount: 44,
    createdAt: '2026-10-28',
  },
  {
    id: 32,
    slug: 'personalized-uv-desk-calendar-clock',
    name: 'Personalized UV Printed Desk Keepsake',
    category: 'uv-printing',
    subcategory: 'personalized-uv-printed-products',
    shortDescription: 'Custom UV printed rigid desktop piece tailored with names, quotes & photos.',
    description:
      'Blend everyday utility with personal artistry. Our rigid UV-printed personalized desk piece keeps your brand, team photo, or inspirational quote in razor-sharp focus all day long.',
    price: 999,
    discountPrice: 749,
    images: ['/digitalWatch.jpg', '/images/uv-name-plate.jpg', '/images/uv-acrylic-gift.jpg'],
    specifications: {
      Material: '6 mm Matte / Gloss Rigid Composite',
      Printing: 'Direct Raised UV Flatbed Ink',
      Size: '8 × 8 in Compact Desktop Fit',
      Turnaround: '3 Business Days',
    },
    variants: {
      color: ['Midnight Slate', 'Pure Ivory', 'Cyan Blue Accent'],
      size: ['6 × 6 in Mini', '8 × 8 in Standard'],
    },
    customizationOptions: {
      allowText: true,
      textLabel: 'Personal Quote or Name',
      textPlaceholder: 'e.g., Create Something Amazing Today',
      allowFileHint: true,
    },
    isFeatured: false,
    isNew: true,
    stockStatus: 'limited-stock',
    rating: 4.8,
    reviewCount: 36,
    createdAt: '2026-12-05',
  },
];

/**
 * Retrieve all products, merging any legacy/localStorage additions cleanly.
 * Future backend integration: replace with fetch('/api/products').
 */
export function getAllProducts() {
  try {
    const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (saved) {
      const extras = JSON.parse(saved);
      if (Array.isArray(extras)) {
        const defaultIds = new Set(PRODUCTS.map((p) => p.id));
        const normalizedExtras = extras
          .filter((p) => p && !defaultIds.has(p.id))
          .map((p) => ({
            ...p,
            slug: p.slug || String(p.name || p.id).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            shortDescription: p.shortDescription || p.description || '',
            images: Array.isArray(p.images) && p.images.length ? p.images : p.imageUrl ? [p.imageUrl] : [],
            stockStatus: p.stockStatus || (p.stock > 0 ? 'in-stock' : 'out-of-stock'),
            specifications: p.specifications || {},
            variants: p.variants || {},
          }));
        return [...PRODUCTS, ...normalizedExtras];
      }
    }
  } catch {
    /* ignore malformed localStorage */
  }
  return PRODUCTS;
}

export function getProductBySlug(slug) {
  if (!slug) return null;
  const all = getAllProducts();
  return all.find((p) => p.slug === slug || String(p.id) === String(slug)) || null;
}

export function getRelatedProducts(product, limit = 4) {
  if (!product) return [];
  const all = getAllProducts().filter((p) => p.id !== product.id);
  const sameSub = all.filter((p) => p.subcategory === product.subcategory);
  const sameCat = all.filter(
    (p) => p.category === product.category && p.subcategory !== product.subcategory
  );
  return [...sameSub, ...sameCat].slice(0, limit);
}

export function getSimilarProducts(product, limit = 4) {
  if (!product) return [];
  const relatedIds = new Set(getRelatedProducts(product, limit).map((p) => p.id));
  relatedIds.add(product.id);
  const basePrice = Number(product.discountPrice || product.price);
  return getAllProducts()
    .filter((p) => !relatedIds.has(p.id))
    .sort((a, b) => {
      const aDiff = Math.abs(Number(a.discountPrice || a.price) - basePrice);
      const bDiff = Math.abs(Number(b.discountPrice || b.price) - basePrice);
      return aDiff - bDiff;
    })
    .slice(0, limit);
}

export function getPriceBounds() {
  const all = getAllProducts();
  const prices = all.map((p) => Number(p.discountPrice || p.price));
  return {
    min: prices.length ? Math.floor(Math.min(...prices) / 50) * 50 : 0,
    max: prices.length ? Math.ceil(Math.max(...prices) / 100) * 100 : 3000,
  };
}

export default PRODUCTS;
