import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import { DEMO_PRODUCTS } from '@/lib/products'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get('category')
  const featured = searchParams.get('featured')

  try {
    const supabase = createServerClient()

    let query = supabase
      .from('products')
      .select('*, variants(*), category:categories(*)')
      .eq('active', true)
      .order('created_at', { ascending: false })

    if (category) {
      query = query.eq('category_id', category)
    }
    if (featured === 'true') {
      query = query.eq('featured', true)
    }

    const { data, error } = await query

    if (error || !data) {
      return NextResponse.json(DEMO_PRODUCTS)
    }

    return NextResponse.json(data)
  } catch {
    return NextResponse.json(DEMO_PRODUCTS)
  }
}
