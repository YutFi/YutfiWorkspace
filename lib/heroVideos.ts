import data from "@/data/hero-videos.json";

export interface HeroClip {
  aircraft: string;
  /** "/media/hero/x.mp4" (file in /public) or a full https URL. */
  src: string;
  type?: string;
  credit: string;
  license: string;
  sourceUrl: string;
}

export const heroClips = (data as { clips: HeroClip[] }).clips;
