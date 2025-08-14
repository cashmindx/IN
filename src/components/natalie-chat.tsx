
'use client';
import { useEffect, useRef } from 'react';

export function NatalieChat() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasRendered = useRef(false);

  useEffect(() => {
    if (containerRef.current && !hasRendered.current) {
      if (window.elevenlabs) {
        window.elevenlabs.convai.render(
          containerRef.current,
          {
            agentId: "agent_9601k1vj4ffqf6dafbzgk46e5yqe",
          }
        );
        hasRendered.current = true;
      } else {
        console.error("ElevenLabs ConvAI script not loaded.");
      }
    }
  }, []);

  return <div ref={containerRef} className="w-full h-[500px] rounded-lg bg-card" />;
}
