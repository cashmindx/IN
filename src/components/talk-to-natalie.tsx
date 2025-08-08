
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Send } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { ClientOnly } from './client-only';

type NatalieResponse = {
  text: string;
  audioUrl: string | null;
};

export function TalkToNatalie() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<NatalieResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { toast } = useToast();

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    setResponse(null);

    try {
      const res = await fetch('/api/talk-to-natalie', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to fetch response');
      }

      setResponse(data);
      setIsDialogOpen(true);
      setInput('');

    } catch (error) {
      console.error('Error getting response:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: error instanceof Error ? error.message : "Sorry, I'm having trouble connecting. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    if (isDialogOpen && response?.audioUrl && audioRef.current) {
        audioRef.current.src = response.audioUrl;
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    }
  }, [isDialogOpen, response]);


  return (
    <section id="chat" className="container py-24 sm:py-32">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-headline">
            Talk to
            <span className="bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text">
            {' '}
            Natalie
            </span>
        </h2>
        <p className="text-center text-muted-foreground mb-12">
            Engage with our Business Strategist for real-time advice.
        </p>
      
      <Card className="mx-auto w-full max-w-3xl shadow-xl">
        <CardHeader>
            <CardTitle>Ask Natalie</CardTitle>
            <CardDescription>Type your business question below and get an instant response.</CardDescription>
        </CardHeader>
        <CardContent>
          <ClientOnly>
            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a business question..."
                className="flex-grow"
                disabled={isLoading}
              />
              <Button type="submit" disabled={isLoading || !input.trim()}>
                {isLoading ? <Loader2 className="animate-spin" /> : <Send />}
              </Button>
            </form>
          </ClientOnly>
        </CardContent>
      </Card>

      {response && (
        <Dialog.Root open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <Dialog.Portal>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Natalie’s Response</DialogTitle>
                <DialogDescription>
                  Here is the advice from your business strategist.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <p className="text-sm text-muted-foreground">{response.text}</p>
                {response.audioUrl && (
                  <div className="mt-4">
                    <audio ref={audioRef} controls className="w-full" />
                  </div>
                )}
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button">Close</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </section>
  );
}
