
'use client';

import { BrainCircuit } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function FeedbackSection() {
  return (
    <section id="feedback" className="py-16 sm:py-24 w-full">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <BrainCircuit className="h-8 w-8 text-primary" />
            Chat with Natalie
          </CardTitle>
          <CardDescription>
            Interact directly with your AI business coach to get instant, personalized advice.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <iframe
                src="https://app.thinkstack.ai/bot/index.html?chatbot_id=689dc9d728d9dabf74bc2a52&type=inline"
                frameBorder="0"
                width="100%"
                height="100%"
                style={{ minHeight: '500px' }}>
            </iframe>
        </CardContent>
      </Card>
    </section>
  );
}
