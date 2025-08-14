
import { HeroSection } from '@/components/hero-section';
import { PricingSection } from '@/components/pricing-section';
import { TestimonialsSection } from '@/components/testimonials-section';
import { ConsultationSection } from '@/components/consultation-section';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Toaster } from '@/components/ui/toaster';
import { ChatWidget } from '@/components/chat-widget';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-grow container mx-auto px-4">
        <HeroSection />
        <ConsultationSection />
        <div id="chat" className="flex flex-col items-center justify-center pt-16">
          <ChatWidget />
           <Card className="mt-4 text-center border-primary/50 max-w-md w-full">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-2">You get a one-time free strategy session.</p>
                 <Button size="sm" asChild>
                    <Link href="/#pricing">
                       <Zap className="mr-2 h-4 w-4" />
                       Upgrade for Unlimited Access
                    </Link>
                </Button>
              </CardContent>
            </Card>
        </div>
        <PricingSection />
        <TestimonialsSection />
      </main>
      <SiteFooter />
      <Toaster />
    </div>
  );
}
