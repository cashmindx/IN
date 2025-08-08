
'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Check, Phone, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

type CallState = 'idle' | 'ringing' | 'connected' | 'error';

export function HeroSection() {
  const [callState, setCallState] = useState<CallState>('idle');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const ringtoneRef = useRef<HTMLAudioElement>(null);
  const { toast } = useToast();

  const elevenLabsUrl = 'https://elevenlabs.io/app/talk-to?agent_id=agent_9601k1vj4ffqf6dafbzgk46e5yqe&conversation_signature=cvtkn_3901k1vkk1k9fmwbfz753qn06rnd';

  useEffect(() => {
    if (callState === 'ringing' && ringtoneRef.current) {
      ringtoneRef.current.loop = true;
      ringtoneRef.current.play().catch(e => console.error("Ringtone play failed:", e));
    } else if (ringtoneRef.current) {
      ringtoneRef.current.pause();
      ringtoneRef.current.currentTime = 0;
    }
  }, [callState]);

  const handleCallClick = () => {
    setCallState('ringing');
    setIsModalOpen(true);
  };

  const handleConnect = () => {
    setCallState('connected');
  };

  const handleCloseModal = () => {
    setCallState('idle');
    setIsModalOpen(false);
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
             <Button size="lg" onClick={handleCallClick}>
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

      <Dialog open={isModalOpen} onOpenChange={handleCloseModal}>
        <DialogContent className="max-w-md">
           {callState === 'ringing' && (
            <>
              <DialogHeader>
                <DialogTitle className="text-center">Calling Natalie...</DialogTitle>
                <DialogDescription className="text-center">
                  Please wait while we connect you.
                </DialogDescription>
              </DialogHeader>
              <div className="flex justify-center items-center p-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
                  <Button
                    variant="default"
                    size="icon"
                    className="relative w-24 h-24 rounded-full bg-primary hover:bg-primary/90"
                    onClick={handleConnect}
                  >
                    <Phone className="w-12 h-12" />
                  </Button>
                </div>
              </div>
              <Button variant="destructive" onClick={handleCloseModal} className="mt-4">
                <X className="mr-2" /> Cancel Call
              </Button>
            </>
          )}

          {callState === 'connected' && (
            <>
              <VisuallyHidden>
                  <DialogTitle>Live Call with Natalie</DialogTitle>
              </VisuallyHidden>
              <div className="aspect-[9/16] w-full h-[70vh]">
                <iframe
                  src={elevenLabsUrl}
                  className="w-full h-full border-0 rounded-md"
                  allow="microphone"
                ></iframe>
              </div>
            </>
          )}

          {callState === 'error' && (
            <>
              <DialogHeader>
                <DialogTitle>Connection Error</DialogTitle>
                <DialogDescription>
                  We couldn't connect your call. Please try again later.
                </DialogDescription>
              </DialogHeader>
              <div className="flex justify-center p-4">
                <Button onClick={handleCloseModal}>Close</Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
      <audio ref={ringtoneRef} src="https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg" preload="auto"></audio>
    </>
  );
}
