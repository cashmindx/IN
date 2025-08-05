'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getAiAssistedPrompt } from '@/ai/flows/ai-assisted-prompting';
import Link from 'next/link';

type Message = {
  sender: 'user' | 'natalie';
  text: string;
};

export function ChatSection() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    setMessages([
        {
          sender: 'natalie',
          text: "Hello! I'm Natalie, your AI business strategist. How can I help you today?",
        },
      ]);
  }, [])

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

      const natalieMessage: Message = { sender: 'natalie', text: response.suggestedPrompt };
      setMessages((prev) => [...prev, natalieMessage]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      const errorMessage: Message = { sender: 'natalie', text: "Sorry, I'm having trouble connecting. Please try again later." };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="chat" className="container py-24 sm:py-32">
       <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
        Talk to
        <span className="bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text">
          {' '}
          Natalie
        </span>
      </h2>
      <p className="text-center text-muted-foreground mb-12">
        Engage with our AI Business Strategist for real-time advice.
      </p>
      
      <div className="max-w-3xl mx-auto border rounded-lg shadow-xl flex flex-col">
        <div className="h-[450px] overflow-y-auto p-4 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex items-end gap-2 ${
                message.sender === 'user' ? 'justify-end' : ''
              }`}
            >
              {message.sender === 'natalie' && (
                <Avatar>
                  <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="professional woman"/>
                  <AvatarFallback>N</AvatarFallback>
                </Avatar>
              )}
              <div
                className={`max-w-xs md:max-w-md rounded-lg p-3 ${
                  message.sender === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                }`}
              >
                <p className="text-sm">{message.text}</p>
              </div>
              {message.sender === 'user' && (
                 <Avatar>
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-end gap-2">
              <Avatar>
                <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="professional woman"/>
                <AvatarFallback>N</AvatarFallback>
              </Avatar>
              <div className="max-w-xs md:max-w-md rounded-lg p-3 bg-muted">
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
        <div className="p-4 border-t">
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
           <p className="text-xs text-muted-foreground mt-2 text-center">
            For a full voice experience,{' '}
            <Button variant="link" asChild className="p-0 h-auto text-accent">
                <Link href="https://elevenlabs.io/app/talk-to?agent_id=agent_9601k1vj4ffqf6dafbzgk46e5yqe&conversation_signature=cvtkn_3901k1vkk1k9fmwbfz753qn06rnd" target="_blank">
                connect with Natalie on ElevenLabs.
                </Link>
            </Button>
          </p>
        </div>
      </div>
    </section>
  );
}
