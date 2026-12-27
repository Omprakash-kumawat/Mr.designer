/**
 * Central Category & Subcategory catalog for Mr.Designer.
 * To add/edit categories or replace demo images, update the entries below.
 */

export const CATEGORIES = [
  {
    id: 'printing-services',
    slug: 'printing-services',
    name: 'Printing Services',
    shortName: 'Printing',
    tagline: 'Sharp, color-accurate prints for business, events & institutions.',
    description:
      'From luxury visiting cards and wedding invitations to large-format flex banners, bill books, and CAD layout prints.',
    accent: '#0284c7',
    accentSoft: '#e0f2fe',
    heroImage: '/Business-card.jpg',
    subcategories: [
      {
        slug: 'visiting-cards',
        name: 'Visiting Cards',
        description: 'Matte, gloss, textured & spot UV business cards.',
        image: '/Business-card.jpg',
      },
      {
        slug: 'invitation-cards',
        name: 'Invitation Cards',
        description: 'Elegant wedding, festive & corporate invites.',
        image: '/weddingCard.jpg',
      },
      {
        slug: 'id-cards',
        name: 'ID Cards',
        description: 'Durable PVC cards with lanyards & barcode printing.',
        image: '/idCard.jpg',
      },
      {
        slug: 'flex-banners',
        name: 'Flex & Banners',
        description: 'Weather-resistant outdoor & roll-up display banners.',
        image: '/images/flex-banner.jpg',
      },
      {
        slug: 'pamphlets-posters',
        name: 'Pamphlets & Posters',
        description: 'High-impact promotional flyers, brochures & posters.',
        image: '/images/pamphlet-poster.jpg',
      },
      {
        slug: 'menu-cards',
        name: 'Menu Cards',
        description: 'Laminated café, restaurant & bar menu designs.',
        image: '/images/menu-card.jpg',
      },
      {
        slug: 'stickers-labels',
        name: 'Stickers & Labels',
        description: 'Custom die-cut branding stickers & product labels.',
        image: '/sticker.jpeg',
      },
      {
        slug: 'bill-books',
        name: 'Bill Books',
        description: 'Carbonless duplicate & triplicate invoice pads.',
        image: '/images/bill-book.jpg',
      },
      {
        slug: 'stamps-seals',
        name: 'Stamps & Seals',
        description: 'Self-inking rubber stamps & official pocket seals.',
        image: '/Auto-Ink-Stamp.jpg',
      },
      {
        slug: 'digital-printing',
        name: 'Digital Printing',
        description: 'Fast short-run color prints, reports & booklets.',
        image: '/images/digital-printing.jpg',
      },
      {
        slug: 'layout-printing',
        name: 'Layout Printing',
        description: 'Precision A1/A0 architectural & CAD blueprint prints.',
        image: '/cadPrints.jpg',
      },
    ],
  },
  {
    id: 'photo-gifts',
    slug: 'photo-gifts',
    name: 'Photo & Personalized Gifts',
    shortName: 'Photo & Gifts',
    tagline: 'Turn cherished memories & logos into custom keepsakes.',
    description:
      'Gallery-wrapped canvas prints, custom photo frames, printed apparel, insulated bottles, and thoughtful personalized gifts.',
    accent: '#db2777',
    accentSoft: '#fce7f3',
    heroImage: '/mountFrame.webp',
    subcategories: [
      {
        slug: 'photo-frames',
        name: 'Photo Frames',
        description: 'Mount frames, event entry frames & collage walls.',
        image: '/mountFrame.webp',
      },
      {
        slug: 'canvas-prints',
        name: 'Canvas Prints',
        description: 'Museum-grade stretched cotton canvas wall art.',
        image: '/img1_.jpg',
      },
      {
        slug: 'customized-gifts',
        name: 'Customized Gifts',
        description: 'Branded wall clocks, badges & curated gift sets.',
        image: '/digitalWatch.jpg',
      },
      {
        slug: 'printed-tshirts',
        name: 'Printed T-Shirts',
        description: 'Vibrant custom cotton tees for teams & events.',
        image: '/printedTshirt.webp',
      },
      {
        slug: 'printed-bottles',
        name: 'Printed Bottles',
        description: 'Custom insulated steel bottles with crisp branding.',
        image: '/images/printed-bottle.jpg',
      },
    ],
  },
  {
    id: 'acrylic-cnc',
    slug: 'acrylic-cnc',
    name: 'Acrylic CNC & Craft Products',
    shortName: 'Acrylic & CNC',
    tagline: 'Precision laser-cut signage, glowing LEDs & artisan woodcrafts.',
    description:
      'Custom home & office name plates, glowing acrylic LED signs, layered name art, and intricate CNC-cut MDF & wooden décor.',
    accent: '#d97706',
    accentSoft: '#fef3c7',
    heroImage: '/images/acrylic-led-sign.jpg',
    subcategories: [
      {
        slug: 'acrylic-name-plates',
        name: 'Acrylic Name Plates',
        description: 'Layered mirror-gold & matte black entrance plates.',
        image: '/namePlate.jpg',
      },
      {
        slug: 'acrylic-led-signs',
        name: 'Acrylic LED Signs',
        description: 'Edge-lit warm white custom signage for desks & walls.',
        image: '/images/acrylic-led-sign.jpg',
      },
      {
        slug: 'customized-acrylic-name-designs',
        name: 'Customized Acrylic Name Designs',
        description: 'Bespoke monograms, family names & custom cutouts.',
        image: '/images/acrylic-name-design.jpg',
      },
      {
        slug: 'acrylic-decorative-items',
        name: 'Acrylic Decorative Items',
        description: 'Modern geometric tabletops, cake toppers & frames.',
        image: '/entryFrame.jpg',
      },
      {
        slug: 'cnc-cut-designs',
        name: 'CNC Cut Designs',
        description: 'Architectural jaali panels, logos & precision cuts.',
        image: '/Project.jpg',
      },
      {
        slug: 'mdf-wooden-crafts',
        name: 'MDF & Wooden Crafts',
        description: 'Laser-cut mandalas, wall art & craft blanks.',
        image: '/images/cnc-mdf-craft.jpg',
      },
      {
        slug: 'personalized-decorative-products',
        name: 'Personalized Decorative Products',
        description: 'Custom plaques, keepsake boxes & gifting décor.',
        image: '/bedge.jpg',
      },
    ],
  },
  {
    id: 'uv-printing',
    slug: 'uv-printing',
    name: 'UV Printing Products',
    shortName: 'UV Printing',
    tagline: 'Ultra-vivid, scratch-proof direct UV printing on rigid surfaces.',
    description:
      'Industrial UV flatbed printing delivering crisp raised-ink depth on acrylic blocks, name plates, photo panels, keychains & promos.',
    accent: '#7c3aed',
    accentSoft: '#ede9fe',
    heroImage: '/images/uv-acrylic-gift.jpg',
    subcategories: [
      {
        slug: 'uv-printed-acrylic-products',
        name: 'UV Printed Acrylic Products',
        description: 'High-gloss crystal acrylic displays & awards.',
        image: '/images/uv-acrylic-gift.jpg',
      },
      {
        slug: 'uv-printed-name-plates',
        name: 'UV Printed Name Plates',
        description: 'Weatherproof outdoor & frosted office name plates.',
        image: '/images/uv-name-plate.jpg',
      },
      {
        slug: 'customized-uv-printed-gifts',
        name: 'Customized UV Printed Gifts',
        description: 'Vibrant photo blocks, trophies & keepsake gifts.',
        image: '/images/uv-acrylic-gift.jpg',
      },
      {
        slug: 'uv-printed-photo-panels',
        name: 'UV Printed Photo Panels',
        description: 'Direct-print glossy frameless acrylic photo mounts.',
        image: '/img2_.jpg',
      },
      {
        slug: 'uv-printed-keychains',
        name: 'UV Printed Keychains',
        description: 'Full-color custom die-cut acrylic & brand keychains.',
        image: '/images/uv-keychain.jpg',
      },
      {
        slug: 'uv-printed-promotional-items',
        name: 'UV Printed Promotional Items',
        description: 'Corporate desk merch, badges & branded giveaways.',
        image: '/keychain.jpg',
      },
      {
        slug: 'personalized-uv-printed-products',
        name: 'Personalized UV Printed Products',
        description: 'Custom nameplates, clocks & bespoke rigid prints.',
        image: '/digitalWatch.jpg',
      },
    ],
  },
];

// Backward-compatible mapping for older links like /store?category=office
export const LEGACY_CATEGORY_MAP = {
  office: 'printing-services',
  party: 'photo-gifts',
  school: 'printing-services',
};

export function resolveCategorySlug(slug) {
  if (!slug) return '';
  return LEGACY_CATEGORY_MAP[slug] || slug;
}

export function getCategoryBySlug(slug) {
  const resolved = resolveCategorySlug(slug);
  return CATEGORIES.find((c) => c.slug === resolved) || null;
}

export function getSubcategoryBySlug(catSlug, subSlug) {
  const cat = getCategoryBySlug(catSlug);
  if (!cat) return null;
  return cat.subcategories.find((s) => s.slug === subSlug) || null;
}

export function getAllSubcategories() {
  return CATEGORIES.flatMap((cat) =>
    cat.subcategories.map((sub) => ({ ...sub, categorySlug: cat.slug, categoryName: cat.name }))
  );
}
