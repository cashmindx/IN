
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, X, Check, Mic, MicOff } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getElevenLabsSignedUrl } from '@/ai/flows/get-elevenlabs-signed-url';

export function HeroSection() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [callState, setCallState] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [audioQueue, setAudioQueue] = useState<Blob[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioPlayerRef = useRef<HTMLAudioElement>(null);
  const socketRef = useRef<WebSocket | null>(null);

  const handleCallClick = async () => {
    setDialogOpen(true);
    setCallState('connecting');

    try {
      const { url } = await getElevenLabsSignedUrl();
      const socket = new WebSocket(url);
      socketRef.current = socket;

      socket.onopen = async () => {
        setCallState('connected');
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
        
        recorder.ondataavailable = (event) => {
          if (event.data.size > 0 && socket.readyState === WebSocket.OPEN) {
            socket.send(event.data);
          }
        };

        recorder.start(500); // Send data every 500ms
        setMediaRecorder(recorder);
      };

      socket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.audio) {
            const audioBlob = new Blob([new Uint8Array(atob(data.audio).split('').map(char => char.charCodeAt(0)))], { type: 'audio/mpeg' });
            setAudioQueue(prev => [...prev, audioBlob]);
        }
      };

      socket.onerror = (error) => {
        console.error("WebSocket Error:", error);
        setCallState('error');
      };
      
      socket.onclose = () => {
        handleCloseDialog();
      };
    } catch (error) {
      console.error("Failed to get call URL:", error);
      setCallState('error');
    }
  };

  const handleConnect = () => {
    if (callState === 'connected' && socketRef.current) {
        // Here you can send the initial prompt if needed
    }
  }

  const handleCloseDialog = () => {
    mediaRecorder?.stop();
    socketRef.current?.close();
    setMediaRecorder(null);
    socketRef.current = null;
    setAudioQueue([]);
    setIsPlaying(false);
    setDialogOpen(false);
    setTimeout(() => {
        setCallState('idle');
    }, 300);
  }

  useEffect(() => {
    if (audioQueue.length > 0 && !isPlaying) {
      playNextInQueue();
    }
  }, [audioQueue, isPlaying]);

  const playNextInQueue = () => {
    if (audioQueue.length === 0) {
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
    const nextAudio = audioQueue[0];
    const url = URL.createObjectURL(nextAudio);
    if(audioPlayerRef.current) {
        audioPlayerRef.current.src = url;
        audioPlayerRef.current.play().catch(e => console.error("Audio play failed:", e));
        audioPlayerRef.current.onended = () => {
            setAudioQueue(prev => prev.slice(1));
            setIsPlaying(false); // Will trigger the useEffect to play the next one
        };
    }
  };


  const getCallStatus = () => {
    switch (callState) {
        case 'connecting':
            return { text: "Connecting...", color: "text-primary", icon: <Phone className="animate-shake" /> };
        case 'connected':
            return { text: "Connected", color: "text-green-500", icon: <Mic /> };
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
                <button className="p-1 rounded-full bg-background/50 hover:bg-background/80 z-20">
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
                    
                    {callState === 'connected' && (
                        <Button onClick={handleCloseDialog} size="lg" variant="destructive">
                            <Phone className="mr-2"/>
                            End Call
                        </Button>
                    )}

                     {callState === 'error' && (
                        <Button onClick={handleCallClick} variant="outline">
                            Try Again
                        </Button>
                    )}
                </div>
                <audio ref={audioPlayerRef} className="hidden" />
            </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
