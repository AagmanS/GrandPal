import { NextResponse } from 'next/server';
import { simplifyJargon } from '@/lib/gemini-api';

export async function POST(request: Request) {
  try {
    const { text, apiKey } = await request.json();
    
    if (!text || !apiKey) {
      return NextResponse.json(
        { error: 'Missing text or API key' },
        { status: 400 }
      );
    }
    
    const result = await simplifyJargon(apiKey, text);
    
    return NextResponse.json({ result });
  } catch (error) {
    console.error('Jargon simplifier error:', error);
    return NextResponse.json(
      { error: 'Failed to simplify jargon' },
      { status: 500 }
    );
  }
}