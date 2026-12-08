import data from "@/data/hero-images.json";

export interface HeroImage {
  aircraft: string;
  /** "/media/hero/x.jpg" (file in /public) or a full https URL. */
  src: string;
  credit: string;
  license?: string;
  /** Optional link to the source page. */
  sourceUrl?: string;
  /** Optional CSS object-position, e.g. "center 40%", to keep the aircraft clear of the title. */
  position?: string;
}

export const heroImages = (data as { images: HeroImage[] }).images;
