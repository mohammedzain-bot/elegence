// ELEGANCE Haute Couture Product & Content Catalog
// Tagline: "Dress Beautifully. Feel Unforgettable."

export const BRAND = {
  name: "ELEGANCE",
  tagline: "Dress Beautifully. Feel Unforgettable.",
  phone: "+1 (800) 843-5342",
  whatsapp: "18008435342",
  currencySymbol: "$",
  currencyCode: "USD",
  freeShippingThreshold: 350,
};

export const CATEGORIES = [
  { id: "all", name: "All Creations", count: 18 },
  { id: "new-arrivals", name: "New Arrivals", count: 6 },
  { id: "best-sellers", name: "Best Sellers", count: 6 },
  { id: "party-wear", name: "Party Wear", count: 8 },
  { id: "evening-gowns", name: "Evening Gowns", count: 6 },
  { id: "cocktail-dresses", name: "Cocktail Dresses", count: 6 },
  { id: "festive-wear", name: "Festive Wear", count: 4 },
];

export const PRODUCTS = [
  {
    id: "el-01",
    name: "The Aurelia Champagne Silk Gown",
    subtitle: "Fluid Bias-Cut Mulberry Silk with Cowl Back",
    price: 680,
    originalPrice: 850,
    rating: 4.9,
    reviewCount: 38,
    categories: ["new-arrivals", "best-sellers", "evening-gowns", "party-wear"],
    badge: "Bespoke Atelier",
    isNew: true,
    isBestSeller: true,
    colors: [
      { name: "Champagne Gold", hex: "#C5A15B", class: "champagne" },
      { name: "Pearl Ivory", hex: "#FFF9F0", class: "ivory" },
      { name: "Soft Taupe", hex: "#B49A83", class: "taupe" },
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Custom"],
    primaryImage: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85",
    secondaryImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "An ethereal statement piece tailored from double-faced 22-momme Mulberry silk. The Aurelia drapes sensuously along the natural contour of the body, punctuated by a delicate hand-rolled cowl neckline and dramatic low-cut sweeping spine detail. Finished with an invisible side zip and sweeping train.",
    details: [
      "100% Grade 6A Mulberry Silk",
      "Hand-sewn French seams & French rolled hem",
      "Internal silk organza bust support with boning",
      "Floor-length pooling hemline designed for 4-inch heels",
      "Dry clean only by couture specialist"
    ],
    stock: 4
  },
  {
    id: "el-02",
    name: "The Cassiopeia Noir Sequin Mermaid Gown",
    subtitle: "Hand-Sewn Glass Bugle Beads & Velvet Corsetry",
    price: 920,
    originalPrice: 1150,
    rating: 5.0,
    reviewCount: 42,
    categories: ["evening-gowns", "best-sellers", "party-wear"],
    badge: "Red Carpet Icon",
    isNew: false,
    isBestSeller: true,
    colors: [
      { name: "Midnight Noir", hex: "#1A1817", class: "noir" },
      { name: "Champagne Gold", hex: "#C5A15B", class: "champagne" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    primaryImage: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1000&q=85",
    secondaryImage: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "Capturing the starlight of celestial galas, The Cassiopeia features over 14,000 micro bugle glass beads and Austrian crystals hand-embroidered onto an architectural stretch velvet foundation. A sculpted corset cinches the waist before blooming into an exquisite godet mermaid silhouette.",
    details: [
      "Stretch silk velvet base with micro bugle glass beadwork",
      "Internal steel-boned corset with triple hook-and-eye closure",
      "Dramatic 24-inch floor-glide chapel train",
      "Includes protective velvet travel robe and cedar hanger",
      "Crafted over 45 hours of hand craftsmanship"
    ],
    stock: 2
  },
  {
    id: "el-03",
    name: "The Vivienne Crystal Fringe Cocktail Dress",
    subtitle: "Art Deco Geometric Crystal Mesh with Tiered Fringe",
    price: 540,
    originalPrice: 620,
    rating: 4.8,
    reviewCount: 29,
    categories: ["cocktail-dresses", "party-wear", "new-arrivals"],
    badge: "Trending Soirée",
    isNew: true,
    isBestSeller: false,
    colors: [
      { name: "Champagne Gold", hex: "#C5A15B", class: "champagne" },
      { name: "Rose Quartz", hex: "#D8A48F", class: "rose" },
      { name: "Pearl Ivory", hex: "#FFF9F0", class: "ivory" }
    ],
    sizes: ["XS", "S", "M", "L"],
    primaryImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85",
    secondaryImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "Designed for effortless movement on the dance floor, The Vivienne pays homage to the roaring high-society soirees. Cascading tiers of faceted crystal glass fringes sway with kinetic brilliance over an opaque nude Italian crêpe slip.",
    details: [
      "Tiered chandelier crystal glass fringing",
      "Silk crepe de Chine interior lining for ultra comfort",
      "Square neckline with delicate spaghetti crystal straps",
      "Mid-thigh length with rhythmic bounce",
      "Spot clean by luxury fabric artisan"
    ],
    stock: 5
  },
  {
    id: "el-04",
    name: "The Seraphina Emerald Silk Velvet Column",
    subtitle: "Draped Halter Neckline with Open Cutout Spine",
    price: 760,
    originalPrice: 890,
    rating: 4.9,
    reviewCount: 31,
    categories: ["evening-gowns", "best-sellers", "festive-wear"],
    badge: "Collector's Piece",
    isNew: false,
    isBestSeller: true,
    colors: [
      { name: "Emerald Royale", hex: "#1C3F34", class: "emerald" },
      { name: "Midnight Noir", hex: "#1A1817", class: "noir" },
      { name: "Bordeaux Wine", hex: "#5C1D24", class: "bordeaux" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Custom"],
    primaryImage: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=85",
    secondaryImage: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "Woven in the historic textile mills of Lyon, this plush silk-blend velvet gown radiates opulent depth. A statuesque column silhouette accented by a draped high halter neck and a daring architectural open back.",
    details: [
      "82% Rayon, 18% Mulberry Silk Velvet",
      "Liquid sheen with light-catching texture",
      "Concealed side thigh slit for fluid movement",
      "Hand-finished interior seams with French piping",
      "Gold-tone monogrammed button closure at nape"
    ],
    stock: 3
  },
  {
    id: "el-05",
    name: "The Gilded Odette Feather-Trim Silk Mini",
    subtitle: "Ostrich Feather Hemline with Gilded Brocade Weave",
    price: 490,
    originalPrice: 580,
    rating: 4.7,
    reviewCount: 19,
    categories: ["cocktail-dresses", "party-wear", "new-arrivals"],
    badge: "Limited Edition",
    isNew: true,
    isBestSeller: false,
    colors: [
      { name: "Warm Beige", hex: "#E8D8C3", class: "beige" },
      { name: "Champagne Gold", hex: "#C5A15B", class: "champagne" },
      { name: "Pearl Ivory", hex: "#FFF9F0", class: "ivory" }
    ],
    sizes: ["XS", "S", "M", "L"],
    primaryImage: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85",
    secondaryImage: "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "Playful haute glamour meets timeless structure. The Gilded Odette features a tailored shift silhouette rendered in metallic fil-coupé brocade, punctuated by an ethically-sourced plume of matching ostrich feathers that flutter with every step.",
    details: [
      "Gilded fil-coupé metallic jacquard fabric",
      "Ethically sourced, voluminous ostrich feather trim",
      "Jewel neckline with sleeveless contour",
      "Lined in 100% breathable habotai silk",
      "Includes garment garment preservation bag"
    ],
    stock: 6
  },
  {
    id: "el-06",
    name: "The Isabella Gilded Brocade Festive Anarkali Gown",
    subtitle: "Hand-Woven Zari Brocade with Embroidered Organza Dupatta",
    price: 1180,
    originalPrice: 1350,
    rating: 5.0,
    reviewCount: 26,
    categories: ["festive-wear", "evening-gowns", "best-sellers"],
    badge: "Royal Festive Edit",
    isNew: false,
    isBestSeller: true,
    colors: [
      { name: "Champagne Gold", hex: "#C5A15B", class: "champagne" },
      { name: "Bordeaux Wine", hex: "#5C1D24", class: "bordeaux" },
      { name: "Soft Taupe", hex: "#B49A83", class: "taupe" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "Custom"],
    primaryImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
    secondaryImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "A celebration of aristocratic craftsmanship. The Isabella pairs a 28-kalidar flared skirt in antique pure gold zari brocade with an intricately embellished sweetheart corsage. Accompanied by a whisper-weight scalloped organza stole studded with pearl motis.",
    details: [
      "Pure Banarasi Katan silk with genuine gilded zari weft",
      "Hand-embroidered zardozi and seed pearl borders",
      "Voluminous can-can structured underlayer",
      "Bespoke sizing and tailored sleeve options included",
      "Packaged in keepsake velvet heirloom chest"
    ],
    stock: 2
  },
  {
    id: "el-07",
    name: "The Celeste Metallic Plissé Halter",
    subtitle: "Sunburst Accordion Pleated Liquid Gold Lamé",
    price: 480,
    originalPrice: 560,
    rating: 4.8,
    reviewCount: 35,
    categories: ["cocktail-dresses", "party-wear", "new-arrivals"],
    badge: "New Season",
    isNew: true,
    isBestSeller: false,
    colors: [
      { name: "Champagne Gold", hex: "#C5A15B", class: "champagne" },
      { name: "Warm Beige", hex: "#E8D8C3", class: "beige" }
    ],
    sizes: ["XS", "S", "M", "L"],
    primaryImage: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85",
    secondaryImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "Weightless and radiating liquid warmth, The Celeste features sunburst accordion plissé in metallic champagne lamé. A draped high-neck sash fastens into an elongated tie that falls gracefully along the spine.",
    details: [
      "Permanent heat-set micro plissé fabric",
      "Subtle metallic thread that glistens under evening chandeliers",
      "Sash tie neckline with customizable draping",
      "Asymmetrical fluttering handkerchief hem",
      "Wrinkle-resistant luxury travel essential"
    ],
    stock: 8
  },
  {
    id: "el-08",
    name: "The Dahlia Draped Crimson Silk Gown",
    subtitle: "Grecian Draped Crepe Georgette with Thigh Split",
    price: 820,
    originalPrice: 950,
    rating: 4.9,
    reviewCount: 23,
    categories: ["evening-gowns", "festive-wear", "party-wear"],
    badge: "Haute Soirée",
    isNew: false,
    isBestSeller: true,
    colors: [
      { name: "Bordeaux Wine", hex: "#5C1D24", class: "bordeaux" },
      { name: "Midnight Noir", hex: "#1A1817", class: "noir" },
      { name: "Emerald Royale", hex: "#1C3F34", class: "emerald" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    primaryImage: "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=1000&q=85",
    secondaryImage: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "Evoking old-world Italian cinema, The Dahlia is sculpted with diagonal cross-body pleats that gather into a hand-cast gold buckle at the hip before cascading into an alluring high side split.",
    details: [
      "100% Silk Georgette with heavy fluid drape",
      "Hand-polished 24K gold-plated custom hip buckle",
      "Invisible zipper and boned interior support",
      "Sweeping asymmetrical floor-length train",
      "Specialist dry clean"
    ],
    stock: 4
  },
  {
    id: "el-09",
    name: "The Estelle Pearl Pleated Column Gown",
    subtitle: "Ivory Silk Chiffon with Scattered Freshwater Seed Pearls",
    price: 980,
    originalPrice: 1200,
    rating: 5.0,
    reviewCount: 18,
    categories: ["evening-gowns", "festive-wear", "new-arrivals"],
    badge: "Bridal & Gala Exclusive",
    isNew: true,
    isBestSeller: false,
    colors: [
      { name: "Pearl Ivory", hex: "#FFF9F0", class: "ivory" },
      { name: "Warm Beige", hex: "#E8D8C3", class: "beige" }
    ],
    sizes: ["XS", "S", "M", "L", "Custom"],
    primaryImage: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=85",
    secondaryImage: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "The epitome of serene luxury. The Estelle combines hand-pleated ivory silk chiffon with delicate constellations of genuine freshwater seed pearls, individually anchored onto a sculpted column silhouette.",
    details: [
      "Grade A Silk Chiffon with fine micro pleats",
      "Over 800 hand-sewn genuine freshwater seed pearls",
      "Detachable sheer capelet with pearl clasp",
      "Silk crepe interior slip lining",
      "Custom hem tailoring available at no charge"
    ],
    stock: 3
  },
  {
    id: "el-10",
    name: "The Margot Mirror-Embellished Velvet Mini",
    subtitle: "Cutout Waistline with Gilded Mirror Embroidery",
    price: 460,
    originalPrice: 530,
    rating: 4.8,
    reviewCount: 27,
    categories: ["cocktail-dresses", "party-wear", "festive-wear"],
    badge: "Party Essential",
    isNew: false,
    isBestSeller: true,
    colors: [
      { name: "Midnight Noir", hex: "#1A1817", class: "noir" },
      { name: "Champagne Gold", hex: "#C5A15B", class: "champagne" }
    ],
    sizes: ["XS", "S", "M", "L"],
    primaryImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85",
    secondaryImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "A contemporary party showstopper. The Margot features plush stretch velvet detailed with hand-set hexagonal mirror crystals and gold metallic threads along an architectural sweetheart bust and contoured waist cutout.",
    details: [
      "Silk-touch stretch velvet with structured shoulder pads",
      "Hand-embroidered convex mirrors and bullion wire",
      "Back exposed gold zipper with ELEGANCE branded charm",
      "Tailored slim fit with natural give"
    ],
    stock: 7
  },
  {
    id: "el-11",
    name: "The Genevieve Tiered Tulle Ballgown",
    subtitle: "Frosted Rose Quartz Tulle with Hand-Embroidered Corset",
    price: 1320,
    originalPrice: 1550,
    rating: 5.0,
    reviewCount: 15,
    categories: ["evening-gowns", "new-arrivals", "best-sellers"],
    badge: "Haute Masterpiece",
    isNew: true,
    isBestSeller: true,
    colors: [
      { name: "Rose Quartz", hex: "#D8A48F", class: "rose" },
      { name: "Champagne Gold", hex: "#C5A15B", class: "champagne" },
      { name: "Pearl Ivory", hex: "#FFF9F0", class: "ivory" }
    ],
    sizes: ["XS", "S", "M", "L", "Custom"],
    primaryImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85",
    secondaryImage: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "A fairy-tale reimagined for the modern gala. Over 60 yards of delicate French tulle layered in graduated tones of rose quartz and champagne, anchored by a sheer boned illusion corset glistening with floral crystal motifs.",
    details: [
      "Hand-pleated French tulle with horsehair hem structure",
      "Corset with 16 flexible spiral steel bones",
      "Illusion mesh with Swarovski micro crystal floral appliques",
      "Includes complimentary private stylist fitting appointment"
    ],
    stock: 1
  },
  {
    id: "el-12",
    name: "The Valentina Crimson Draped Maxi",
    subtitle: "Liquid Satin with Sculptural Shoulder Sash",
    price: 640,
    originalPrice: 720,
    rating: 4.9,
    reviewCount: 33,
    categories: ["party-wear", "cocktail-dresses", "festive-wear"],
    badge: "Coveted Edition",
    isNew: false,
    isBestSeller: false,
    colors: [
      { name: "Bordeaux Wine", hex: "#5C1D24", class: "bordeaux" },
      { name: "Champagne Gold", hex: "#C5A15B", class: "champagne" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    primaryImage: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85",
    secondaryImage: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "Unapologetically commanding. The Valentina is sculpted in liquid silk satin with a high neckline that unfurls into a cascading shoulder scarf. The fluid skirt opens into a graceful front overlap for uninhibited movement.",
    details: [
      "100% Heavy Silk-Satin with lustrous sheen",
      "Self-tie theatrical shoulder drape (can be styled 3 ways)",
      "Gentle elasticized interior waistband for glove-like comfort",
      "Invisible zip closure with hook & eye"
    ],
    stock: 5
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Lady Camille de Saint-Germain",
    title: "Monaco Grand Gala Host",
    quote: "When I wore the Aurelia Champagne Gown to the Red Cross Ball, three different Vogue editors stopped to ask who designed it. ELEGANCE delivers pure Parisian couture perfection.",
    rating: 5,
    dress: "The Aurelia Champagne Silk Gown",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    city: "Monte Carlo"
  },
  {
    id: 2,
    name: "Dr. Althea Montgomery",
    title: "Symphony Guild Patron",
    quote: "The craftsmanship is astonishing. The French seams, the weight of the silk velvet, and the personalized WhatsApp styling consultation made me feel like royalty before I even stepped out the door.",
    rating: 5,
    dress: "The Seraphina Emerald Silk Velvet Column",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    city: "New York City"
  },
  {
    id: 3,
    name: "Sophia Zhang-Kensington",
    title: "Art Basel Benefactor",
    quote: "ELEGANCE embodies what modern luxury should be: impeccable silhouettes, whisper-soft fabrics, and an unforgettable aura. It truly makes you feel utterly unforgettable.",
    rating: 5,
    dress: "The Cassiopeia Noir Sequin Mermaid Gown",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
    city: "London & Hong Kong"
  }
];

export const INSTAGRAM_POSTS = [
  {
    id: "ig-1",
    handle: "@clara_vogue",
    caption: "A golden evening with @elegance.couture ✨ Wearing the Aurelia Silk Gown #DressBeautifully",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80",
    likes: "4.8k",
    productLink: "el-01"
  },
  {
    id: "ig-2",
    handle: "@evelyn_soiree",
    caption: "Gala season begins. Liquid starlight in the Cassiopeia gown 🖤💫 #ELEGANCEmoments",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80",
    likes: "6.2k",
    productLink: "el-02"
  },
  {
    id: "ig-3",
    handle: "@amara_lux",
    caption: "Twirling into midnight in crystal fringes 🥂💃 @elegance.couture #FeelUnforgettable",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
    likes: "3.9k",
    productLink: "el-03"
  },
  {
    id: "ig-4",
    handle: "@seraphine_paris",
    caption: "The emerald velvet dream. Tailored to perfection by the ELEGANCE atelier 🌿✨",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80",
    likes: "5.1k",
    productLink: "el-04"
  },
  {
    id: "ig-5",
    handle: "@charlotte_gala",
    caption: "Feathers and gilded brocade for the museum retrospective opening gala 🥂 #HauteCouture",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80",
    likes: "7.4k",
    productLink: "el-05"
  },
  {
    id: "ig-6",
    handle: "@valeria_couture",
    caption: "Pure poetry in motion. When the dress does all the talking ✨🕊️ @elegance.couture",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=600&q=80",
    likes: "8.3k",
    productLink: "el-09"
  }
];

export const PROMO_OFFERS = {
  code: "SOIRÉE20",
  discountPercent: 20,
  title: "The Private Soirée Privilege",
  subtitle: "Enjoy an exclusive 20% atelier privilege on your first order with code",
  minOrder: 400,
  bannerText: "Complimentary Worldwide Express Courier & Gift Packaging on Orders Over $350"
};
