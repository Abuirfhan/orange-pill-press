import { supabase } from '@/lib/supabase'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const slug = searchParams.get('slug')

  if (!slug) return NextResponse.json({ error: 'No slug' }, { status: 400 })

  const { data } = await supabase
    .from('articles')
    .select('title, excerpt, featured_image, slug')
    .eq('slug', slug)
    .single()

  return NextResponse.json(data ?? {})
}