import { getPostBySlug, getPublishedPosts } from '@/lib/blog-public';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, ArrowLeft, Clock, User, Star } from 'lucide-react';
import { getSeoAlternates, CANONICAL_DOMAIN } from '@/lib/seo-url';
import GainableVerifiedBadge from '@/components/ui/GainableVerifiedBadge';

export const revalidate = 300;

export async function generateStaticParams() {
    const posts = await getPublishedPosts();
    return posts.map((post) => ({ slug: post.slug }));
}

interface ArticlePageProps {
    params: Promise<{
        slug: string;
    }>;
}

// Generate Metadata for SEO
export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    if (!post) {
        return { title: 'Article non trouvé | Air G Énergie' };
    }

    const alternates = await getSeoAlternates(`/blog/${slug}`);

    return {
        title: post.meta_title || `${post.title} | Air G Énergie`,
        description: post.meta_description || post.excerpt || `Dossier technique Air G Énergie : ${post.title}`,
        alternates,
        openGraph: {
            title: post.meta_title || post.title,
            description: post.meta_description || post.excerpt || '',
            images: post.featured_image ? [post.featured_image] : [],
            url: alternates.canonical,
            type: 'article',
            publishedTime: post.published_at || post.created_at,
            modifiedTime: post.updated_at || post.published_at || post.created_at,
        }
    };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const date = new Date(post.updated_at || post.published_at || post.created_at).toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const imageUrlAbsolute = post.featured_image
        ? (post.featured_image.startsWith('http') ? post.featured_image : `${CANONICAL_DOMAIN}${post.featured_image}`)
        : `${CANONICAL_DOMAIN}/images/seo-2027/gainable-plenum-airzone-combles.webp`;

    const articleSchema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BlogPosting',
                'headline': post.title,
                'description': post.meta_description || post.excerpt || '',
                'image': imageUrlAbsolute,
                'datePublished': post.published_at || post.created_at,
                'dateModified': post.updated_at || post.published_at || post.created_at,
                'mainEntityOfPage': `${CANONICAL_DOMAIN}/blog/${slug}`,
                'inLanguage': 'fr-FR',
                'author': {
                    '@type': 'Person',
                    'name': 'Maroan Gharib',
                    'jobTitle': 'Gérant — Frigoriste certifié & Expert Vérifié Gainable.fr (Miramas)',
                    'worksFor': { '@id': `${CANONICAL_DOMAIN}/#organization` }
                },
                'publisher': { '@id': `${CANONICAL_DOMAIN}/#organization` }
            },
            {
                '@type': 'BreadcrumbList',
                'itemListElement': [
                    { '@type': 'ListItem', 'position': 1, 'name': 'Accueil', 'item': `${CANONICAL_DOMAIN}/` },
                    { '@type': 'ListItem', 'position': 2, 'name': 'Guides & Blog', 'item': `${CANONICAL_DOMAIN}/blog` },
                    { '@type': 'ListItem', 'position': 3, 'name': post.title, 'item': `${CANONICAL_DOMAIN}/blog/${slug}` }
                ]
            }
        ]
    };

    const articleContentStyles = `
        .article-content { color: #334155; line-height: 1.82; font-size: 1.08rem; }
        .article-content h2 { color: #0F172A; font-size: 1.7rem; font-weight: 800; margin-top: 2.6rem; margin-bottom: 1rem; line-height: 1.3; }
        .article-content h3 { color: #0F172A; font-size: 1.32rem; font-weight: 700; margin-top: 2rem; margin-bottom: 0.75rem; }
        .article-content p { margin-bottom: 1.4rem; }
        .article-content ul { list-style-type: disc; padding-left: 1.5rem; margin-bottom: 1.5rem; }
        .article-content ol { list-style-type: decimal; padding-left: 1.5rem; margin-bottom: 1.5rem; }
        .article-content li { margin-bottom: 0.6rem; }
        .article-content a { color: #0091DA; font-weight: 600; text-decoration: underline; }
        .article-content img { max-width: 100%; height: auto; border-radius: 0.85rem; margin: 2rem 0; box-shadow: 0 8px 20px rgba(15,23,42,0.08); }
        .article-content blockquote { border-left: 4px solid #FF6B00; margin: 1.75rem 0; font-style: normal; color: #0F172A; background: #FFF7ED; padding: 1.15rem 1.4rem; border-radius: 0 0.65rem 0.65rem 0; }
        .article-content iframe { width: 100%; aspect-ratio: 16/9; border-radius: 0.75rem; margin: 2rem 0; }
        .article-content table { width: 100%; border-collapse: collapse; margin: 1.75rem 0; font-size: 0.94rem; background: white; border: 1px solid #E2E8F0; border-radius: 0.75rem; overflow: hidden; display: block; overflow-x: auto; }
        .article-content th { background: #0F172A; color: white; font-weight: 700; text-align: left; padding: 0.85rem 1rem; white-space: nowrap; }
        .article-content td { padding: 0.85rem 1rem; border-bottom: 1px solid #E2E8F0; color: #1E293B; vertical-align: top; }
        .article-content tr:nth-child(even) td { background: #F8FAFC; }
        .article-content .geo-summary { background: #F0F9FF; border-left: 4px solid #0091DA; padding: 1.3rem 1.5rem; border-radius: 0 0.75rem 0.75rem 0; margin-bottom: 2.2rem; color: #0F172A; font-size: 1.03rem; line-height: 1.7; }
    `;

    return (
        <article className="article-page">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <style dangerouslySetInnerHTML={{ __html: articleContentStyles }} />

            {/* Header / Hero */}
            <div style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', padding: '4rem 0 3.25rem' }}>
                <div className="container" style={{ maxWidth: '840px', margin: '0 auto', padding: '0 1rem' }}>
                    <Link href="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#64748B', marginBottom: '1.75rem', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>
                        <ArrowLeft size={16} /> Tous les dossiers techniques
                    </Link>

                    {post.blog_categories && (
                        <div style={{ marginBottom: '1rem' }}>
                            <span style={{
                                background: '#E0F2FE',
                                color: '#006BA6',
                                padding: '0.4rem 1rem',
                                borderRadius: '9999px',
                                fontSize: '0.85rem',
                                fontWeight: '700',
                                display: 'inline-block'
                            }}>
                                {post.blog_categories.name}
                            </span>
                        </div>
                    )}

                    <h1 style={{ fontSize: 'clamp(1.85rem, 4vw, 2.45rem)', lineHeight: '1.22', fontWeight: '800', color: '#0F172A', marginBottom: '1.5rem' }}>
                        {post.title}
                    </h1>

                    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1.25rem', color: '#475569', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                            <User size={17} color="#0091DA" />
                            <span>Par <strong>Maroan Gharib</strong> — Frigoriste &amp; Dirigeant Air G Énergie (Miramas)</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                            <Calendar size={17} color="#0091DA" />
                            <span>Mis à jour le {date}</span>
                        </div>
                        {post.reading_time && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                                <Clock size={17} color="#0091DA" />
                                <span>{post.reading_time} min de lecture</span>
                            </div>
                        )}
                    </div>

                    {/* Trust Signals Strip */}
                    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                        <GainableVerifiedBadge compact nofollow />
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            background: '#FFFFFF',
                            border: '1px solid #E2E8F0',
                            borderRadius: '0.75rem',
                            padding: '0.5rem 0.9rem',
                            fontSize: '0.85rem',
                            fontWeight: 700,
                            color: '#0F172A'
                        }}>
                            <Star size={16} fill="#F59E0B" color="#F59E0B" />
                            <span>+215 avis clients Google (5/5)</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Image */}
            <div className="container" style={{ maxWidth: '900px', margin: '-1.75rem auto 0', padding: '0 1rem', position: 'relative', zIndex: 10 }}>
                {post.featured_image && (
                    <img
                        src={post.featured_image}
                        alt={post.featured_image_alt || post.title}
                        width={1280}
                        height={720}
                        style={{
                            width: '100%',
                            height: 'auto',
                            maxHeight: '500px',
                            objectFit: 'cover',
                            borderRadius: '1rem',
                            boxShadow: '0 12px 28px -6px rgba(15, 23, 42, 0.14)'
                        }}
                    />
                )}
            </div>

            {/* Content */}
            <div className="container" style={{ maxWidth: '820px', margin: '0 auto', padding: '3rem 1rem 4.5rem' }}>
                <div
                    className="article-content"
                    dangerouslySetInnerHTML={{ __html: post.content || '' }}
                />
            </div>

            {/* CTA Footer */}
            <div style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E3A5F 100%)', padding: '4rem 0', textAlign: 'center', color: 'white' }}>
                <div className="container" style={{ maxWidth: '820px', margin: '0 auto', padding: '0 1rem' }}>
                    <h2 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'white', marginBottom: '0.9rem' }}>
                        Un projet d&apos;installation, un entretien Cerfa ou un diagnostic à planifier ?
                    </h2>
                    <p style={{ fontSize: '1.08rem', color: '#CBD5E1', marginBottom: '2rem', lineHeight: 1.65 }}>
                        Basée à Miramas, notre équipe intervient sur Salon-de-Provence, Istres, Saint-Chamas, Pélissanne, Lambesc, les Alpilles et tout le Pays d&apos;Aix — étude gratuite à domicile ou réservation en ligne immédiate.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                        <Link href="/reservation-en-ligne" className="btn btn-primary" style={{
                            background: '#48BB78',
                            color: 'white',
                            padding: '1rem 1.85rem',
                            borderRadius: '0.6rem',
                            fontSize: '1.02rem',
                            fontWeight: '700',
                            textDecoration: 'none',
                            boxShadow: '0 4px 12px rgba(72, 187, 120, 0.3)'
                        }}>
                            Réserver un Entretien en Ligne (dès 156 € TTC)
                        </Link>
                        <Link href="/devis-installation-climatisation" className="btn btn-primary" style={{
                            background: '#FF6B00',
                            color: 'white',
                            padding: '1rem 1.85rem',
                            borderRadius: '0.6rem',
                            fontSize: '1.02rem',
                            fontWeight: '700',
                            textDecoration: 'none',
                            boxShadow: '0 4px 12px rgba(255, 107, 0, 0.3)'
                        }}>
                            Étude &amp; Devis Installation Gratuit
                        </Link>
                        <Link href="/zones-intervention" style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.25)',
                            color: 'white',
                            padding: '1rem 1.5rem',
                            borderRadius: '0.6rem',
                            fontSize: '0.98rem',
                            fontWeight: '600',
                            textDecoration: 'none'
                        }}>
                            Voir nos 27 communes (13)
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    );
}
