
'use client';

import { useEffect } from 'react';

export function ChatWidget() {
  useEffect(() => {
    const existingScript = document.querySelector('script[src="https://app.thinkstack.ai/bot/thinkstackai-loader.min.js"]');
    if (existingScript) {
        // Assume the script is already handling the bot rendering.
        // If not, we might need a more sophisticated check.
        return;
    }

    const script = document.createElement('script');
    script.src = 'https://app.thinkstack.ai/bot/thinkstackai-loader.min.js';
    script.setAttribute('chatbot_id', '689dc9d728d9dabf74bc2a52');
    script.setAttribute('data-type', 'default');
    script.async = true;

    const container = document.getElementById('chatbot-container');
    if (container) {
      container.appendChild(script);
    } else {
      document.body.appendChild(script);
    }

    return () => {
        // Cleanup if the component unmounts
        const botIframe = document.querySelector('iframe[src*="thinkstack.ai/bot/index.html"]');
        if (botIframe?.parentElement) {
            botIframe.parentElement.remove();
        }
        if (script.parentNode) {
            script.parentNode.removeChild(script);
        }
    };
  }, []);

  return (
    <div id="chatbot-container" className="w-full max-w-md min-h-[500px] rounded-lg bg-card">
         <div 
            id="689dc9d728d9dabf74bc2a52" 
            className="w-full h-full"
          >
        </div>
    </div>
  );
}
