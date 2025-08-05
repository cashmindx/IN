
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Phone, MessageSquare } from 'lucide-react';
import Image from 'next/image';
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { ChatSection } from './chat-section';

const MemoizedChatSection = React.memo(ChatSection);

export function HeroSection() {
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container grid lg:grid-cols-2 place-items-center py-20 md:py-32 gap-10">
          <div className="text-center lg:text-start space-y-6">
            <main className="text-5xl md:text-6xl font-bold font-headline">
              <h1 className="inline">
                <span className="inline bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text">
                  Meet Natalie,
                </span>{' '}
                Your Personal AI Business Strategist
              </h1>{' '}
            </main>

            <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
              Gain a competitive edge with expert advice on tap. Whether you need to brainstorm ideas, refine your strategy, or navigate complex challenges, Natalie is here to help you succeed.
            </p>

            <div className="space-y-4 md:space-y-0 md:space-x-4">
              <Button className="w-full md:w-auto" size="lg" asChild>
                <a href="https://elevenlabs.io/app/talk-to?agent_id=agent_9601k1vj4ffqf6dafbzgk46e5yqe&conversation_signature=cvtkn_3901k1vkk1k9fmwbfz753qn06rnd" target="_blank" rel="noopener noreferrer">
                    <Phone className="mr-2" />
                    Call Natalie
                </a>
              </Button>
              <Button className="w-full md:w-auto" size="lg" asChild>
                <Link href="#chat">
                  <MessageSquare className="mr-2" />
                  Chat with Natalie
                </Link>
              </Button>
            </div>
          </div>

          <div className="z-10">
            <Image
                src="/natalie.jpg"
                width={500}
                height={600}
                alt="Portrait of Natalie, a professional business strategist"
                className="rounded-lg shadow-2xl object-cover object-top w-[500px] h-[600px]"
                data-ai-hint="professional woman"
            />
          </div>
        </div>
      </section>
      {isClient && (
        <Dialog open={isCallModalOpen} onOpenChange={setIsCallModalOpen}>
          <DialogContent className="p-0 border-0 bg-background max-w-4xl h-[80vh] flex flex-col">
              <MemoizedChatSection isModal={true} />
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
