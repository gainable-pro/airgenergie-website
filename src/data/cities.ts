export type {
  CityContent,
  CityReviewExcerpt,
  NearbyCommuneLink,
  RelatedGuideLink,
  SpecializedCitySubpage,
  SpecializedSubpageSection,
} from './cities-types';

import type { CityContent } from './cities-types';
import { CITIES_ETANG_MIRAMAS } from './cities-etang-miramas';
import { CITIES_SALON_CRAU } from './cities-salon-crau';
import { CITIES_ALPILLES_DURANCE } from './cities-alpilles-durance';
import { CITIES_PAYS_DAIX } from './cities-pays-daix';

// 27 communes 100 % rédigées sur mesure — Zéro générateur Spintax
export const citiesData: Record<string, CityContent> = {
  ...CITIES_ETANG_MIRAMAS,
  ...CITIES_SALON_CRAU,
  ...CITIES_ALPILLES_DURANCE,
  ...CITIES_PAYS_DAIX,
};

export function getCityData(slug: string): CityContent | undefined {
  return citiesData[slug];
}

export function getAllCitySlugs(): string[] {
  return Object.keys(citiesData);
}
