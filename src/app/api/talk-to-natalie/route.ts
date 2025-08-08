import { natalieResponse } from '@/ai/flows/natalie-response';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { message, conversationHistory } = await req.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // 1. Get text response from Natalie
    const response = await natalieResponse({ userInput: message, currentConversation: conversationHistory });
    const natalieText = response.response;

    // 2. Convert text response to speech
    const audioResponse = await textToSpeech(natalieText);
    const audioUrl = audioResponse.media;

    return NextResponse.json({ text: natalieText, audioUrl });
  } catch (error: any) {
    console.error('Error in talk-to-natalie API:', error);
    return NextResponse.json({ error: error.message || 'An internal server error occurred' }, { status: 500 });
  }
}
