
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mic, MicOff, Loader2, Check } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { getElevenLabsSignedUrl } from '@/ai/flows/get-elevenlabs-signed-url';

type CallState = 'idle' | 'connecting' | 'connected' | 'listening' | 'speaking' | 'error';

export function HeroSection() {
  const [callState, setCallState] = useState<CallState>('idle');
  const wsRef = useRef<WebSocket | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioQueueRef = useRef<ArrayBuffer[]>([]);
  const isPlayingRef = useRef(false);

  const handleCallClick = async () => {
    if (callState !== 'idle' && callState !== 'error') {
      wsRef.current?.close();
      setCallState('idle');
      return;
    }

    setCallState('connecting');
    try {
      const { url } = await getElevenLabsSignedUrl({
        agentId: "agent_9601k1vj4ffqf6dafbzgk46e5yqe",
      });

      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext();
      }

      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        setCallState('connected');
        setTimeout(() => setCallState('listening'), 100);
      };

      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.audio) {
          const audioChunk = Buffer.from(data.audio, 'base64');
          audioQueueRef.current.push(audioChunk.buffer);
          playAudioQueue();
        }
        if (data.isSpeaking !== undefined) {
          setCallState(data.isSpeaking ? 'speaking' : 'listening');
        }
      };

      ws.onerror = (error) => {
        console.error("WebSocket Error:", error);
        setCallState('error');
      };

      ws.onclose = () => {
        setCallState('idle');
      };

    } catch (error) {
      console.error("Failed to get call URL:", error);
      setCallState('error');
    }
  };

  const playAudioQueue = async () => {
    if (isPlayingRef.current || audioQueueRef.current.length === 0) {
      return;
    }

    isPlayingRef.current = true;
    const audioBuffer = audioQueueRef.current.shift()!;
    
    try {
      const decodedAudio = await audioContextRef.current!.decodeAudioData(audioBuffer);
      const source = audioContextRef.current!.createBufferSource();
      source.buffer = decodedAudio;
      source.connect(audioContextRef.current!.destination);
      source.start();
      source.onended = () => {
        isPlayingRef.current = false;
        playAudioQueue();
      };
    } catch(e) {
        console.error('Error playing audio', e);
        isPlayingRef.current = false;
        // Try to play the next chunk if this one fails
        setTimeout(playAudioQueue, 0);
    }
  };
  
  const getCallButtonState = () => {
    switch (callState) {
        case 'connecting':
            return { text: "Connecting...", icon: <Loader2 className="animate-spin" />, disabled: true, variant: "outline", className: "bg-background/80" };
        case 'connected':
        case 'listening':
            return { text: "Listening...", icon: <Mic className="text-green-500" />, disabled: false, variant: "destructive", className: "" };
        case 'speaking':
            return { text: "Natalie is Speaking...", icon: <MicOff />, disabled: false, variant: "destructive", className: "" };
        case 'error':
            return { text: "Error - Try Again", icon: <Phone />, disabled: false, variant: "default", className: "" };
        default:
            return { text: "Call Natalie", icon: <Phone />, disabled: false, variant: "default", className: "" };
    }
  }

  return (
    <section className="container grid lg:grid-cols-2 gap-12 items-center py-24 sm:py-32">
      <div className="flex flex-col gap-6 items-start">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">
          Unlock Your Business Potential with{' '}
          <span className="bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text">
            Expert Insights
          </span>
        </h1>
        <p className="text-lg text-muted-foreground">
          InFlowCash helps you turn ideas into income, grow your business, and create passive income streams so you can earn while you sleep.
          Get personalized business strategies, step-by-step guidance, and expert advice to start, scale, and succeed—whether you’re starting from scratch or taking your current business to the next level.
        </p>
        <ul className="space-y-2 text-muted-foreground">
          <li className="flex items-center gap-2"><Check className="w-5 h-5 text-primary" /> Transform your interests into profitable ventures</li>
          <li className="flex items-center gap-2"><Check className="w-5 h-5 text-primary" /> Drive customer acquisition and revenue growth</li>
          <li className="flex items-center gap-2"><Check className="w-5 h-5 text-primary" /> Develop sustainable passive income streams</li>
          <li className="flex items-center gap-2"><Check className="w-5 h-5 text-primary" /> Receive proven, tailor-made business strategies</li>
        </ul>
        <div className="flex flex-wrap gap-4">
          <Button size="lg" onClick={handleCallClick} disabled={getCallButtonState().disabled} variant={getCallButtonState().variant as any} className={getCallButtonState().className}>
            {getCallButtonState().icon}
            {getCallButtonState().text}
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#consult">Get Strategy</Link>
          </Button>
        </div>
      </div>
      <Image
        src="/natalie.jpg"
        alt="Consultant working"
        width={600}
        height={400}
        className="rounded-lg shadow-xl"
        data-ai-hint="futuristic business meeting"
      />
    </section>
  );
}

// Minimal Buffer polyfill for browser
const Buffer = {
    from: (str: string, encoding: 'base64') => {
        if (encoding === 'base64') {
            const binary_string = window.atob(str);
            const len = binary_string.length;
            const bytes = new Uint8Array(len);
            for (let i = 0; i < len; i++) {
                bytes[i] = binary_string.charCodeAt(i);
            }
            return bytes;
        }
        return new Uint8Array();
    }
};
