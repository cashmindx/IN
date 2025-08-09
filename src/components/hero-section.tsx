
'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Check } from 'lucide-react';
import Link from 'next/link';
import { LogIn } from 'lucide-react';

export function HeroSection() {

  return (
      <section className="container grid lg:grid-cols-2 gap-12 items-center py-16 sm:py-24">
        <div className="flex flex-col gap-6 items-center lg:items-start text-center lg:text-left">
          <h1 className="text-3xl md:text-5xl font-bold font-headline">
            Unlock Your Business Potential with{' '}
            <span className="bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text">
              Expert Insights
            </span>
          </h1>
          <p className="text-lg text-muted-foreground">
            InFlowCash helps you turn ideas into income, grow your business, and create passive income streams so you can earn while you sleep.
            Get personalized business strategies, step-by-step guidance, and expert advice to start, scale, and succeed—whether you’re starting from scratch or taking your current business to the next level.
          </p>
          <ul className="space-y-2 text-muted-foreground self-center lg:self-start">
            <li className="flex items-center gap-2"><Check className="w-5 h-5 text-primary" /> Transform your interests into profitable ventures</li>
            <li className="flex items-center gap-2"><Check className="w-5 h-5 text-primary" /> Drive customer acquisition and revenue growth</li>
            <li className="flex items-center gap-2"><Check className="w-5 h-5 text-primary" /> Develop sustainable passive income streams</li>
            <li className="flex items-center gap-2"><Check className="w-5 h-5 text-primary" /> Receive proven, tailor-made business strategies</li>
          </ul>
          <div className="flex gap-4">
            <Button size="lg" asChild>
                <Link href="/#pricing">
                    <LogIn className="mr-2" />
                    Get Started
                </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
                <Link href="/#pricing">See Plans</Link>
            </Button>
           </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-4">
            <Image
            src="https://storage.googleapis.com/fsm-studio-template-assets/natalie-sterling-2.jpeg"
            alt="Portrait of Natalie Sterling, a business strategist for InFlowCash"
            width={600}
            height={750}
            className="rounded-lg shadow-xl"
            data-ai-hint="woman portrait"
            priority
            />
            <div className="text-center">
              <p className="text-lg font-semibold text-accent">Natalie Sterling - InFlowCash Business Strategist</p>
            </div>
        </div>
      </section>
  );
}
