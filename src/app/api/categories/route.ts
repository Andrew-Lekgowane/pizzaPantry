import { connectDB } from '@/lib/mangodb'
import Item from '@/models/Item'
import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

export async function GET() {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    await connectDB()
    
    const categories = await Item.distinct('category')
    return NextResponse.json(categories.sort())
  } catch (error: any) {
    console.error('GET /api/categories error:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
