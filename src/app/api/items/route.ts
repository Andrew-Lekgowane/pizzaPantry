import { connectDB } from '@/lib/mangodb'
import Item from '@/models/Item'
import AuditLog from '@/models/AuditLog'
import { ItemSchema } from '@/schemas/item'
import { NextResponse } from 'next/server'
import { auth, clerkClient } from '@clerk/nextjs/server'
import type { ItemQuery, SortOptions } from '@/types'

export async function GET(req: Request) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    await connectDB()
    
    const { searchParams } = new URL(req.url)
    const search = searchParams.get('search')
    const category = searchParams.get('category')
    const sortBy = searchParams.get('sortBy') || 'createdAt'
    const sortOrder = searchParams.get('sortOrder') || 'desc'
    const page = parseInt(searchParams.get('page') || '1', 10)
    const limit = parseInt(searchParams.get('limit') || '6', 10)

    const query: ItemQuery = {}
    
    if (search) {
      query.name = { $regex: search, $options: 'i' }
    }
    
    if (category && category !== 'all') {
      query.category = category
    }

    const sortOptions: SortOptions = {}
    sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1

    const skip = (page - 1) * limit
    const [items, total] = await Promise.all([
      Item.find(query).sort(sortOptions).skip(skip).limit(limit),
      Item.countDocuments(query)
    ])

    return NextResponse.json({
      items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('GET /api/items error:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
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

    // Get user info for audit log
    const client = await clerkClient()
    const user = await client.users.getUser(userId)
    const userName = `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.emailAddresses[0]?.emailAddress

    // Create audit log
    await AuditLog.create({
      itemId: newItem._id,
      itemName: newItem.name,
      action: 'created',
      userId,
      userName,
      newQuantity: newItem.quantity,
      changes: parsed.data,
    })

    return NextResponse.json(newItem, { status: 201 })
  } catch (error) {
    console.error('POST /api/items error:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
