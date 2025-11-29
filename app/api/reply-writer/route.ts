import { NextResponse } from 'next/server';
import { generateReplyDraft } from '@/lib/gemini-api';

export async function POST(request: Request) {
  try {
    const { recipient, tone, topic, apiKey } = await request.json();
    
    if (!recipient || !tone || !topic || !apiKey) {
      return NextResponse.json(
        { error: 'Missing required fields or API key' },
        { status: 400 }
      );
    }
    
    const result = await generateReplyDraft(apiKey, recipient, tone, topic);
    
    return NextResponse.json({ result });
  } catch (error) {
    console.error('Reply writer error:', error);
    return NextResponse.json(
      { error: 'Failed to generate reply draft' },
      { status: 500 }
    );
  }
}