import { NextResponse } from 'next/server';
import { natalieConversation } from '@/ai/flows/natalie-conversation';

export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required and must be a string' }, { status: 400 });
    }
    
    const response = await natalieConversation({ prompt: message });

    return NextResponse.json({
      text: response.text,
      audioUrl: response.audioUrl,
    });
  } catch (error) {
    console.error('Error in talk-to-natalie route:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to communicate with the agent.' },
      { status: 500 }
    );
  }
}
