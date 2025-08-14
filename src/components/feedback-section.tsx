
'use client';

import { useEffect } from 'react';
import { BrainCircuit } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function FeedbackSection() {
  useEffect(() => {
    const existingScript = document.querySelector('script[src="https://app.thinkstack.ai/bot/thinkstackai-loader.min.js"]');
    if (existingScript) {
        return;
    }

    const script = document.createElement('script');
    script.src = 'https://app.thinkstack.ai/bot/thinkstackai-loader.min.js';
    script.setAttribute('chatbot_id', '689dc9d728d9dabf74bc2a52');
    script.setAttribute('data-type', 'default');
    script.async = true;
    
    document.body.appendChild(script);

    return () => {
      // Find the bot iframe and remove it.
      const botIframe = document.querySelector('iframe[src*="thinkstack.ai/bot/index.html"]');
      if (botIframe?.parentElement) {
        botIframe.parentElement.remove();
      }
      // It's generally not safe to remove the script tag itself,
      // as it might have already executed and set up global state.
      // But for this loader, it might be okay. If issues arise, remove this.
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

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
          <div 
            id="689dc9d728d9dabf74bc2a52" 
            className="w-full h-[500px] bg-background rounded-md"
          >
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
