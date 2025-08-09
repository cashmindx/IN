'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Check } from 'lucide-react';
import Link from 'next/link';
import { LogIn, Phone } from 'lucide-react';
import { ClientOnly } from './client-only';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'elevenlabs-convai': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        'agent-id'?: string;
      };
    }
  }
}


export function HeroSection() {

  return (
      <section className="grid lg:grid-cols-2 gap-12 items-center py-16 sm:py-24">
        <div className="flex flex-col gap-6 items-center lg:items-start text-center lg:text-left">
          <h1 className="text-4xl md:text-6xl font-bold">
            Turn Your Vision into a{' '}
            <span className="bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
              Thriving Business
            </span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Meet Natalie, your AI-powered business strategist. Get personalized, data-driven advice 24/7 to launch, grow, and scale your venture. Let's build your success story, together.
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
                    <Phone className="mr-2" />
                    Consult Natalie
                </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
                <Link href="/#pricing">See Plans</Link>
            </Button>
           </div>
        </div>
        <div className="relative flex flex-col items-center justify-center gap-4">
            <div className="w-full overflow-hidden rounded-lg shadow-2xl shadow-primary/20">
              <Image
                  src="https://storage.googleapis.com/fsm-studio-template-assets/natalie-large.jpg"
                  alt="Natalie - InFlowCash Business Strategist"
                  width={600}
                  height={800}
                  className="object-cover w-full h-auto"
                  data-ai-hint="woman business professional"
                  priority
                />
            </div>
            <div className="text-center mt-4">
              <p className="text-lg font-semibold text-accent">Natalie Sterling</p>
              <p className="text-sm text-muted-foreground">Your Personal AI Business Strategist</p>
            </div>
             <div className="w-full mt-4">
              <ClientOnly>
                <elevenlabs-convai agent-id="agent_9601k1vj4ffqf6dafbzgk46e5yqe"></elevenlabs-convai>
              </ClientOnly>
            </div>
        </div>
      </section>
  );
}
