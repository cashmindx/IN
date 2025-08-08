
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mic, Loader2, Check } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { getElevenLabsSignedUrl } from '@/ai/flows/get-elevenlabs-signed-url';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

type CallState = 'idle' | 'fetchingUrl' | 'ringing' | 'connected' | 'error';

export function HeroSection() {
  const [callState, setCallState] = useState<CallState>('idle');
  const [signedUrl, setSignedUrl] = useState<string>('');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
        const audio = new Audio('/ringtone.mp3');
        audio.loop = true;
        audioRef.current = audio;
    }
  }, []);

  const playRingtone = () => {
    audioRef.current?.play().catch(e => console.error("Error playing ringtone:", e));
  };

  const stopRingtone = () => {
    if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
    }
  };

  const handleCallClick = async () => {
    setCallState('fetchingUrl');
    try {
      const { url } = await getElevenLabsSignedUrl({
        agentId: "agent_9601k1vj4ffqf6dafbzgk46e5yqe",
      });
      setSignedUrl(url);
      setCallState('ringing');
      playRingtone();
    } catch (error) {
      console.error("Failed to get call URL:", error);
      setCallState('error');
    }
  };
  
  const handleConnect = () => {
    stopRingtone();
    setCallState('connected');
  };

  const handleCloseModal = () => {
    stopRingtone();
    setCallState('idle');
    setSignedUrl('');
  };

  const getCallButtonState = () => {
    switch (callState) {
      case 'fetchingUrl':
        return { text: "Connecting...", icon: <Loader2 className="animate-spin" />, disabled: true, variant: "outline", className: "bg-background/80" };
      default:
        return { text: "Call Natalie", icon: <Phone />, disabled: false, variant: "default", className: "" };
    }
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
            <Button size="lg" onClick={handleCallClick} disabled={callState === 'fetchingUrl'} variant={getCallButtonState().variant as any} className={getCallButtonState().className}>
              {getCallButtonState().icon}
              {getCallButtonState().text}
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

      <Dialog open={callState !== 'idle'} onOpenChange={(isOpen) => !isOpen && handleCloseModal()}>
        <DialogContent className={cn("max-w-md h-[70vh] flex flex-col p-0", callState === 'connected' && "sm:max-w-4xl h-[80vh]")}>
          {callState === 'ringing' && (
            <div className="flex flex-col items-center justify-center h-full gap-6 p-6">
                <DialogHeader>
                    <DialogTitle className="text-2xl text-center">Calling Natalie...</DialogTitle>
                    <DialogDescription className="text-center">Please wait while we connect you.</DialogDescription>
                </DialogHeader>
                <div className="relative animate-shake">
                    <Image src="/natalie.jpg" width={128} height={128} alt="Natalie" className="rounded-full" />
                    <div className="absolute inset-0 rounded-full border-4 border-primary animate-ping"></div>
                </div>
                <Button size="lg" onClick={handleConnect}>
                    <Mic className="mr-2" /> Connect to Call
                </Button>
            </div>
          )}

          {callState === 'connected' && signedUrl && (
            <>
              <DialogHeader className="sr-only">
                <DialogTitle>Live call with Natalie</DialogTitle>
                <DialogDescription>An active voice call with the InFlowCash business strategist, Natalie.</DialogDescription>
              </DialogHeader>
              <iframe
                src={signedUrl}
                title="ElevenLabs Call"
                className="w-full h-full border-0"
                allow="microphone"
              />
            </>
          )}

          {callState === 'error' && (
            <div className="flex flex-col items-center justify-center h-full gap-4 p-6">
              <DialogHeader>
                  <DialogTitle className="text-2xl text-center">Connection Error</DialogTitle>
                  <DialogDescription className="text-center">Sorry, we couldn't connect the call. Please try again.</DialogDescription>
              </DialogHeader>
              <Button onClick={handleCloseModal}>Close</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
