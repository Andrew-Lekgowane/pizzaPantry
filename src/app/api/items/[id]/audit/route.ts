import { connectDB } from '@/lib/mangodb'
import AuditLog from '@/models/AuditLog'
import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { id } = await params
    await connectDB()
    
    const logs = await AuditLog.find({ itemId: id }).sort({ createdAt: -1 }).limit(50)
    return NextResponse.json(logs)
  } catch (error: any) {
    console.error('GET /api/items/[id]/audit error:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
