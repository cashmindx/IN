import { ConsultationSection } from "@/components/consultation-section";
import { ElevenLabsWidget } from "@/components/elevenlabs-widget";
import { HeroSection } from "@/components/hero-section";
import { PricingSection } from "@/components/pricing-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TestimonialsSection } from "@/components/testimonials-section";
import { Toaster } from "@/components/ui/toaster";


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-grow">
        <HeroSection />
        <ConsultationSection />
        <PricingSection />
        <TestimonialsSection />
      </main>
      <SiteFooter />
      <Toaster />
      <ElevenLabsWidget />
    </div>
  );
}
