
'use client';

import { ClientOnly } from './client-only';

export function ChatWidget() {
  return (
    <ClientOnly>
      <div id="chatbot-container" className="w-full max-w-md min-h-[500px] rounded-lg bg-card shadow-lg mx-auto">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold">Chat with Natalie</h3>
          <p className="text-sm text-muted-foreground">Your AI business strategist is ready to help.</p>
        </div>
        <div className="h-[450px]">
          <elevenlabs-convai agent-id="agent_3101k2b18dr1f7yrd5gq0bzm1ppq"></elevenlabs-convai>
        </div>
      </div>
    </ClientOnly>
  );
}
