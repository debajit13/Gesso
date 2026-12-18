// Fixed lists of mediums and styles, shared by profiles and artworks.
// Ids are permanent keys; see docs/taxonomy.md before changing anything here.

export const MEDIUMS = [
  "oil",
  "acrylic",
  "watercolor",
  "gouache",
  "ink",
  "tempera",
  "encaustic",
  "fresco",
  "casein",
  "pastel-painting",
  "spray-paint",
  "digital-painting",
  "mixed-media",
] as const;

export const STYLES = [
  "realism",
  "photorealism",
  "impressionism",
  "expressionism",
  "abstract",
  "abstract-expressionism",
  "minimalism",
  "surrealism",
  "cubism",
  "pop-art",
  "figurative",
  "portraiture",
  "landscape",
  "still-life",
  "street-art",
  "contemporary",
] as const;

export type Medium = (typeof MEDIUMS)[number];
export type Style = (typeof STYLES)[number];
