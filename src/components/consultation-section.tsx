
'use client';

import { Button } from '@/components/ui/button';
import { Sparkles, Bot } from 'lucide-react';
import Link from 'next/link';

export function ConsultationSection() {
  return (
    <section id="consult" className="py-16 sm:py-24">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
        Get Your Personalized
        <span className="bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text">
          {' '}
          Strategy
        </span>
      </h2>
      <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
        Ready to take the next step? Chat directly with Natalie, your AI business coach, to get instant, personalized advice for your business.
      </p>

      <div className="text-center">
        <Button size="lg" asChild>
          <Link href="https://elevenlabs.io/app/talk-to?agent_id=agent_9601k1vj4ffqf6dafbzgk46e5yqe" target="_blank" rel="noopener noreferrer">
            <Bot className="mr-2" />
            Chat with Natalie Now
            <Sparkles className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
