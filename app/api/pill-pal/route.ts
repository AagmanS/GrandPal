import { NextResponse } from 'next/server';
import { readMedicineLabel } from '@/lib/gemini-api';

export async function POST(request: Request) {
  try {
    const { imageBase64, apiKey } = await request.json();
    
    if (!imageBase64 || !apiKey) {
      return NextResponse.json(
        { error: 'Missing image data or API key' },
        { status: 400 }
      );
    }
    
    const result = await readMedicineLabel(apiKey, imageBase64);
    
    return NextResponse.json({ result });
  } catch (error) {
    console.error('Pill Pal error:', error);
    return NextResponse.json(
      { error: 'Failed to read medicine label' },
      { status: 500 }
    );
  }
}