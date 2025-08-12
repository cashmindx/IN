
'use client';

import { useEffect, useRef } from 'react';
import { ClientOnly } from './client-only';

const AGENT_ID = 'agent_9601k1vj4ffqf6dafbzgk46e5yqe';

export function ChatWidget() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isRendered = useRef(false);

  useEffect(() => {
    const renderWidget = () => {
      if (
        !isRendered.current &&
        containerRef.current &&
        window.elevenlabs &&
        window.elevenlabs.convai
      ) {
        window.elevenlabs.convai.render(containerRef.current, {
          agentId: AGENT_ID,
        });
        isRendered.current = true;
      }
    };

    // Attempt to render immediately if the script is already loaded
    renderWidget();

    // Also handle cases where the script loads after this component mounts
    const script = document.querySelector(
      'script[src*="@elevenlabs/convai-widget-embed"]'
    );
    if (script) {
      script.addEventListener('load', renderWidget);
      return () => {
        script.removeEventListener('load', renderWidget);
      };
    }
  }, []);

  return (
    <ClientOnly>
      <div
        ref={containerRef}
        id="elevenlabs-chat-widget"
        className="w-full max-w-md"
      />
    </ClientOnly>
  );
}
