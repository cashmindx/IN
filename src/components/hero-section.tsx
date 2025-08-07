
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, X, Check, Loader2, MicOff } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getElevenLabsSignedUrl } from '@/ai/flows/get-elevenlabs-signed-url';

export function HeroSection() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [callState, setCallState] = useState<'idle' | 'connecting' | 'ready' | 'error'>('idle');
  const [agentUrl, setAgentUrl] = useState('');
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const handleCallClick = async () => {
    setDialogOpen(true);
    setCallState('connecting');

    try {
        const { url } = await getElevenLabsSignedUrl();
        setAgentUrl(url);
        // Simulate ringing
        setTimeout(() => {
            setCallState('ready');
        }, 3000);
    } catch (error) {
      console.error("Failed to get call URL:", error);
      setCallState('error');
    }
  };

  useEffect(() => {
    if (callState === 'connecting' && !audioRef.current) {
      // A simple, synthesized ringtone using the Web Audio API to avoid external file dependencies.
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(941.0, audioContext.currentTime); // DTMF frequency
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime); // Lower volume

      const ringDuration = 1.5;
      const ringSilence = 2.0;
      
      let intervalId: NodeJS.Timeout;

      const playRing = () => {
        oscillator.connect(gainNode);
        setTimeout(() => oscillator.disconnect(gainNode), ringDuration * 1000);
      }

      // Start the oscillator, but it's silent until connected to the gainNode
      oscillator.start();
      playRing();
      intervalId = setInterval(playRing, (ringDuration + ringSilence) * 1000);


      // Create a dummy audio element to manage state via the ref
      const audio = new Audio();
      audio.onpause = () => {
         clearInterval(intervalId);
         oscillator.stop();
         audioContext.close();
      };
      audioRef.current = audio;

    } else if (callState !== 'connecting' && audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
    }

    return () => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = null;
        }
    }
  }, [callState])


  const handleConnect = () => {
    if (agentUrl) {
      window.location.href = agentUrl;
      handleCloseDialog();
    }
  }

  const handleCloseDialog = () => {
    setDialogOpen(false);
    if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
    }
    setTimeout(() => {
        setCallState('idle');
        setAgentUrl('');
    }, 300);
  }

  const getCallStatus = () => {
    switch (callState) {
        case 'connecting':
            return { text: "Connecting...", color: "text-primary", icon: <Phone className="animate-shake" /> };
        case 'ready':
            return { text: "Ready to Connect", color: "text-green-500", icon: <Phone /> };
        case 'error':
            return { text: "Connection Failed", color: "text-destructive", icon: <MicOff /> };
        default:
            return { text: "Live Call with Natalie", color: "text-foreground", icon: <Phone /> };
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
                            callState === 'connecting' && "animate-pulse"
                        )}>
                            <AvatarImage src="/natalie.jpg" data-ai-hint="professional woman portrait" />
                            <AvatarFallback>N</AvatarFallback>
                        </Avatar>
                    </div>
                    <div className={cn("flex items-center gap-2 text-lg font-medium", getCallStatus().color)}>
                        {getCallStatus().icon}
                        <p>{getCallStatus().text}</p>
                    </div>
                    
                    {callState === 'ready' && (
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
