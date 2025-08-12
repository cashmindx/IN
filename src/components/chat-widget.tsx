
'use client';

import { useEffect, useRef, useState } from 'react';
import { ClientOnly } from './client-only';

const AGENT_ID = 'agent_3101k2b18dr1f7yrd5gq0bzm1ppq';

export function ChatWidget() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isRendered, setIsRendered] = useState(false);

  useEffect(() => {
    // Function to check for the library and render the widget
    const tryRenderWidget = () => {
      if (
        !isRendered &&
        containerRef.current &&
        window.elevenlabs &&
        window.elevenlabs.convai &&
        typeof window.elevenlabs.convai.render === 'function'
      ) {
        window.elevenlabs.convai.render(containerRef.current, {
          agentId: AGENT_ID,
        });
        setIsRendered(true); // Mark as rendered to prevent re-rendering
        return true; // Indicate success
      }
      return false; // Indicate failure
    };

    // If already rendered, do nothing
    if (isRendered) {
      return;
    }

    // Try to render immediately
    if (tryRenderWidget()) {
      return;
    }

    // If it fails, set up an interval to check for the library
    const intervalId = setInterval(() => {
      if (tryRenderWidget()) {
        clearInterval(intervalId); // Clear interval on success
      }
    }, 100); // Check every 100ms

    // Cleanup function to clear the interval if the component unmounts
    return () => clearInterval(intervalId);
  }, [isRendered]); // Rerun effect if isRendered changes

  return (
    <ClientOnly>
      <div
        ref={containerRef}
        id="elevenlabs-chat-widget"
        className="w-full max-w-md min-h-[400px]" // Added min-height to ensure container has space
      />
    </ClientOnly>
  );
}
