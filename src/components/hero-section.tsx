

'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Check, Phone, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { ChatSection } from './chat-section';

export function HeroSection() {
    const [dialogOpen, setDialogOpen] = useState(false);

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
            <Button size="lg" onClick={() => setDialogOpen(true)}>
                <Phone className="mr-2" />
                Chat with Natalie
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
    
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="p-0 border-0 max-w-2xl h-[80vh] flex flex-col">
            <DialogHeader className="p-4 pb-0">
                <DialogTitle className="text-center">
                    Live Chat with Natalie
                </DialogTitle>
                <DialogClose asChild>
                  <button onClick={() => setDialogOpen(false)} className="absolute top-2 right-2 p-1 rounded-full bg-background/50 hover:bg-background/80">
                      <X className="w-5 h-5" />
                  </button>
              </DialogClose>
            </DialogHeader>
            <div className="flex-grow flex items-center justify-center bg-background rounded-b-lg overflow-hidden">
                <ChatSection isModal={true} />
            </div>
        </DialogContent>
    </Dialog>
    </>
  );
}
