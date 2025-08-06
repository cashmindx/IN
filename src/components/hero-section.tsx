

'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Check, Phone, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export function HeroSection() {
    const [isRinging, setIsRinging] = useState(false);
    const [isCallActive, setIsCallActive] = useState(false);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [iframeSrc, setIframeSrc] = useState('');
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const callTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const handleCallClick = () => {
        setDialogOpen(true);
        setIsRinging(true);
        
        if (!audioRef.current) {
            audioRef.current = new Audio('/phone-ringing.mp3');
        }
        
        audioRef.current.loop = true;
        audioRef.current.play().catch(error => {
            console.error("Audio playback failed:", error);
        });

        if (callTimeoutRef.current) {
            clearTimeout(callTimeoutRef.current);
        }

        callTimeoutRef.current = setTimeout(() => {
            setIsRinging(false);
            setIsCallActive(true);
            setIframeSrc("https://elevenlabs.io/app/talk-to?agent_id=agent_9601k1vj4ffqf6dafbzgk46e5yqe&conversation_signature=cvtkn_3901k1vkk1k9fmwbfz753qn06rnd");
        }, 5000);
    };

    const stopRinging = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
        if (callTimeoutRef.current) {
            clearTimeout(callTimeoutRef.current);
            callTimeoutRef.current = null;
        }
    }

    const handleOpenChange = (open: boolean) => {
        setDialogOpen(open);
        if (!open) {
            stopRinging();
            setIsRinging(false);
            setIsCallActive(false);
            setIframeSrc('');
        }
    }

    useEffect(() => {
        if (!isRinging) {
            stopRinging();
        }
    }, [isRinging]);
    
    useEffect(() => {
        // Cleanup on unmount
        return () => {
            stopRinging();
        };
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
            <Phone className={cn({"animate-shake": isRinging, "mr-2": true})} />
            {isRinging ? 'Calling...' : isCallActive && dialogOpen ? 'Call in Progress' : 'Call with Natalie'}
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#chat">Chat with Natalie and let's strategize</Link>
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
    
    <Dialog open={dialogOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="p-0 border-0 max-w-md h-[70vh] flex flex-col">
            <DialogHeader className="p-4 pb-0">
                <DialogTitle className="text-center">
                    {isRinging && "Connecting to Natalie..."}
                    {isCallActive && "Live Call with Natalie"}
                </DialogTitle>
            </DialogHeader>
            <div className="flex-grow flex items-center justify-center bg-background rounded-b-lg">
                {isRinging && (
                    <div className="flex flex-col items-center gap-4">
                         <div className="relative">
                            <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
                            <Phone className="w-16 h-16 text-primary" />
                        </div>
                        <p className="text-muted-foreground">Ringing...</p>
                    </div>
                )}
                {isCallActive && iframeSrc && (
                    <iframe
                        src={iframeSrc}
                        className="w-full h-full border-0"
                        allow="microphone"
                    ></iframe>
                )}
            </div>
             <DialogClose asChild>
                <button onClick={() => handleOpenChange(false)} className="absolute top-2 right-2 p-1 rounded-full bg-background/50 hover:bg-background/80">
                    <X className="w-5 h-5" />
                </button>
            </DialogClose>
        </DialogContent>
    </Dialog>
    </>
  );
}
