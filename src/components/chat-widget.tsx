
'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';

const AGENT_ID = 'agent_3101k2b18dr1f7yrd5gq0bzm1ppq';

export function ChatWidget() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isRendered, setIsRendered] = useState(false);

  useEffect(() => {
    const renderWidget = () => {
      if (containerRef.current && !isRendered && window.elevenlabs?.convai?.render) {
        window.elevenlabs.convai.render(containerRef.current, {
          agentId: AGENT_ID,
        });
        setIsRendered(true);
      }
    };
    
    // Check if the script is already loaded
    if (window.elevenlabs?.convai?.render) {
      setIsLoaded(true);
      renderWidget();
    } else {
      // If not, set up an interval to check for it.
      const intervalId = setInterval(() => {
        if (window.elevenlabs?.convai?.render) {
          setIsLoaded(true);
          renderWidget();
          clearInterval(intervalId);
        }
      }, 100);
      return () => clearInterval(intervalId);
    }

  }, [isRendered]);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center p-8 bg-muted rounded-lg min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading Chat...</span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      id="elevenlabs-chat-widget"
      className="w-full max-w-md min-h-[400px] rounded-lg bg-card" 
    />
  );
}
