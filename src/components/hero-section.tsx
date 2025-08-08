
'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Check, MessageCircle, Phone } from 'lucide-react';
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
import { TalkToNatalie } from './talk-to-natalie';

export function HeroSection() {
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleCallClick = () => {
    setIsCallModalOpen(true);
  };

  const handleCallModalClose = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsCallModalOpen(false);
  };

  useEffect(() => {
    if (isCallModalOpen) {
      audioRef.current?.play().catch(e => console.error("Audio play failed:", e));
    } else {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
    }
  }, [isCallModalOpen]);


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
                <Button size="lg" onClick={() => setIsChatModalOpen(true)}>
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Chat with Natalie
                </Button>
                <Button size="lg" variant="outline" onClick={handleCallClick}>
                    <Phone className="mr-2 h-5 w-5" />
                    Call Natalie
                </Button>
            </div>
        </div>
      </section>

      <Dialog open={isCallModalOpen} onOpenChange={handleCallModalClose}>
        <DialogContent className="sm:max-w-[425px] md:max-w-4xl h-3/4 flex flex-col">
          <DialogHeader>
            <DialogTitle>Connecting to Natalie...</DialogTitle>
            <DialogDescription>
              Please wait while we connect your call. You may be prompted to allow microphone access.
            </DialogDescription>
          </DialogHeader>
          <div className="flex-grow flex items-center justify-center">
            <iframe
              src="https://elevenlabs.io/app/talk-to?agent_id=agent_9601k1vj4ffqf6dafbzgk46e5yqe&conversation_signature=cvtkn_3901k1vkk1k9fmwbfz753qn06rnd"
              className="w-full h-full border-0"
              allow="microphone"
            ></iframe>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary" onClick={handleCallModalClose}>
                End Call
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <audio ref={audioRef} src="/ringtone.mp3" />

      <Dialog open={isChatModalOpen} onOpenChange={setIsChatModalOpen}>
        <DialogContent className="sm:max-w-4xl">
           <TalkToNatalie />
        </DialogContent>
      </Dialog>
    </>
  );
}
