import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required and must be a string' }, { status: 400 });
    }

    // IMPORTANT: Replace 'YOUR_PROJECT_ID' with your actual Google Cloud project ID.
    const response = await fetch('https://us-central1-YOUR_PROJECT_ID.cloudfunctions.net/talkToNatalie', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      throw new Error(`Cloud Function error: ${response.statusText}`);
    }

    const data = await response.json();
    if (data.error) {
      throw new Error(data.error);
    }

    return NextResponse.json({
      text: data.response,
      audioUrl: data.audio,
    });
  } catch (error) {
    console.error('Error calling ElevenLabs proxy:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to communicate with ElevenLabs' },
      { status: 500 }
    );
  }
}
