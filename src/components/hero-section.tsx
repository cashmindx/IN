
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, X, Check, Loader2 } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getElevenLabsSignedUrl } from '@/ai/flows/get-elevenlabs-signed-url';

export function HeroSection() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [callState, setCallState] = useState<'idle' | 'ringing' | 'connecting' | 'error'>('idle');
  const [callUrl, setCallUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && !audioRef.current) {
        const audio = new Audio('/ringing.mp3');
        audio.loop = true;
        audioRef.current = audio;
    }
    // Cleanup on unmount
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const handleCallClick = async () => {
    setDialogOpen(true);
    setCallState('ringing');
    audioRef.current?.play().catch(e => console.error("Ringing audio play failed:", e));

    try {
        // After a short delay, pretend to connect
        setTimeout(async () => {
            setCallState('connecting');
            const { url } = await getElevenLabsSignedUrl();
            setCallUrl(url);
            audioRef.current?.pause();
        }, 3000); // Ring for 3 seconds
    } catch (error) {
      console.error("Failed to get call URL:", error);
      setCallState('error');
      audioRef.current?.pause();
    }
  };

  const handleConnect = () => {
    if (callUrl) {
      window.open(callUrl, '_blank');
      handleCloseDialog();
    }
  }

  const handleCloseDialog = () => {
    setDialogOpen(false);
    audioRef.current?.pause();
    // Use a timeout to allow the dialog to animate out before resetting state
    setTimeout(() => {
        setCallState('idle');
        setCallUrl(null);
    }, 300);
  }

  const getCallStatus = () => {
    switch (callState) {
        case 'ringing':
            return { text: "Calling Natalie...", color: "text-primary" };
        case 'connecting':
            return { text: "Ready to connect", color: "text-green-500" };
        case 'error':
            return { text: "Connection Failed", color: "text-destructive" };
        default:
            return { text: "Live Call with Natalie", color: "text-foreground" };
    }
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
        <DialogContent className={cn(
            "p-0 border-0 flex flex-col transition-all duration-300 h-[350px] w-[90%] max-w-sm"
        )}>
          <DialogHeader className="p-4 pb-0 flex-row justify-between items-center">
            <DialogTitle className="text-center flex-grow">
              Live Call with Natalie
            </DialogTitle>
             <DialogClose asChild>
                <button onClick={handleCloseDialog} className="p-1 rounded-full bg-background/50 hover:bg-background/80 z-20">
                    <X className="w-5 h-5" />
                </button>
            </DialogClose>
          </DialogHeader>
            <div className="flex-grow flex flex-col items-center justify-center bg-background rounded-b-lg p-6 relative overflow-hidden">
                <div className="flex flex-col items-center gap-6 text-center">
                    <div className="relative">
                        <Avatar className={cn(
                            "w-24 h-24",
                            callState === 'ringing' && "animate-shake"
                        )}>
                            <AvatarImage src="/natalie.jpg" data-ai-hint="professional woman portrait" />
                            <AvatarFallback>N</AvatarFallback>
                        </Avatar>
                         {callState === 'ringing' && <div className="absolute inset-0 rounded-full border-4 border-primary animate-ping"></div>}
                    </div>
                    <p className={cn("text-lg font-medium", getCallStatus().color)}>
                        {getCallStatus().text}
                    </p>
                    
                    {callState === 'connecting' && (
                        <Button onClick={handleConnect} size="lg">
                            <Phone className="mr-2"/>
                            Connect to Call
                        </Button>
                    )}

                     {callState === 'error' && (
                        <Button onClick={handleCallClick} variant="outline">
                            Try Again
                        </Button>
                    )}
                </div>
            </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
