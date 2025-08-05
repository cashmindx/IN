
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ChatSection } from '@/components/chat-section';

export function HeroSection() {
  return (
    <section className="container grid lg:grid-cols-2 gap-12 items-center py-24 sm:py-32">
      <div className="flex flex-col gap-6 items-start">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">
          Unlock Your Business Potential with{' '}
          <span className="bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text">
            AI-Powered Insights
          </span>
        </h1>
        <p className="text-lg text-muted-foreground">
          InFlowCash provides personalized business strategies and expert advice to help you navigate your entrepreneurial journey. Get the guidance you need to succeed.
        </p>
        <div className="flex gap-4">
            <Dialog>
                <DialogTrigger asChild>
                    <Button size="lg">Call with Natalie</Button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl h-[80vh] flex flex-col">
                    <DialogHeader>
                        <DialogTitle>Call with Natalie</DialogTitle>
                    </DialogHeader>
                    <div className="flex-grow overflow-hidden">
                        <ChatSection isModal={true} />
                    </div>
                </DialogContent>
            </Dialog>
          <Button size="lg" variant="outline" asChild>
            <Link href="#pricing">Get Started</Link>
          </Button>
        </div>
      </div>
      <Image
        src="https://placehold.co/600x400.png"
        alt="AI Consultant working"
        width={600}
        height={400}
        className="rounded-lg shadow-xl"
        data-ai-hint="futuristic business meeting"
      />
    </section>
  );
}
