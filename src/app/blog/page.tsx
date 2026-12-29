import { getPublishedPosts } from '@/lib/blog-public';
import BlogCard from '@/components/blog/BlogCard';
import GainableVerifiedBadge from '@/components/ui/GainableVerifiedBadge';
import { Metadata } from 'next';
import { getSeoAlternates } from '@/lib/seo-url';

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
    const alternates = await getSeoAlternates('/blog');
    return {
        title: 'Guides Gainable, Climatisation, Entretien & VMC (13) | Air G Énergie',
        description: "Dossiers techniques d'artisan frigoriste : climatisation gainable Airzone, pression statique, choix split/console, Décret 2020-912, canicule en Provence et VMC.",
        alternates,
    };
}

export default async function BlogIndex() {
    const posts = await getPublishedPosts();

    return (
        <div>
            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, #0F172A 0%, #1E3A5F 100%)',
                color: 'white',
                padding: '5rem 0 4rem',
                textAlign: 'center'
            }}>
                <div className="container" style={{ maxWidth: '860px', margin: '0 auto', padding: '0 1rem' }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        background: 'rgba(56, 189, 248, 0.14)',
                        border: '1px solid rgba(56, 189, 248, 0.35)',
                        color: '#E0F2FE',
                        padding: '0.4rem 1rem',
                        borderRadius: '9999px',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        marginBottom: '1.25rem'
                    }}>
                        <span>Le génie climatique expliqué par un artisan — +215 avis Google 5★</span>
                    </div>

                    <h1 style={{
                        fontSize: 'clamp(2rem, 4.5vw, 3rem)',
                        marginBottom: '1.25rem',
                        fontWeight: '800',
                        lineHeight: '1.15'
                    }}>
                        Guides &amp; Retours de Terrain <span style={{ color: '#38BDF8' }}>Gainable, Climatisation &amp; Air Intérieur</span>
                    </h1>
                    <p style={{
                        fontSize: '1.18rem',
                        opacity: 0.92,
                        lineHeight: '1.65',
                        color: '#E2E8F0',
                        marginBottom: '1.75rem'
                    }}>
                        Dimensionnement aéraulique, zoning Airzone, choix honnête des marques, tarifs TTC d&apos;entretien réglementaire (Décret 2020-912) et adaptation aux vagues de chaleur dans les Bouches-du-Rhône.
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <GainableVerifiedBadge compact nofollow />
                    </div>
                </div>
            </section>

            {/* Posts Grid */}
            <section style={{ padding: '4rem 0', background: '#F8FAFC' }}>
                <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>

                    {posts.length > 0 ? (
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
                            gap: '2.25rem'
                        }}>
                            {posts.map((post) => (
                                <BlogCard key={post.id} post={post} />
                            ))}
                        </div>
                    ) : (
                        <div style={{
                            textAlign: 'center',
                            padding: '4rem 2rem',
                            background: 'white',
                            borderRadius: '1rem',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                            maxWidth: '600px',
                            margin: '0 auto'
                        }}>
                            <h2 style={{ color: '#0F172A', marginBottom: '1rem' }}>Le blog est en cours de mise à jour</h2>
                            <p style={{ color: '#64748B' }}>Revenez très vite pour consulter nos dossiers techniques !</p>
                        </div>
                    )}

                </div>
            </section>
        </div>
    );
}
