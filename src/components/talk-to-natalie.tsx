
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Send, User, Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ClientOnly } from './client-only';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ScrollArea } from './ui/scroll-area';
import { cn } from '@/lib/utils';

type Message = {
  id: number;
  role: 'user' | 'natalie';
  text: string;
  audioUrl?: string | null;
};

export function TalkToNatalie() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { id: Date.now(), role: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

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

      const natalieMessage: Message = {
        id: Date.now() + 1,
        role: 'natalie',
        text: data.text,
        audioUrl: data.audioUrl,
      };
      setMessages((prev) => [...prev, natalieMessage]);

      if (data.audioUrl && audioRef.current) {
        audioRef.current.src = data.audioUrl;
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      }

    } catch (error) {
      console.error('Error getting response:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: error instanceof Error ? error.message : "Sorry, I'm having trouble connecting. Please try again later.",
      });
      const errorMessage: Message = {
          id: Date.now() + 1,
          role: 'natalie',
          text: "Sorry, I couldn't get a response. Please try again."
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Scroll to the bottom when new messages are added
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);


  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex items-start gap-3',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'natalie' && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/inflowcash.jpg" alt="Natalie" />
                  <AvatarFallback>N</AvatarFallback>
                </Avatar>
              )}
              <div className={cn(
                  "max-w-sm rounded-lg px-4 py-2 text-sm",
                  message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
              )}>
                <p>{message.text}</p>
                {message.audioUrl && message.role === 'natalie' && (
                    <div className="mt-2">
                        <audio ref={audioRef} controls className="w-full h-8" />
                    </div>
                )}
              </div>
              {message.role === 'user' && (
                <Avatar className="h-8 w-8">
                   <AvatarFallback><User /></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
           {isLoading && (
              <div className="flex items-start gap-3 justify-start">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/inflowcash.jpg" alt="Natalie" />
                    <AvatarFallback>N</AvatarFallback>
                  </Avatar>
                  <div className="bg-muted rounded-lg px-4 py-2 text-sm flex items-center">
                    <Loader2 className="h-5 w-5 animate-spin"/>
                  </div>
              </div>
            )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <ClientOnly>
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a business question..."
              className="flex-grow"
              disabled={isLoading}
              onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                      handleSendMessage(e);
                  }
              }}
            />
            <Button type="submit" disabled={isLoading || !input.trim()}>
              {isLoading ? <Loader2 className="animate-spin" /> : <Send />}
            </Button>
          </form>
        </ClientOnly>
      </div>
    </div>
  );
}
