export type CityLayoutVariant =
  | 'urban-pole'
  | 'heritage-stone'
  | 'villa-pinewood'
  | 'crau-mistral-durance';

export interface CityFigure {
  src: string;
  alt: string;
  caption: string;
}

export interface CityReviewExcerpt {
  author: string;
  context: string;
  text: string;
}

export interface NearbyCommuneLink {
  slug: string;
  name: string;
  note: string;
}

export interface RelatedGuideLink {
  slug: string;
  title: string;
}

export interface CityKeyMetric {
  label: string;
  value: string;
}

export interface CityComparisonTable {
  title: string;
  subtitle?: string;
  headers: [string, string, string, string];
  rows: [string, string, string, string][];
}

export interface CityDeepSection {
  eyebrow?: string;
  h2: string;
  paragraphs: string[];
  bullets?: string[];
  highlightBox?: {
    title: string;
    text: string;
  };
  figure?: CityFigure;
  imageSide?: 'left' | 'right' | 'full';
}

export interface CityFieldCaseStudy {
  badge: string;
  title: string;
  sectorAndBuilding: string;
  clientObservation: string;
  technicalDiagnosis: string;
  solutionDelivered: string;
  artisanTakeaway: string;
}

export interface CitySubpageHooks {
  gainableTitle: string;
  gainableSummary: string;
  entretienTitle: string;
  entretienSummary: string;
}

export interface CityContent {
  slug: string;
  name: string;
  zip: string;
  sectorLabel:
    | 'Miramas & Étang Ouest'
    | 'Bassin Salonnais & Crau'
    | 'Alpilles & Val de Durance'
    | "Pays d'Aix & Vallée de l'Arc";
  travelTime: string;
  isMajorPole?: boolean;
  layoutVariant: CityLayoutVariant;

  metaTitle: string;
  metaDesc: string;
  heroEyebrow: string;
  h1: string;
  summaryCapsule: string;
  intro: string;
  introSecond: string;

  heroFigure: CityFigure;
  keyMetrics: CityKeyMetric[];
  subpageHooks?: CitySubpageHooks;

  localTable: CityComparisonTable;
  deepSections: CityDeepSection[];
  fieldCaseStudy: CityFieldCaseStudy;

  /**
   * Uniquement renseigné lorsqu'un vrai avis Google vérifié issu de cette commune existe
   * (zéro duplication d'un même avis sur 6 ou 9 villes, zéro témoignage inventé).
   */
  verifiedLocalReview?: CityReviewExcerpt;

  ctaTitle: string;
  ctaSubtitle: string;

  nearbyCommunes: NearbyCommuneLink[];
  relatedGuides: RelatedGuideLink[];
  faq: { q: string; a: string }[];
}

export interface SpecializedSubpageSection {
  eyebrow?: string;
  h2: string;
  paragraphs: string[];
  bullets?: string[];
  highlightNote?: string;
  figure?: CityFigure;
}

export interface SpecializedCitySubpage {
  villeSlug: string;
  serviceSlug: 'gainable' | 'entretien';
  cityName: string;
  zip: string;
  travelTime: string;
  metaTitle: string;
  metaDesc: string;
  h1: string;
  heroLead: string;
  heroFigure: CityFigure;
  summaryCapsule: string;
  comparisonTable: CityComparisonTable;
  sections: SpecializedSubpageSection[];
  fieldCase: {
    title: string;
    context: string;
    detail: string;
  };
  relatedGuides: RelatedGuideLink[];
  faq: { q: string; a: string }[];
}
