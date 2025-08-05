import { SiteHeader } from '@/components/site-header';
import { HeroSection } from '@/components/hero-section';
import { PricingSection } from '@/components/pricing-section';
import { ConsultationSection } from '@/components/consultation-section';
import { TestimonialsSection } from '@/components/testimonials-section';
import { SiteFooter } from '@/components/site-footer';
import { ChatSection } from '@/components/chat-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SiteHeader />
      <main className="flex-grow">
        <HeroSection />
        <ConsultationSection />
        <ChatSection />
        <PricingSection />
        <TestimonialsSection />
      </main>
      <SiteFooter />
    </div>
  );
}
