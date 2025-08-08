import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { audioBase64, message } = await request.json();
    if (!audioBase64 && (!message || typeof message !== 'string')) {
      return NextResponse.json({ error: 'Audio or text message is required' }, { status: 400 });
    }

    // IMPORTANT: Replace YOUR_PROJECT_ID with your actual Firebase project ID
    const response = await fetch('https://us-central1-YOUR_PROJECT_ID.cloudfunctions.net/talkToNatalie', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ audioBase64, message }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`Cloud Function error: ${response.status} ${errorBody}`);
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
