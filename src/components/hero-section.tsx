
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Check, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export function HeroSection() {
    const [isRinging, setIsRinging] = useState(false);
    const [isCallActive, setIsCallActive] = useState(false);
    const [iframeSrc, setIframeSrc] = useState('');

    const handleCallClick = () => {
        setIsRinging(true);
        const audio = new Audio('/phone-ringing.mp3');
        audio.play().catch(error => {
            console.error("Audio playback failed:", error);
        });

        setTimeout(() => {
            setIsRinging(false);
            setIsCallActive(true);
        }, 5000);
    };

    useEffect(() => {
        if (isCallActive) {
            setIframeSrc("https://elevenlabs.io/app/talk-to?agent_id=agent_9601k1vj4ffqf6dafbzgk46e5yqe&conversation_signature=cvtkn_3901k1vkk1k9fmwbfz753qn06rnd");
        } else {
            setIframeSrc('');
        }
    }, [isCallActive]);


    const handleCloseDialog = () => {
        setIsCallActive(false);
    }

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
          <Button size="lg" onClick={handleCallClick} disabled={isRinging}>
            {isRinging ? (
                <>
                <Phone className="animate-shake" />
                Calling...
                </>
            ) : (
                <>
                <Phone className="mr-2"/>
                Call with Natalie
                </>
            )}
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
     <Dialog open={isCallActive} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-w-2xl h-[80vh] p-0">
            <DialogHeader className="p-4 border-b">
                <DialogTitle>Live Call with Natalie</DialogTitle>
            </DialogHeader>
            <div className="h-full">
               {iframeSrc && (<iframe
                    src={iframeSrc}
                    width="100%"
                    height="100%"
                    className="border-0"
                    allow="microphone"
                ></iframe>)}
            </div>
        </DialogContent>
    </Dialog>
    </>
  );
}
