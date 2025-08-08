
'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Check } from 'lucide-react';
import Link from 'next/link';

declare global {
  interface Window {
    elevenlabs_convai: {
      open: () => void;
    };
  }
}

export function HeroSection() {

  const handleChatClick = () => {
    if (window.elevenlabs_convai) {
      window.elevenlabs_convai.open();
    }
  };

  return (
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
          <div className="flex gap-4">
            <Button size="lg" asChild>
                <a href="https://elevenlabs.io/app/talk-to?agent_id=agent_9601k1vj4ffqf6dafbzgk46e5yqe" target="_blank" rel="noopener noreferrer">Call Natalie</a>
            </Button>
            <Button size="lg" variant="outline" onClick={handleChatClick}>
                Chat with Natalie
            </Button>
           </div>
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
        </div>
      </section>
  );
}
