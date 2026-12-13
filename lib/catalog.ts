import { TERRARIUM_IMAGES } from "./assets";

export interface StoreProduct {
  id: string;
  name: string;
  series: string;
  category: string;
  description: string;
  long_description?: string;
  light_requirement?: string;
  placement?: string;
  price: number;
  image_url: string;
  stock: number;
  is_featured: boolean;
  is_limited: boolean;
  created_at: string;
  care_level: "Beginner" | "Easy" | "Moderate" | "Advanced";
  size: string;
}

const createdAt = "2026-07-01T00:00:00.000Z";

export const LOCAL_CATALOG: StoreProduct[] = [
  {
    id: "sunlit-moss-bowl",
    name: "Sunlit Moss Bowl",
    series: "Studio Terrariums",
    category: "Terrariums",
    description: "Open glass bowl with living moss, fern, and river stone.",
    long_description:
      "Hand-sculpted inside a wide-mouth clear glass bowl, this open ecosystem pairs cushion moss, miniature fern fronds, and smooth river stones over layered volcanic drainage.",
    light_requirement: "Bright Indirect",
    placement: "Desk & Coffee Table",
    price: 3499,
    image_url: TERRARIUM_IMAGES.sunlightBowl,
    stock: 12,
    is_featured: true,
    is_limited: false,
    created_at: createdAt,
    care_level: "Beginner",
    size: "28 cm bowl",
  },
  {
    id: "woodland-lamp-terrarium",
    name: "Woodland Lamp Terrarium",
    series: "Forest Editions",
    category: "Terrariums",
    description: "Shaded woodland tank with layered rock and lush moss.",
    long_description:
      "Built inside an architectural glass tank with integrated warm studio illumination, layering weathered driftwood, dark slate rock, and dense tropical moss that thrives in low-light rooms.",
    light_requirement: "Built-in Grow Light",
    placement: "Bedside & Study Shelf",
    price: 4299,
    image_url: TERRARIUM_IMAGES.woodlandTank,
    stock: 7,
    is_featured: true,
    is_limited: false,
    created_at: createdAt,
    care_level: "Easy",
    size: "30 x 30 cm",
  },
  {
    id: "green-haze-vivarium",
    name: "Green Haze Vivarium",
    series: "Collector Series",
    category: "Terrariums",
    description: "Vertical forest floor built for compact, humid spaces.",
    long_description:
      "A tall vertical rainforest micro-climate with mist-loving ferns, trailing ficus, and volcanic clay substrate seeded with beneficial springtails for effortless cleanliness.",
    light_requirement: "Medium Indirect",
    placement: "Console & Studio Corner",
    price: 5799,
    image_url: TERRARIUM_IMAGES.greenHaze,
    stock: 4,
    is_featured: false,
    is_limited: true,
    created_at: createdAt,
    care_level: "Moderate",
    size: "24 x 38 cm",
  },
  {
    id: "stairway-bottle-garden",
    name: "Stairway Bottle Garden",
    series: "Story Jars",
    category: "Terrariums",
    description: "Tall bottle garden layered with moss and sculpted stone.",
    long_description:
      "Inspired by mossy forest steps, this slender glass vessel is planted through a narrow neck with terraced slate steps, cushion moss, and slow-growing dwarf greenery.",
    light_requirement: "Soft Window Light",
    placement: "Bookshelf & Gifting",
    price: 3899,
    image_url: TERRARIUM_IMAGES.bottleGarden,
    stock: 10,
    is_featured: true,
    is_limited: false,
    created_at: createdAt,
    care_level: "Easy",
    size: "18 x 34 cm",
  },
  {
    id: "fern-fall-terrarium",
    name: "Fern Fall Terrarium",
    series: "Waterfall Series",
    category: "Aquascape Kits",
    description: "Framed fern landscape with stone and a gentle waterfall.",
    long_description:
      "Engineered around a quiet micro-pump cascade flowing over textured dragon stone and lush button ferns, bringing calm moving water and constant natural humidity indoors.",
    light_requirement: "Bright Indirect",
    placement: "Living Room Feature",
    price: 6999,
    image_url: TERRARIUM_IMAGES.waterfallTank,
    stock: 5,
    is_featured: true,
    is_limited: true,
    created_at: createdAt,
    care_level: "Moderate",
    size: "32 x 42 cm",
  },
  {
    id: "moss-island-bowl",
    name: "Moss Island Bowl",
    series: "Open Bowls",
    category: "Terrariums",
    description: "Low-profile moss island made for desks and soft light.",
    long_description:
      "A calm centerpiece shaped like a mossy islet surrounded by pale silica sand, crafted for quick two-minute misting and serene focus on work desks.",
    light_requirement: "Filtered Daylight",
    placement: "Work Desk & Reception",
    price: 2999,
    image_url: TERRARIUM_IMAGES.mossBowl,
    stock: 16,
    is_featured: false,
    is_limited: false,
    created_at: createdAt,
    care_level: "Beginner",
    size: "24 cm bowl",
  },
  {
    id: "layered-jar-landscape",
    name: "Layered Jar Landscape",
    series: "Story Jars",
    category: "Terrariums",
    description: "Sealed jar ecosystem with textured stone and moss.",
    long_description:
      "Sealed in clear borosilicate glass to sustain its own daily rain cycle, pairing craggy basalt ridges with velvet moss and miniature nerve plants.",
    light_requirement: "Bright Indirect",
    placement: "Desk & Side Table",
    price: 4199,
    image_url: TERRARIUM_IMAGES.jarLandscape,
    stock: 8,
    is_featured: false,
    is_limited: false,
    created_at: createdAt,
    care_level: "Easy",
    size: "19 x 32 cm",
  },
  {
    id: "stone-garden-cube",
    name: "Stone Garden Cube",
    series: "Studio Terrariums",
    category: "Aquascape Kits",
    description: "Glass cube arranged with mountain stone and compact greens.",
    long_description:
      "Minimalist rimless glass cube built using classic Japanese Iwagumi stone ratios, carpeting moss, and compact aquatic-edge flora for crisp modern interiors.",
    light_requirement: "Medium to Bright",
    placement: "Dining & Credenza",
    price: 6499,
    image_url: TERRARIUM_IMAGES.stoneTank,
    stock: 6,
    is_featured: true,
    is_limited: false,
    created_at: createdAt,
    care_level: "Moderate",
    size: "35 x 35 cm",
  },
  {
    id: "botanical-vase-garden",
    name: "Botanical Vase Garden",
    series: "Botanical Editions",
    category: "Aquatic Plants",
    description: "Tall glass vase planted with moss and delicate fern.",
    long_description:
      "Slender hand-blown glass silhouette framing delicate feathery ferns and humid moss hills above visible drainage strata of clay leca and activated charcoal.",
    light_requirement: "Soft Indirect",
    placement: "Window Sill & Entryway",
    price: 4599,
    image_url: TERRARIUM_IMAGES.floralVase,
    stock: 9,
    is_featured: false,
    is_limited: false,
    created_at: createdAt,
    care_level: "Moderate",
    size: "20 x 42 cm",
  },
  {
    id: "mountain-glass-bowl",
    name: "Mountain Glass Bowl",
    series: "Collector Series",
    category: "Terrariums",
    description: "Open glass bowl with weathered stone and dense moss.",
    long_description:
      "Dramatic alpine ridges carved from natural seiryu stone sit anchored in dense emerald moss carpets, crafted as a sculptural collector piece for sunlit rooms.",
    light_requirement: "Bright Indirect",
    placement: "Coffee Table Centerpiece",
    price: 5299,
    image_url: TERRARIUM_IMAGES.mountainBowl,
    stock: 3,
    is_featured: true,
    is_limited: true,
    created_at: createdAt,
    care_level: "Advanced",
    size: "30 cm bowl",
  },
  {
    id: "bonsai-waterfall-dome",
    name: "Bonsai Waterfall Dome",
    series: "Signature Builds",
    category: "Terrariums",
    description: "Sculpted bonsai dome with watercourse and moss carpet.",
    long_description:
      "Our signature tabletop dome features a humidity-loving Ficus bonsai perched beside a sculpted stone stream bed and plush cushion moss floor.",
    light_requirement: "Bright Filtered Light",
    placement: "Living Room & Lounge",
    price: 7999,
    image_url: TERRARIUM_IMAGES.bonsaiDome,
    stock: 2,
    is_featured: true,
    is_limited: true,
    created_at: createdAt,
    care_level: "Advanced",
    size: "34 cm dome",
  },
  {
    id: "window-bonsai-cloche",
    name: "Window Bonsai Cloche",
    series: "Signature Builds",
    category: "Terrariums",
    description: "Calm bonsai cloche made for filtered window light.",
    long_description:
      "Crowned by a removable hand-turned glass cloche, this miniature tree landscape traps gentle warmth and moisture while keeping roots aerated in rich soil.",
    light_requirement: "Filtered Window Light",
    placement: "Window Table & Study",
    price: 7499,
    image_url: TERRARIUM_IMAGES.windowCloche,
    stock: 4,
    is_featured: false,
    is_limited: true,
    created_at: createdAt,
    care_level: "Moderate",
    size: "28 x 40 cm",
  },
  {
    id: "forest-story-jar",
    name: "Forest Story Jar",
    series: "Story Jars",
    category: "Terrariums",
    description: "Miniature forest jar with live moss, bark, and stone.",
    long_description:
      "A self-sustaining closed woodland jar combining aged cork bark, natural stone paths, and lush sheet moss that thrives for months between mistings.",
    light_requirement: "Bright Indirect",
    placement: "Desk, Shelf & Gifting",
    price: 3699,
    image_url: TERRARIUM_IMAGES.storyJar,
    stock: 11,
    is_featured: false,
    is_limited: false,
    created_at: createdAt,
    care_level: "Easy",
    size: "20 x 34 cm",
  },
];

export function getLocalProduct(id: string) {
  return LOCAL_CATALOG.find((product) => product.id === id);
}
