import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import LightningModal from './LightningModal'

interface Article {
  id: number
  title: string
  slug: string
  content?: string
  excerpt: string
  category: string
  read_time_mins: number
  published_at: string
  featured_image: string | null
}

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

const TAGS: Record<string, string> = {
  'Bitcoin': '#f7931a',
  'Nostr': '#a855f7',
  'Austrian economics': '#3b82f6',
  'Fiat & Debt': '#ef4444',
  'Fiat & War': '#ef4444',
  'Fiat': '#ef4444',
  'Bitcoin & self-custody': '#f7931a',
  'Genesis block': '#f7931a',
  'Time': '#22c55e',
  'Power': '#ef4444',
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const { data: article } = await supabase
    .from('articles')
    .select('title, excerpt, featured_image')
    .eq('slug', slug)
    .single()

  if (!article) return {}

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: article.featured_image ? [{ url: article.featured_image }] : [],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: article.featured_image ? [article.featured_image] : [],
    },
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const { data: article } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .single()

  if (!article) notFound()

  const { data: related } = await supabase
    .from('articles')
    .select('id, title, slug, excerpt, category, read_time_mins, published_at, featured_image')
    .eq('category', article.category)
    .neq('slug', slug)
    .limit(3)

  const tagColor = TAGS[article.category] || '#888880'

  return (
    <>
      <main style={{ maxWidth: '900px', margin: '0 auto' }}>

        <div style={{ padding: '1.5rem 3rem 0' }}>
          <a href="/" style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.75rem', color: 'var(--muted)',
            textDecoration: 'none',
          }}>← All Articles</a>
        </div>

        {article.featured_image ? (
          <>
            {/* Image only — no text overlay */}
            <div style={{
              backgroundImage: `url(${article.featured_image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              height: '400px',
              margin: '1.5rem 0 0',
            }} />

            {/* Title and meta below the image */}
            <div style={{ padding: '2rem 3rem 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <span style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '0.65rem', color: tagColor,
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  border: `1px solid ${tagColor}`,
                  padding: '0.25rem 0.6rem', borderRadius: '2px',
                }}>{article.category}</span>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.7rem', color: 'var(--muted)' }}>
                  {article.read_time_mins} min read · {fmtDate(article.published_at)}
                </span>
              </div>
              <h1 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
                fontWeight: 900, lineHeight: 1.2,
                color: 'var(--white)', maxWidth: '700px',
              }}>{article.title}</h1>
            </div>
          </>
        ) : (
          <div style={{ padding: '3rem 3rem 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <span style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '0.65rem', color: tagColor,
                letterSpacing: '0.15em', textTransform: 'uppercase',
                border: `1px solid ${tagColor}`,
                padding: '0.25rem 0.6rem', borderRadius: '2px',
              }}>{article.category}</span>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.7rem', color: 'var(--muted)' }}>
                {article.read_time_mins} min read · {fmtDate(article.published_at)}
              </span>
            </div>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
              fontWeight: 900, lineHeight: 1.2, color: 'var(--white)',
            }}>{article.title}</h1>
          </div>
        )}

        <div style={{ padding: '2rem 3rem 0' }}>
          <p style={{
            borderLeft: '3px solid var(--gold)',
            paddingLeft: '1.5rem',
            color: 'var(--muted)',
            fontSize: '1.1rem',
            lineHeight: 1.7,
            fontStyle: 'italic',
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 300,
          }}>{article.excerpt}</p>
        </div>

        <div style={{ margin: '2rem 3rem 0', borderTop: '1px solid var(--border)' }} />

        <div
          className="article-content"
          style={{ padding: '2rem 3rem' }}
          dangerouslySetInnerHTML={{ __html: article.content ?? '' }}
        />

        <div style={{ margin: '0 3rem', borderTop: '1px solid var(--border)' }} />

        <LightningModal />

        {related && related.length > 0 && (
          <div style={{ padding: '0 3rem 4rem' }}>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.65rem', color: 'var(--gold)',
              letterSpacing: '0.2em', textTransform: 'uppercase',
              marginBottom: '1.5rem',
            }}>More in {article.category}</p>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {related.map(r => (
                <a key={r.id} href={`/articles/${r.slug}`} style={{ textDecoration: 'none' }}>
                  <div style={{
                    border: '1px solid var(--border)',
                    borderRadius: '4px',
                    padding: '1.25rem',
                    background: 'var(--bg2)',
                  }}>
                    <h3 style={{
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 700, color: 'var(--white)',
                      marginBottom: '0.5rem', fontSize: '1rem',
                    }}>{r.title}</h3>
                    <p style={{ color: 'var(--muted)', fontSize: '0.8rem', fontWeight: 300 }}>
                      {r.read_time_mins} min read · {fmtDate(r.published_at)}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

      </main>
    </>
  )
}
