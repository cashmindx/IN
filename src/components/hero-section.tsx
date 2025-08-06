

'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Check, Phone, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2 } from 'lucide-react';

export function HeroSection() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [callState, setCallState] = useState<'idle' | 'ringing' | 'connecting' | 'connected' | 'loading'>('idle');
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const elevenLabsUrl = "https://elevenlabs.io/app/talk-to?agent_id=agent_9601k1vj4ffqf6dafbzgk46e5yqe&conversation_signature=cvtkn_3901k1vkk1k9fmwbfz753qn06rnd";

  const handleCallClick = () => {
    setDialogOpen(true);
    setCallState('ringing');
    setIframeLoaded(false);

    if (typeof Audio !== 'undefined') {
      if (!audioRef.current) {
        audioRef.current = new Audio('/phone-ringing.mp3');
        audioRef.current.loop = true;
      }
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    }

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    
    timerRef.current = setTimeout(() => {
      setCallState('loading');
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }, 5000);
  };
  
  const handleCloseDialog = () => {
    setDialogOpen(false);
    setCallState('idle');
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  }, []);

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
            <Button size="lg" onClick={handleCallClick}>
              <Phone className="mr-2" />
              Call Natalie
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

      <Dialog open={dialogOpen} onOpenChange={(open) => !open && handleCloseDialog()}>
        <DialogContent className={cn("p-0 border-0 max-w-md flex flex-col h-[30rem] w-[90%]")}>
          <DialogHeader className="p-4 pb-0">
            <DialogTitle className="text-center">
              {callState === 'ringing' ? 'Calling Natalie...' : 'Live Call with Natalie'}
            </DialogTitle>
             <DialogClose asChild>
                <button onClick={handleCloseDialog} className="absolute top-2 right-2 p-1 rounded-full bg-background/50 hover:bg-background/80 z-20">
                    <X className="w-5 h-5" />
                </button>
            </DialogClose>
          </DialogHeader>
          <div className="flex-grow flex items-center justify-center bg-background rounded-b-lg p-6 relative">
             {callState === 'ringing' && (
                <div className="flex flex-col items-center gap-4 text-center">
                    <div className="relative mb-4">
                        <Avatar className="w-24 h-24">
                        <AvatarImage src="/natalie.jpg" data-ai-hint="professional woman portrait" />
                        <AvatarFallback>N</AvatarFallback>
                        </Avatar>
                        <div className="absolute inset-0 rounded-full border-4 border-primary animate-ping"></div>
                    </div>
                    <p className="text-lg font-medium text-primary animate-pulse">Ringing...</p>
                </div>
             )}
              {(callState === 'loading' || callState === 'connected') && (
                <>
                  {callState === 'loading' && !iframeLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background z-10">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                  )}
                  <iframe
                    src={elevenLabsUrl}
                    className={cn(
                        "w-full h-full border-0 rounded-b-lg",
                        callState === 'loading' && !iframeLoaded ? 'opacity-0' : 'opacity-100 transition-opacity'
                    )}
                    onLoad={() => {
                        setIframeLoaded(true);
                        setCallState('connected');
                    }}
                    allow="microphone"
                  />
                </>
              )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
