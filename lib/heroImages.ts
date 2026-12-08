import data from "@/data/hero-images.json";

export interface HeroImage {
  aircraft: string;
  /** "/media/hero/x.jpg" (file in /public) or a full https URL. */
  src: string;
  credit: string;
  license: string;
  sourceUrl: string;
}

export const heroImages = (data as { images: HeroImage[] }).images;
