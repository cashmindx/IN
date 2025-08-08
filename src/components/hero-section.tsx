'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Check } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useState, useRef, useEffect } from 'react';
import { getElevenLabsSignedUrl } from '@/ai/flows/get-elevenlabs-signed-url';
import { Loader2, Headset } from 'lucide-react';

type CallState = 'idle' | 'ringing' | 'connected' | 'error';

export function HeroSection() {
  const [callState, setCallState] = useState<CallState>('idle');
  const [signedUrl, setSignedUrl] = useState<string>('');
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (callState === 'ringing' && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    } else if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [callState]);

  const handleCallClick = async () => {
    setCallState('ringing');
    try {
      const { url } = await getElevenLabsSignedUrl({ agentId: 'agent_9601k1vj4ffqf6dafbzgk46e5yqe' });
      setSignedUrl(url);
    } catch (error) {
      console.error('Failed to get signed URL', error);
      setCallState('error');
    }
  };

  const handleConnect = () => {
    if (signedUrl) {
      setCallState('connected');
    }
  };

  const handleCloseDialog = () => {
    setCallState('idle');
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <>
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
             <Button size="lg" onClick={handleCallClick}><Phone /> Call Natalie</Button>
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

      <Dialog open={callState !== 'idle'} onOpenChange={(open) => !open && handleCloseDialog()}>
        <DialogContent className={callState === 'connected' ? "max-w-4xl h-[80vh] p-0" : "max-w-sm"}>
           <DialogTitle className="sr-only">Calling Natalie</DialogTitle>
          {callState === 'ringing' && (
            <div className="flex flex-col items-center justify-center p-6 text-center">
                <DialogHeader className="items-center">
                    <DialogTitle className="text-2xl font-bold">Calling Natalie...</DialogTitle>
                    <DialogDescription>Please wait while we connect you.</DialogDescription>
                </DialogHeader>
                <div className="my-8">
                    <div className="relative inline-flex">
                        <Image src="/natalie.jpg" alt="Natalie" width={120} height={120} className="rounded-full" />
                        <span className="absolute top-0 right-0 flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                    </div>
                </div>
                {signedUrl ? (
                    <Button onClick={handleConnect} size="lg" className="w-full">
                        <Headset className="mr-2" /> Connect to Call
                    </Button>
                ) : (
                    <Button disabled size="lg" className="w-full">
                        <Loader2 className="mr-2 animate-spin" /> Connecting...
                    </Button>
                )}
            </div>
          )}

          {callState === 'connected' && (
            <iframe
              src={signedUrl}
              className="w-full h-full border-0 rounded-lg"
              allow="microphone"
            ></iframe>
          )}
            
          {callState === 'error' && (
            <div className="flex flex-col items-center justify-center p-6 text-center">
                <DialogHeader className="items-center">
                    <DialogTitle className="text-2xl font-bold">Connection Failed</DialogTitle>
                    <DialogDescription>We couldn't connect to the agent. Please try again later.</DialogDescription>
                </DialogHeader>
                 <Button onClick={handleCloseDialog} variant="outline" className="mt-4">Close</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
      <audio ref={audioRef} src="/ringtone.mp3" loop />
    </>
  );
}