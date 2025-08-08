
import { NextResponse } from 'next/server';
import { natalieConversation } from '@/ai/flows/natalie-conversation';

export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const response = await natalieConversation({ message });

    return NextResponse.json({
      text: response.text,
      audioUrl: response.audioUrl,
    });
  } catch (error) {
    console.error('Error in talk-to-natalie API route:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
    return NextResponse.json(
      { error: `Failed to get response from Natalie: ${errorMessage}` },
      { status: 500 }
    );
  }
}
