
import { natalieConversation } from '@/ai/flows/natalie-conversation';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { message, conversationHistory } = await req.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const response = await natalieConversation({ userInput: message, currentConversation: conversationHistory });

    return NextResponse.json({ text: response.text, audioUrl: response.audioUrl });
  } catch (error: any) {
    console.error('Error in talk-to-natalie API:', error);
    return NextResponse.json({ error: error.message || 'An internal server error occurred' }, { status: 500 });
  }
}
