import { supabase } from '@/lib/supabaseClient';
import { Database } from '@/types/supabase';
import {
    STATIC_BLOG_GUIDES,
    CAT_ENTRETIEN,
    CAT_GAINABLE_TECH,
    CAT_CLIMAT_AIR,
} from '@/data/blog-guides';

// Type definition for a Blog Post with its Category
export type BlogPostWithCategory = Database['public']['Tables']['blog']['Row'] & {
    blog_categories: { name: string; slug: string } | null;
};

/**
 * Merge Supabase posts with static craftsman pillar guides.
 * Curated STATIC_BLOG_GUIDES take precedence on matching slugs to guarantee
 * zero stale copy or RGE regression while keeping additional custom DB posts.
 */
function mergePosts(dbPosts: BlogPostWithCategory[]): BlogPostWithCategory[] {
    const bySlug = new Map<string, BlogPostWithCategory>();
    for (const post of dbPosts) {
        bySlug.set(post.slug, post);
    }
    for (const guide of STATIC_BLOG_GUIDES) {
        bySlug.set(guide.slug, guide);
    }
    return Array.from(bySlug.values()).sort((a, b) => {
        const da = new Date(a.published_at || a.created_at).getTime();
        const db = new Date(b.published_at || b.created_at).getTime();
        return db - da;
    });
}

/**
 * Fetch all published posts (Supabase + 11 static artisan pillar guides), ordered by most recent.
 * @param limit Optional limit
 */
export async function getPublishedPosts(limit?: number) {
    let dbPosts: BlogPostWithCategory[] = [];
    try {
        const { data, error } = await supabase
            .from('blog')
            .select(`
                *,
                blog_categories (
                    name,
                    slug
                )
            `)
            .eq('status', 'published')
            .order('published_at', { ascending: false });

        if (!error && data) {
            dbPosts = (data as unknown) as BlogPostWithCategory[];
        }
    } catch {
        dbPosts = [];
    }

    const merged = mergePosts(dbPosts);
    return limit ? merged.slice(0, limit) : merged;
}

/**
 * Fetch all published posts by category slug
 */
export async function getPostsByCategory(categorySlug: string): Promise<{ category: { id: string; name: string } | null; posts: BlogPostWithCategory[] }> {
    let category: { id: string; name: string } | null = null;
    let dbPosts: BlogPostWithCategory[] = [];

    try {
        const { data: catData } = await supabase
            .from('blog_categories')
            .select('id, name')
            .eq('slug', categorySlug)
            .single();

        if (catData) {
            category = catData as { id: string; name: string };
            const { data: posts, error } = await supabase
                .from('blog')
                .select(`
                    *,
                    blog_categories (
                        name,
                        slug
                    )
                `)
                .eq('category_id', category.id)
                .eq('status', 'published')
                .order('published_at', { ascending: false });

            if (!error && posts) {
                dbPosts = (posts as unknown) as BlogPostWithCategory[];
            }
        }
    } catch {
        // Fallback to static guides below
    }

    const staticMatches = STATIC_BLOG_GUIDES.filter(
        (g) => g.blog_categories?.slug === categorySlug
    );

    if (!category && staticMatches.length > 0 && staticMatches[0].blog_categories) {
        category = {
            id: staticMatches[0].category_id || categorySlug,
            name: staticMatches[0].blog_categories.name,
        };
    }

    if (!category) return { category: null, posts: [] };

    const bySlug = new Map<string, BlogPostWithCategory>();
    for (const p of dbPosts) bySlug.set(p.slug, p);
    for (const g of staticMatches) bySlug.set(g.slug, g);

    const merged = Array.from(bySlug.values()).sort((a, b) => {
        const da = new Date(a.published_at || a.created_at).getTime();
        const db = new Date(b.published_at || b.created_at).getTime();
        return db - da;
    });

    return { category, posts: merged };
}

/**
 * Fetch a single published post by its slug.
 * Static curated artisan guides take precedence on matching slugs.
 */
export async function getPostBySlug(slug: string) {
    const staticGuide = STATIC_BLOG_GUIDES.find((g) => g.slug === slug);
    if (staticGuide) {
        return staticGuide;
    }

    try {
        const { data, error } = await supabase
            .from('blog')
            .select(`
                *,
                blog_categories (
                    name,
                    slug
                )
            `)
            .eq('slug', slug)
            .eq('status', 'published')
            .single();

        if (!error && data) {
            return (data as unknown) as BlogPostWithCategory;
        }
    } catch {
        // Not found in DB
    }

    return null;
}

/**
 * Fetch all categories (static core categories + DB categories)
 */
export async function getCategories() {
    const staticCats = [CAT_GAINABLE_TECH, CAT_ENTRETIEN, CAT_CLIMAT_AIR];
    try {
        const { data, error } = await supabase
            .from('blog_categories')
            .select('*')
            .order('name');

        if (!error && data) {
            const bySlug = new Map<string, { id: string; name: string; slug: string }>();
            for (const c of data as Array<{ id: string; name: string; slug: string }>) {
                bySlug.set(c.slug, c);
            }
            for (const sc of staticCats) {
                if (!bySlug.has(sc.slug)) bySlug.set(sc.slug, sc);
            }
            return Array.from(bySlug.values());
        }
    } catch {
        // Fallback to static categories
    }
    return staticCats;
}
