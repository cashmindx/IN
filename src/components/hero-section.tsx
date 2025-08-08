
'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Check, MessageCircle, Phone } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useState } from 'react';
import { TalkToNatalie } from './talk-to-natalie';
import Link from 'next/link';

export function HeroSection() {
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const elevenLabsAgentUrl = "https://elevenlabs.io/app/talk-to?agent_id=agent_9601k1vj4ffqf6dafbzgk46e5yqe&conversation_signature=cvtkn_3901k1vkk1k9fmwbfz753qn06rnd";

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
        </div>
        <div className="flex flex-col items-center gap-4">
            <Image
            src="/natalie.jpg"
            alt="Consultant working"
            width={600}
            height={400}
            className="rounded-lg shadow-xl"
            data-ai-hint="futuristic business meeting"
            />
            <div className="flex flex-wrap gap-4">
                <Button size="lg" onClick={() => setIsChatModalOpen(true)}>
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Chat with Natalie
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <Link href={elevenLabsAgentUrl} target="_blank" rel="noopener noreferrer">
                        <Phone className="mr-2 h-5 w-5" />
                        Call Natalie
                    </Link>
                </Button>
            </div>
        </div>
      </section>

      <Dialog open={isChatModalOpen} onOpenChange={setIsChatModalOpen}>
        <DialogContent className="sm:max-w-4xl">
          <DialogHeader>
            <DialogTitle className="sr-only">Chat with Natalie</DialogTitle>
            <DialogDescription className="sr-only">A dialog to chat with Natalie, your AI business consultant.</DialogDescription>
          </DialogHeader>
           <TalkToNatalie />
        </DialogContent>
      </Dialog>
    </>
  );
}
