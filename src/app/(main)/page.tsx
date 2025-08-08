import { ConsultationSection } from "@/components/consultation-section";
import { HeroSection } from "@/components/hero-section";
import { PricingSection } from "@/components/pricing-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TalkToNatalie } from "@/components/talk-to-natalie";
import { TestimonialsSection } from "@/components/testimonials-section";
import { Toaster } from "@/components/ui/toaster";


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-grow">
        <HeroSection />
        <ConsultationSection />
        <TalkToNatalie />
        <PricingSection />
        <TestimonialsSection />
      </main>
      <SiteFooter />
      <Toaster />
    </div>
  );
}
