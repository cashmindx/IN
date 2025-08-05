
'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getAiAssistedPrompt } from '@/ai/flows/ai-assisted-prompting';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import React from 'react';

type Message = {
  sender: 'user' | 'natalie';
  text: string;
  audio?: string;
};

type ChatSectionProps = {
  isModal?: boolean;
};

export const ChatSection = React.memo(function ChatSection({ isModal = false }: ChatSectionProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
          {
            sender: 'natalie',
            text: "Hello! I'm Natalie, your business strategist. How can I help you today?",
          },
        ]);
    }
  }, [messages.length])

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.sender === 'natalie' && lastMessage.audio && audioRef.current) {
      audioRef.current.src = lastMessage.audio;
      audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
    }
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const conversationHistory = [...messages, userMessage].map(msg => `${msg.sender}: ${msg.text}`).join('\n');
      const response = await getAiAssistedPrompt({
        userInput: input,
        currentConversation: conversationHistory,
      });

      const natalieMessage: Message = { sender: 'natalie', text: response.suggestedPrompt, audio: response.audio };
      setMessages((prev) => [...prev, natalieMessage]);
    } catch (error) {
      console.error('Error getting response:', error);
      const errorMessage: Message = { sender: 'natalie', text: "Sorry, I'm having trouble connecting. Please try again later." };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const containerClasses = cn(
    "flex flex-col h-full",
    !isModal && "container py-24 sm:py-32"
  );

  const chatWrapperClasses = cn(
    "mx-auto flex flex-col w-full",
    isModal ? "h-full" : "max-w-3xl border rounded-lg shadow-xl"
  );

  return (
    <section id="chat" className={containerClasses}>
      {!isModal && (
        <>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
            Talk to
            <span className="bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text">
            {' '}
            Natalie
            </span>
        </h2>
        <p className="text-center text-muted-foreground mb-12">
            Engage with our Business Strategist for real-time advice.
        </p>
        </>
      )}
      
      <div className={chatWrapperClasses}>
        {isModal && (
            <header className="flex items-center justify-between p-4 border-b">
                <h3 className="text-lg font-semibold">Call with Natalie</h3>
                <DialogClose asChild>
                    <Button variant="ghost" size="icon">
                        <X className="h-4 w-4" />
                    </Button>
                </DialogClose>
            </header>
        )}
        <div className="flex-grow overflow-y-auto p-4 space-y-4 h-full">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex items-end gap-2 ${
                message.sender === 'user' ? 'justify-end' : ''
              }`}
            >
              {message.sender === 'natalie' && (
                <Avatar>
                  <AvatarImage src="/natalie.jpg" data-ai-hint="professional woman"/>
                  <AvatarFallback>N</AvatarFallback>
                </Avatar>
              )}
              <div
                className={`max-w-xs md:max-w-md rounded-lg p-3 ${
                  message.sender === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card-foreground/10 text-card-foreground'
                }`}
              >
                <p className="text-sm">{message.text}</p>
              </div>
              {message.sender === 'user' && (
                 <Avatar>
                  <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="male avatar"/>
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-end gap-2">
              <Avatar>
                <AvatarImage src="/natalie.jpg" data-ai-hint="professional woman"/>
                <AvatarFallback>N</AvatarFallback>
              </Avatar>
              <div className="max-w-xs md:max-w-md rounded-lg p-3 bg-card-foreground/10">
                <div className="flex items-center space-x-1">
                    <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                    <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                    <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse"></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div className="p-4 border-t bg-background">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a business question..."
              disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading}>
              Send
            </Button>
          </form>
        </div>
      </div>
      <audio ref={audioRef} className="hidden" />
    </section>
  );
});
