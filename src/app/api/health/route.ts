import { connectDB } from '@/lib/mangodb'
import { NextResponse } from 'next/server'
import mongoose from 'mongoose'

export async function GET() {
  try {
    await connectDB()
    
    const isConnected = mongoose.connection.readyState === 1
    const dbName = mongoose.connection.db?.databaseName
    
    return NextResponse.json({
      status: 'ok',
      database: {
        connected: isConnected,
        name: dbName || 'unknown',
        state: mongoose.connection.readyState,
        states: {
          0: 'disconnected',
          1: 'connected',
          2: 'connecting',
          3: 'disconnecting'
        }
      },
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({
      status: 'error',
      database: {
        connected: false,
        error: message
      },
      timestamp: new Date().toISOString()
    }, { status: 500 })
  }
}
