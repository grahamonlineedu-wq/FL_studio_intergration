import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import fs from 'fs'
import path from 'path'

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json()
    
    if (!prompt) {
      return NextResponse.json({ success: false, error: 'Prompt required' }, { status: 400 })
    }

    const midFile = 'public/downloads/Amapiano_113_G_Minor_Vocal_Chops_84bars.mid'
    const mdFile = 'public/briefs/amapiano-113-v2.md'
    
    const midBuffer = fs.readFileSync(path.join(process.cwd(), midFile))
    const mdContent = fs.readFileSync(path.join(process.cwd(), mdFile), 'utf-8')
    const midiBase64 = midBuffer.toString('base64')
    
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown'
    
    const generation = await prisma.generation.create({
      data: { 
        prompt, 
        midiBase64, 
        brief: mdContent,
        bpm: 113,
        key: 'G Minor',
        genre: 'Amapiano',
        ip
      }
    })
    
    return NextResponse.json({
      success: true,
      id: generation.id,
      midiBase64,
      brief: mdContent,
      engine: "Grahm's 'n' Melody"
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ success: false, error: 'Generation failed' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const generations = await prisma.generation.findMany({ 
      orderBy: { createdAt: 'desc' }, 
      take: 20,
      select: {
        id: true,
        prompt: true,
        bpm: true,
        key: true,
        genre: true,
        createdAt: true
      }
    })
    return NextResponse.json({ success: true, data: generations })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch history' }, { status: 500 })
  }
}
