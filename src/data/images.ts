import type { SiteImage } from '../types';

/**
 * Central image registry.
 * Current photos are licensed stock photos from Unsplash (free for commercial use,
 * see CREDITS.md). They are representative only and are NOT company projects.
 * Replace them with real company photos using `npm run images` (see README).
 */
function photo(folder: 'solar' | 'water' | 'projects', name: string, alt: string): SiteImage {
  const base = `/images/${folder}/${name}`;
  return {
    src: `${base}-1280.webp`,
    srcSet: `${base}-640.webp 640w, ${base}-960.webp 960w, ${base}-1280.webp 1280w`,
    alt,
    width: 1280,
    height: 960,
    illustrative: true,
  };
}

export const images = {
  heroSolar: photo('solar', 'hero-solar-rooftop', 'Solar panels installed on the sloping roof of a house under a clear blue sky'),
  heroWater: photo('water', 'hero-water-treatment', 'Stainless steel pipework and pumps in a water treatment plant'),
  residential: photo('solar', 'residential-rooftop-solar', 'Rooftop solar panels fitted on a tiled residential roof'),
  commercial: photo('solar', 'commercial-rooftop-solar', 'Aerial view of a commercial building with its roof covered in solar panels'),
  powerPlant: photo('solar', 'solar-power-plant', 'Rows of ground-mounted solar panels at a solar power plant'),
  waterHeater: photo('solar', 'solar-water-heater', 'Rooftop solar water heaters with storage tanks and collector panels on residential buildings'),
  roPurifier: photo('water', 'ro-water-purifier', 'Modern kitchen with a countertop RO water purifier beside the sink'),
  commercialRo: photo('water', 'commercial-ro-system', 'Row of filter vessels in a commercial water purification system'),
  stp: photo('water', 'stp-equipment', 'Aerial view of clarifiers and aeration tanks at a sewage treatment plant'),
  etp: photo('water', 'etp-equipment', 'Aerial view of circular treatment tanks at an effluent treatment plant'),
} as const;

/** JPEG used for Open Graph / structured data (social platforms do not all accept WebP). */
export function socialImage(image: SiteImage): string {
  return image.src.replace(/-1280\.webp$/, '-og.jpg').replace(/\.svg$/, '.png');
}
