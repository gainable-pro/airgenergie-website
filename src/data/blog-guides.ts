import type { BlogPostWithCategory } from '@/lib/blog-public';
import {
  CAT_ENTRETIEN,
  CAT_GAINABLE_TECH,
  CAT_CLIMAT_AIR,
  EXISTING_UPGRADED_GUIDES,
} from './blog-guides-existing';
import { NEW_GAINABLE_SPLITS_GUIDES } from './blog-guides-new-gainable-splits';
import { NEW_DEPANNAGE_CLIMAT_GUIDES } from './blog-guides-new-depannage-climat-air';

export { CAT_ENTRETIEN, CAT_GAINABLE_TECH, CAT_CLIMAT_AIR };

/**
 * Les 11 dossiers piliers d'artisan Air G Énergie (Maroan Gharib, Miramas) :
 * - 5 URLs historiques déjà indexées sur Google (slugs 100 % conservés & enrichis)
 * - 6 nouveaux dossiers techniques & climatiques reliés aux 27 communes actives
 */
export const STATIC_BLOG_GUIDES: BlogPostWithCategory[] = [
  ...NEW_GAINABLE_SPLITS_GUIDES,
  ...NEW_DEPANNAGE_CLIMAT_GUIDES,
  ...EXISTING_UPGRADED_GUIDES,
];
