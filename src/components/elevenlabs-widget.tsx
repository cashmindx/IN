
'use client';

import Script from 'next/script';

export function ElevenLabsWidget() {
  return (
    <>
      <div 
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 1000
        }}
        dangerouslySetInnerHTML={{ __html: '<elevenlabs-convai agent-id="agent_9601k1vj4ffqf6dafbzgk46e5yqe"></elevenlabs-convai>' }} 
      />
      <Script 
        src="https://unpkg.com/@elevenlabs/convai-widget-embed" 
        strategy="lazyOnload"
      />
    </>
  );
}
