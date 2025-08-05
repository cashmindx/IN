
'use client';

import { Button } from '@/components/ui/button';
import { Phone, MessageSquare, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { ChatSection } from '@/components/chat-section';
import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export function HeroSection() {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const handleCallNatalie = () => {
        window.open('https://elevenlabs.io/app/talk-to?agent_id=agent_9601k1vj4ffqf6dafbzgk46e5yqe&conversation_signature=cvtkn_3901k1vkk1k9fmwbfz753qn06rnd', '_blank');
    }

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
                Your Personal Business Strategist
              </h1>{' '}
            </main>

            <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
              Gain a competitive edge with expert advice on tap. Whether you need to brainstorm ideas, refine your strategy, or navigate complex challenges, Natalie is here to help you succeed.
            </p>

            <div className="space-y-4 md:space-y-0 md:space-x-4">
                <Button className="w-full md:w-auto" size="lg" onClick={handleCallNatalie}>
                    <Phone className="mr-2" />
                    Call Natalie
                </Button>
                {isClient && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full md:w-auto" size="lg" variant="outline">
                        <MessageCircle className="mr-2" />
                        Chat with Natalie
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="h-[80vh] w-[80vw] max-w-3xl flex flex-col p-0">
                       <ChatSection isModal={true} />
                    </DialogContent>
                  </Dialog>
                )}
               <Button className="w-full md:w-auto" size="lg" asChild>
                  <Link href="#consult">
                    <MessageSquare className="mr-2" />
                    Get a Strategy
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
    </>
  );
}
