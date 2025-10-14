import { connectDB } from '@/lib/mangodb'
import Item from '@/models/Item'
import AuditLog from '@/models/AuditLog'
import { ItemUpdateSchema } from '@/schemas/item'
import { NextResponse } from 'next/server'
import { auth, clerkClient } from '@clerk/nextjs/server'

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { id } = await params
    await connectDB()
    
    const item = await Item.findById(id)
    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 })
    }

    return NextResponse.json(item)
  } catch (error) {
    console.error('GET /api/items/[id] error:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { id } = await params
    const body = await req.json()
    const parsed = ItemUpdateSchema.safeParse(body)
    
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
    }

    await connectDB()
    
    const oldItem = await Item.findById(id)
    if (!oldItem) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 })
    }

    const updatedItem = await Item.findByIdAndUpdate(
      id,
      { ...parsed.data, updatedBy: userId },
      { new: true, runValidators: true }
    )

    // Get user info for audit log
    const client = await clerkClient()
    const user = await client.users.getUser(userId)
    const userName = `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.emailAddresses[0]?.emailAddress

    // Track what changed
    const changes: Record<string, unknown> = {}
    Object.keys(parsed.data).forEach((key) => {
      const typedKey = key as keyof typeof parsed.data
      if (oldItem[typedKey] !== parsed.data[typedKey]) {
        changes[key] = { from: oldItem[typedKey], to: parsed.data[typedKey] }
      }
    })

    // Always create audit log, even if nothing changed
    await AuditLog.create({
      itemId: updatedItem!._id,
      itemName: updatedItem!.name,
      action: Object.keys(changes).length > 0 ? 'updated' : 'viewed',
      userId,
      userName,
      changes: Object.keys(changes).length > 0 ? changes : undefined,
    })

    return NextResponse.json(updatedItem)
  } catch (error) {
    console.error('PATCH /api/items/[id] error:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { id } = await params
    await connectDB()
    
    const item = await Item.findById(id)
    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 })
    }

    await Item.findByIdAndDelete(id)

    // Get user info for audit log
    const client = await clerkClient()
    const user = await client.users.getUser(userId)
    const userName = `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.emailAddresses[0]?.emailAddress

    // Create audit log
    await AuditLog.create({
      itemId: item._id,
      itemName: item.name,
      action: 'deleted',
      userId,
      userName,
      previousQuantity: item.quantity,
    })

    return NextResponse.json({ message: 'Item deleted successfully' })
  } catch (error) {
    console.error('DELETE /api/items/[id] error:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
