
'use client';

import { ClientOnly } from './client-only';

const AGENT_ID = 'agent_3101k2b18dr1f7yrd5gq0bzm1ppq';

export function ChatWidget() {
  return (
    <ClientOnly>
      <div className="w-full max-w-md min-h-[400px] rounded-lg bg-card">
        <elevenlabs-convai agent-id={AGENT_ID}></elevenlabs-convai>
      </div>
    </ClientOnly>
  );
}
