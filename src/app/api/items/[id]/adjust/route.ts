import { connectDB } from '@/lib/mangodb'
import Item from '@/models/Item'
import AuditLog from '@/models/AuditLog'
import { QuantityAdjustmentSchema } from '@/schemas/item'
import { NextResponse } from 'next/server'
import { auth, clerkClient } from '@clerk/nextjs/server'

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { id } = await params
    const body = await req.json()
    const parsed = QuantityAdjustmentSchema.safeParse(body)
    
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
    }

    await connectDB()
    
    const item = await Item.findById(id)
    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 })
    }

    const previousQuantity = item.quantity
    const newQuantity = previousQuantity + parsed.data.delta

    // Prevent negative quantities
    if (newQuantity < 0) {
      return NextResponse.json(
        { error: 'Cannot reduce quantity below zero' },
        { status: 400 }
      )
    }

    item.quantity = newQuantity
    item.updatedBy = userId
    await item.save()

    // Get user info for audit log
    const client = await clerkClient()
    const user = await client.users.getUser(userId)
    const userName = `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.emailAddresses[0]?.emailAddress

    // Create audit log
    const action = parsed.data.delta > 0 ? 'quantity_added' : 'quantity_removed'
    await AuditLog.create({
      itemId: item._id,
      itemName: item.name,
      action,
      userId,
      userName,
      previousQuantity,
      newQuantity,
      delta: parsed.data.delta,
      notes: parsed.data.notes,
    })

    return NextResponse.json(item)
  } catch (error: any) {
    console.error('POST /api/items/[id]/adjust error:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
