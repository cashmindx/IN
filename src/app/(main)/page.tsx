
import { HeroSection } from '@/components/hero-section';
import { PricingSection } from '@/components/pricing-section';
import { TestimonialsSection } from '@/components/testimonials-section';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Toaster } from '@/components/ui/toaster';
import { ChatWidget } from '@/components/chat-widget';
import { ErrorDisplay } from '@/components/error-display';

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-grow container mx-auto px-4">
        <HeroSection />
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
            <ChatWidget />
        </section>
        <ErrorDisplay />
        <PricingSection />
        <TestimonialsSection />
      </main>
      <SiteFooter />
      <Toaster />
    </div>
  );
}
