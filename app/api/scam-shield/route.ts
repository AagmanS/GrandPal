import { NextResponse } from 'next/server';
import { analyzeImageForScam } from '@/lib/gemini-api';

export async function POST(request: Request) {
  try {
    const { imageBase64, apiKey } = await request.json();
    
    if (!imageBase64 || !apiKey) {
      return NextResponse.json(
        { error: 'Missing image data or API key' },
        { status: 400 }
      );
    }
    
    const result = await analyzeImageForScam(apiKey, imageBase64);
    
    return NextResponse.json({ result });
  } catch (error) {
    console.error('Scam shield error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze image for scams' },
      { status: 500 }
      );
  }
}