import { connectDB } from '@/lib/mangodb'
import Item from '@/models/Item'
import { ItemSchema } from '@/schemas/item'
import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

export async function GET() {
  await connectDB()
  const items = await Item.find().sort({ createdAt: -1 })
  return NextResponse.json(items)
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()
    const parsed = ItemSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
    }

    await connectDB()
    const newItem = await Item.create({ ...parsed.data, createdBy: userId })
    return NextResponse.json(newItem)
  } catch (error: any) {
    console.error(error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
