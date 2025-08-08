
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Check, Phone } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { useState, useRef, useEffect } from 'react';

export function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleCallClick = () => {
    setIsModalOpen(true);
  };

  const handleConnect = () => {
    setIsConnecting(true);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };
  
  const handleClose = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsModalOpen(false);
    setIsConnecting(false);
  };

  useEffect(() => {
    if (isModalOpen && !isConnecting) {
      audioRef.current?.play().catch(e => console.error("Audio play failed:", e));
    }
  }, [isModalOpen, isConnecting]);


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
        </div>
        <div className="flex flex-col items-center gap-4">
            <Image
            src="/natalie.jpg"
            alt="Consultant working"
            width={600}
            height={400}
            className="rounded-lg shadow-xl"
            data-ai-hint="futuristic business meeting"
            />
            <div className="flex flex-wrap gap-4">
                <Button size="lg" asChild>
                    <Link href="#chat">Chat with Natalie</Link>
                </Button>
                <Button size="lg" variant="outline" onClick={handleCallClick}>
                    <Phone className="mr-2 h-5 w-5" />
                    Call Natalie
                </Button>
            </div>
        </div>
      </section>

      <Dialog open={isModalOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-[425px] md:max-w-4xl h-3/4 flex flex-col">
          <DialogHeader>
            <DialogTitle>{isConnecting ? 'Connected to Natalie' : 'Calling Natalie...'}</DialogTitle>
            <DialogDescription>
              {isConnecting ? 'You are now live with your business consultant.' : 'Please wait while we connect your call.'}
            </DialogDescription>
          </DialogHeader>
          <div className="flex-grow flex items-center justify-center">
            {isConnecting ? (
              <iframe
                src="https://elevenlabs.io/app/talk-to?agent_id=agent_9601k1vj4ffqf6dafbzgk46e5yqe&conversation_signature=cvtkn_3901k1vkk1k9fmwbfz753qn06rnd"
                className="w-full h-full border-0"
                allow="microphone"
              ></iframe>
            ) : (
                <div className="flex flex-col items-center gap-4">
                    <div className="relative w-32 h-32">
                        <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping"></div>
                        <div className="absolute inset-2 rounded-full bg-primary/40 animate-ping delay-200"></div>
                        <div className="relative flex items-center justify-center w-full h-full bg-primary rounded-full">
                            <Phone className="w-16 h-16 text-primary-foreground" />
                        </div>
                    </div>
                    <p className="text-lg font-semibold">Ringing...</p>
                    <Button onClick={handleConnect}>Connect</Button>
                </div>
            )}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary" onClick={handleClose}>
                End Call
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <audio ref={audioRef} src="/ringtone.mp3" loop />
    </>
  );
}
