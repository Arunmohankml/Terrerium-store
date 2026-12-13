import { TERRARIUM_IMAGES } from "./assets";

export interface StoreProduct {
  id: string;
  name: string;
  series: string;
  category: string;
  description: string;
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
  { id: "sunlit-moss-bowl", name: "Sunlit Moss Bowl", series: "Studio Terrariums", category: "Terrariums", description: "Open glass bowl with living moss, fern, and river stone.", price: 3499, image_url: TERRARIUM_IMAGES.sunlightBowl, stock: 12, is_featured: true, is_limited: false, created_at: createdAt, care_level: "Beginner", size: "28 cm bowl" },
  { id: "woodland-lamp-terrarium", name: "Woodland Lamp Terrarium", series: "Forest Editions", category: "Terrariums", description: "Shaded woodland tank with layered rock and lush moss.", price: 4299, image_url: TERRARIUM_IMAGES.woodlandTank, stock: 7, is_featured: true, is_limited: false, created_at: createdAt, care_level: "Easy", size: "30 x 30 cm" },
  { id: "green-haze-vivarium", name: "Green Haze Vivarium", series: "Collector Series", category: "Terrariums", description: "Vertical forest floor built for compact, humid spaces.", price: 5799, image_url: TERRARIUM_IMAGES.greenHaze, stock: 4, is_featured: false, is_limited: true, created_at: createdAt, care_level: "Moderate", size: "24 x 38 cm" },
  { id: "stairway-bottle-garden", name: "Stairway Bottle Garden", series: "Story Jars", category: "Terrariums", description: "Tall bottle garden layered with moss and sculpted stone.", price: 3899, image_url: TERRARIUM_IMAGES.bottleGarden, stock: 10, is_featured: true, is_limited: false, created_at: createdAt, care_level: "Easy", size: "18 x 34 cm" },
  { id: "fern-fall-terrarium", name: "Fern Fall Terrarium", series: "Waterfall Series", category: "Aquascape Kits", description: "Framed fern landscape with stone and a gentle waterfall.", price: 6999, image_url: TERRARIUM_IMAGES.waterfallTank, stock: 5, is_featured: true, is_limited: true, created_at: createdAt, care_level: "Moderate", size: "32 x 42 cm" },
  { id: "moss-island-bowl", name: "Moss Island Bowl", series: "Open Bowls", category: "Terrariums", description: "Low-profile moss island made for desks and soft light.", price: 2999, image_url: TERRARIUM_IMAGES.mossBowl, stock: 16, is_featured: false, is_limited: false, created_at: createdAt, care_level: "Beginner", size: "24 cm bowl" },
  { id: "layered-jar-landscape", name: "Layered Jar Landscape", series: "Story Jars", category: "Terrariums", description: "Sealed jar ecosystem with textured stone and moss.", price: 4199, image_url: TERRARIUM_IMAGES.jarLandscape, stock: 8, is_featured: false, is_limited: false, created_at: createdAt, care_level: "Easy", size: "19 x 32 cm" },
  { id: "stone-garden-cube", name: "Stone Garden Cube", series: "Studio Terrariums", category: "Aquascape Kits", description: "Glass cube arranged with mountain stone and compact greens.", price: 6499, image_url: TERRARIUM_IMAGES.stoneTank, stock: 6, is_featured: true, is_limited: false, created_at: createdAt, care_level: "Moderate", size: "35 x 35 cm" },
  { id: "botanical-vase-garden", name: "Botanical Vase Garden", series: "Botanical Editions", category: "Aquatic Plants", description: "Tall glass vase planted with moss and delicate fern.", price: 4599, image_url: TERRARIUM_IMAGES.floralVase, stock: 9, is_featured: false, is_limited: false, created_at: createdAt, care_level: "Moderate", size: "20 x 42 cm" },
  { id: "mountain-glass-bowl", name: "Mountain Glass Bowl", series: "Collector Series", category: "Terrariums", description: "Open glass bowl with weathered stone and dense moss.", price: 5299, image_url: TERRARIUM_IMAGES.mountainBowl, stock: 3, is_featured: true, is_limited: true, created_at: createdAt, care_level: "Advanced", size: "30 cm bowl" },
  { id: "bonsai-waterfall-dome", name: "Bonsai Waterfall Dome", series: "Signature Builds", category: "Terrariums", description: "Sculpted bonsai dome with watercourse and moss carpet.", price: 7999, image_url: TERRARIUM_IMAGES.bonsaiDome, stock: 2, is_featured: true, is_limited: true, created_at: createdAt, care_level: "Advanced", size: "34 cm dome" },
  { id: "window-bonsai-cloche", name: "Window Bonsai Cloche", series: "Signature Builds", category: "Terrariums", description: "Calm bonsai cloche made for filtered window light.", price: 7499, image_url: TERRARIUM_IMAGES.windowCloche, stock: 4, is_featured: false, is_limited: true, created_at: createdAt, care_level: "Moderate", size: "28 x 40 cm" },
  { id: "forest-story-jar", name: "Forest Story Jar", series: "Story Jars", category: "Terrariums", description: "Miniature forest jar with live moss, bark, and stone.", price: 3699, image_url: TERRARIUM_IMAGES.storyJar, stock: 11, is_featured: false, is_limited: false, created_at: createdAt, care_level: "Easy", size: "20 x 34 cm" },
];

export function getLocalProduct(id: string) {
  return LOCAL_CATALOG.find((product) => product.id === id);
}
