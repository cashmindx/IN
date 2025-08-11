
import { HeroSection } from '@/components/hero-section';
import { PricingSection } from '@/components/pricing-section';
import { TestimonialsSection } from '@/components/testimonials-section';
import { ConsultationSection } from '@/components/consultation-section';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Toaster } from '@/components/ui/toaster';
import { SubscriptionBanner } from '@/components/subscription-banner';

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      <SiteHeader />
      <SubscriptionBanner />
      <main className="flex-grow container mx-auto px-4">
        <HeroSection />
        <ConsultationSection />
        <TestimonialsSection />
        <PricingSection />
      </main>
      <SiteFooter />
      <Toaster />
    </div>
  );
}
