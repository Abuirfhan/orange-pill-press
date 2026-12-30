export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const res = await fetch(
    `https://orange-pill-press.vercel.app/api/articles?slug=${slug}`,
    { cache: 'no-store' }
  )
  const article = await res.json()

  if (!article?.title) return {}

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `https://orange-pill-press.vercel.app/articles/${article.slug}`,
      images: article.featured_image
        ? [{ url: article.featured_image, width: 1200, height: 630 }]
        : [],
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

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}