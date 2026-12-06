export type EditorialImage = { src: string; alt: string };

export const imagery = {
  hero: { src: "/images/alderwell-pantry.webp", alt: "Oats, cocoa, pears, ginger, and seeds arranged on a forest-green table" },
  cocoa: { src: "/images/oat-cocoa.webp", alt: "Glass of oat and cocoa drink with oats and dark cocoa pieces" },
  pear: { src: "/images/pear-ginger.webp", alt: "Pear and ginger drink with ice beside sliced pear and ginger" },
  seeds: { src: "/images/toasted-seeds.webp", alt: "Ceramic bowl of toasted pumpkin, sunflower, and sesame seeds" },
  studio: { src: "/images/studio-notebook.webp", alt: "Open notebook, green swatches, and an ingredient moodboard" },
  lab: { src: "/images/lab-samples.webp", alt: "Rows of glass ingredient sample jars on a dark green workbench" },
  learn: { src: "/images/learn-workspace.webp", alt: "Open notebook and pencil beside a bowl of seeds" },
} satisfies Record<string, EditorialImage>;
