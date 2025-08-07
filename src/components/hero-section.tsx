
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, X, Check, Wifi, WifiOff, Loader2 } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getElevenLabsSignedUrl } from '@/ai/flows/get-elevenlabs-signed-url';

export function HeroSection() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [callState, setCallState] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');
  const socketRef = useRef<WebSocket | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioQueue = useRef<Blob[]>([]);
  const isPlaying = useRef(false);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      socketRef.current?.close();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const playNextInQueue = () => {
    if (isPlaying.current || audioQueue.current.length === 0) {
      return;
    }
    isPlaying.current = true;
    const audioBlob = audioQueue.current.shift();
    if (audioBlob && audioRef.current) {
      const audioUrl = URL.createObjectURL(audioBlob);
      audioRef.current.src = audioUrl;
      audioRef.current.play()
        .then(() => {
          // When playback finishes, play the next item.
        })
        .catch(e => {
          console.error("Audio play failed:", e);
          isPlaying.current = false;
        });
    } else {
        isPlaying.current = false;
    }
  };
  
  useEffect(() => {
    if (typeof window !== 'undefined' && !audioRef.current) {
      const audio = new Audio();
      audio.onended = () => {
          isPlaying.current = false;
          playNextInQueue();
      };
      audioRef.current = audio;
    }
  }, []);

  const handleCallClick = async () => {
    setDialogOpen(true);
    setCallState('connecting');

    try {
      const { signedUrl } = await getElevenLabsSignedUrl();
      socketRef.current = new WebSocket(signedUrl);

      socketRef.current.onopen = () => {
        setCallState('connected');
        console.log("WebSocket connected");
        // You might need to send an initialization message
        socketRef.current?.send(JSON.stringify({ type: "conversation_initiation_client_data" }));
      };

      socketRef.current.onmessage = (event) => {
        const message = JSON.parse(event.data);
        console.log("Agent says:", message);
        if (message.type === "audio" && message.audio) {
           const audioBlob = new Blob([new Uint8Array(atob(message.audio).split("").map(char => char.charCodeAt(0)))], { type: "audio/mpeg" });
           audioQueue.current.push(audioBlob);
           playNextInQueue();
        }
      };

      socketRef.current.onerror = (err) => {
        console.error("WebSocket error:", err);
        setCallState('error');
      };

      socketRef.current.onclose = () => {
        console.log("WebSocket disconnected");
        if(callState !== 'error') {
            setCallState('idle');
        }
      };

    } catch (error) {
      console.error("Failed to get signed URL:", error);
      setCallState('error');
    }
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    socketRef.current?.close();
    // Use a timeout to allow the dialog to animate out before resetting state
    setTimeout(() => {
        setCallState('idle');
    }, 300);
  }

  const getCallStatus = () => {
    switch (callState) {
        case 'connecting':
            return { icon: <Loader2 className="animate-spin" />, text: "Connecting...", color: "text-primary" };
        case 'connected':
            return { icon: <Wifi />, text: "Connected", color: "text-green-500" };
        case 'error':
            return { icon: <WifiOff />, text: "Connection Failed", color: "text-destructive" };
        default:
            return { icon: <Phone />, text: "Calling Natalie...", color: "text-primary" };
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
                <div className="flex flex-col items-center gap-4 text-center">
                    <div className="relative mb-4">
                        <Avatar className="w-24 h-24">
                        <AvatarImage src="/natalie.jpg" data-ai-hint="professional woman portrait" />
                        <AvatarFallback>N</AvatarFallback>
                        </Avatar>
                        {callState === 'connected' && <div className="absolute inset-0 rounded-full border-4 border-green-500 animate-ping"></div>}
                    </div>
                    <div className={cn("flex items-center gap-2 text-lg font-medium", getCallStatus().color)}>
                        {getCallStatus().icon}
                        <p>{getCallStatus().text}</p>
                    </div>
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
