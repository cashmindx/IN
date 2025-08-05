import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="container grid lg:grid-cols-2 place-items-center py-20 md:py-32 gap-10">
        <div className="text-center lg:text-start space-y-6">
          <main className="text-5xl md:text-6xl font-bold">
            <h1 className="inline">
              <span className="inline bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text">
                Unlock
              </span>{' '}
              Your Business Potential
            </h1>{' '}
            with{' '}
            <h2 className="inline">
              <span className="inline bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text">
                AI-Powered
              </span>{' '}
              Consulting
            </h2>
          </main>

          <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
            InFlowCash provides personalized business strategies and expert advice to help you navigate challenges and achieve your goals.
          </p>

          <div className="space-y-4 md:space-y-0 md:space-x-4">
            <Button className="w-full md:w-1/3" asChild>
              <Link href="#pricing">
                Get Started
                <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="z-10">
           <Image
              src="https://placehold.co/700x500.png"
              width={700}
              height={500}
              alt="Business meeting with charts"
              className="rounded-lg shadow-2xl"
              data-ai-hint="business meeting"
           />
        </div>
      </div>
      {/* Background glow */}
      <div aria-hidden="true" className="absolute -z-10 -top-40 -left-40 w-[40rem] h-[40rem] bg-primary/20 rounded-full blur-[150px]"></div>
    </section>
  );
}
