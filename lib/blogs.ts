import { TERRARIUM_IMAGES } from "./assets";

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: "Terrariums" | "Design" | "Care";
  date: string;
  readTime: string;
  image: string;
  paragraphs: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "why-closed-terrariums-thrive",
    title: "How a sealed glass jar waters itself for years",
    excerpt: "Inside the 24-hour condensation cycle that keeps living moss hydrated without daily watering.",
    category: "Terrariums",
    date: "Oct 2026",
    readTime: "4 min read",
    image: TERRARIUM_IMAGES.bottleGarden,
    paragraphs: [
      "A closed terrarium works like a miniature forest floor sealed under glass. Moisture held in the moss and soil evaporates as the room warms during the day, condenses into fine droplets on the cooler glass walls, and gently trickles back down to the roots.",
      "Beneath the moss, a false bottom of volcanic clay leca and activated charcoal ensures roots never sit in stagnant water. Once balanced, a sealed vessel typically only needs a light misting once every few months.",
      "The best indicator of equilibrium is morning misting on the upper glass that clears by mid-afternoon. If the glass remains fogged all day, opening the cork for two hours vents the excess moisture.",
    ],
  },
  {
    id: "designing-with-dragon-stone",
    title: "Composing miniature cliffs with dragon stone and moss",
    excerpt: "Using asymmetrical rock placement and negative space to give small glass bowls natural depth.",
    category: "Design",
    date: "Sep 2026",
    readTime: "5 min read",
    image: TERRARIUM_IMAGES.mountainBowl,
    paragraphs: [
      "Every vessel we build in our Koramangala workshop starts with hardscape before a single frond of moss is placed. Dragon stone carries natural clay crevices that catch shadows and hold moisture for creeping bryophytes.",
      "Sloping the substrate slightly higher toward the back of the glass creates immediate visual depth, even inside a 24-centimeter desktop bowl. Leaving open pebble paths between stone outcrops lets the eye rest.",
      "Before planting, each stone is scrubbed under running water so clay silt never clouds the glass once the ecosystem is sealed.",
    ],
  },
  {
    id: "springtails-quiet-cleaners",
    title: "Meet springtails, the tiny cleaners inside every jar",
    excerpt: "Why harmless 1mm microfauna are the secret behind mold-free soil and crystal-clear glass.",
    category: "Care",
    date: "Sep 2026",
    readTime: "3 min read",
    image: TERRARIUM_IMAGES.bonsaiDome,
    paragraphs: [
      "High humidity inside a sealed glass dome is ideal for lush cushion moss, but without natural decomposers, fallen leaves can quickly grow white fuzz. That is where springtails step in.",
      "These microscopic, wingless forest dwellers feed strictly on decaying organic matter and fungal spores while leaving living plants untouched. They reproduce only to match the available waste in the jar.",
      "Every closed vessel leaving our Bangalore studio is seeded with an active colony so your ecosystem stays clean and balanced from day one.",
    ],
  },
  {
    id: "indirect-light-for-moss",
    title: "Finding the right window light for indoor moss",
    excerpt: "Why soft morning or ambient light keeps moss emerald green while direct afternoon sun cooks glass.",
    category: "Care",
    date: "Aug 2026",
    readTime: "4 min read",
    image: TERRARIUM_IMAGES.sunlightBowl,
    paragraphs: [
      "Mosses evolved under forest canopies where light arrives filtered through leaves. Placing a glass terrarium directly in harsh afternoon sunlight turns the vessel into a magnifying greenhouse, overheating delicate foliage.",
      "Three to six feet away from an east- or north-facing window—or beneath a soft desk LED on an eight-hour timer—provides plenty of energy for steady, compact growth.",
      "If your room has very low natural light, shaded woodland builds with dwarf ferns and sheet moss adapt effortlessly to ambient indoor brightness.",
    ],
  },
  {
    id: "water-purity-for-bryophytes",
    title: "Why distilled water matters more than tap water",
    excerpt: "Minerals in municipal tap water leave white rings on curved glass and brown delicate moss tips.",
    category: "Terrariums",
    date: "Aug 2026",
    readTime: "3 min read",
    image: TERRARIUM_IMAGES.windowCloche,
    paragraphs: [
      "Unlike houseplants with deep root systems, mosses absorb water directly across their microscopic leaves. Dissolved calcium, chlorine, and salts in tap water accumulate on those leaves and leave chalky rings on optical glass.",
      "Using reverse-osmosis, distilled, or clean rainwater keeps leaflets vibrant emerald green and keeps observation glass spotless for months.",
      "When misting an open bowl, aim gently toward the center of the moss canopy rather than spraying directly onto the inner glass walls.",
    ],
  },
  {
    id: "bringing-nature-to-work desks",
    title: "Designing calm workspaces with tabletop ecosystems",
    excerpt: "How compact living bowls and silent waterfall tanks soften screen-heavy studios and home offices.",
    category: "Design",
    date: "Jul 2026",
    readTime: "4 min read",
    image: TERRARIUM_IMAGES.woodlandTank,
    paragraphs: [
      "Modern desks are dominated by sharp aluminum edges and glowing screens. A small bowl of living moss introduces organic texture and a quiet visual pause within arm's reach.",
      "Because closed vessels require no daily watering and emit no soil odor, they sit safely beside laptops, sketchbooks, and studio lamps without clutter.",
      "For larger shared tables or reception desks, framed waterfall tanks add the soft sound of circulating water without taking up floor space.",
    ],
  },
];
