import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'

export async function GET() {
  try {
    const client = new MongoClient(process.env.MONGODB_URI!)
    await client.connect()
    
    
    await client.db('admin').command({ ping: 1 })
    
    await client.close()
    
    return NextResponse.json({ 
      success: true, 
      message: 'MongoDB connected successfully!' 
    })
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}