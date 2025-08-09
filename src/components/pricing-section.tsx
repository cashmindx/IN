
'use client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, X, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const plans = [
    {
      name: 'Free Plan',
      price: '$0',
      description: "Perfect for curious entrepreneurs just getting started.",
      features: [
        { text: "Business Name Generator", included: true },
        { text: "Ask 3 Free Questions to Natalie", included: true },
        { text: "One-time 15-minute Strategy Session", included: true }
      ],
      buttonText: 'Get Started',
    },
    {
      name: 'Micro Starter',
      price: '$9',
      priceAmount: '9.00',
      period: '/ month',
      description: "Ideal for solopreneurs or side hustlers.",
      features: [
        { text: "1 strategy session/month", included: true },
      ],
      buttonText: 'Get Started',
    },
    {
      name: 'Starter Plan',
      price: '$29',
      priceAmount: '29.00',
      period: '/ month',
      description: "Great for early-stage founders needing consistent support.",
      features: [
        { text: "Weekly 15-minute strategy sessions", included: true },
        { text: "Startup guidance", included: true },
        { text: "Actionable business tips", included: true }
      ],
      buttonText: 'Get Started',
    },
    {
      name: 'Growth Tier',
      price: '$49',
      priceAmount: '49.00',
      period: '/ month',
      description: "Designed for growing businesses.",
      features: [
        { text: "Bi-weekly strategy sessions", included: true },
        { text: "Access to templates", included: true }
      ],
      buttonText: 'Get Started',
    },
    {
      name: 'Pro Plan',
      price: '$99',
      priceAmount: '99.00',
      period: '/ month',
      description: "Ideal for growing businesses ready to scale.",
      features: [
        { text: "Priority access to Natalie", included: true },
        { text: "Advanced business tools", included: true },
        { text: "Fast replies", included: true },
        { text: "Deeper strategy support", included: true }
      ],
      buttonText: 'Get Started',
    },
    {
      name: 'Team Tier',
      price: '$149',
      priceAmount: '149.00',
      period: '/ month',
      description: "Perfect for small teams.",
      features: [
        { text: "Support for up to 3 users", included: true },
        { text: "Shared workspace", included: true },
        { text: "Collaborative planning", included: true }
      ],
      buttonText: 'Get Started',
    },
    {
      name: 'VIP Plan',
      price: 'Contact Us',
      description: "Best for high-growth startups and teams needing full-service strategy.",
      features: [
        { text: "Personal AI business advisor", included: true },
        { text: "Tailored strategies", included: true },
        { text: "Full support for scaling", included: true }
      ],
      buttonText: 'Contact Sales',
    },
    {
      name: 'Equity Tier',
      price: 'Custom',
      period: '/ equity or revenue share',
      description: "For startups with limited cash but high potential.",
      features: [
        { text: "Flexible payment via equity or revenue share", included: true },
        { text: "Full strategy support", included: true }
      ],
      buttonText: 'Apply Now',
    },
  ];

export function PricingSection() {
    return (
        <section id="pricing" className="container py-24 sm:py-32">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 font-headline">
            Our
            <span className="bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text">
              {' '}
              Consultation Plans
            </span>
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            Unlock Natalie’s full business growth power 🚀
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center max-w-7xl mx-auto">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={cn('flex flex-col', {
                  'border-primary': plan.name === 'Pro Plan',
                })}
              >
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>
                      <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                      {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                  </CardDescription>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li key={feature.text} className="flex items-center">
                        {feature.included ? <Check className="w-5 h-5 text-primary mr-2" /> : <X className="w-5 h-5 text-muted-foreground mr-2" />}
                        {feature.text}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                    <Button 
                      className="w-full" 
                      variant={plan.name === 'Pro Plan' ? 'default' : 'outline'}
                      asChild
                    >
                      <Link href={plan.name === 'VIP Plan' ? 'mailto:sales@inflowcash.com' : (plan.name === 'Equity Tier' ? 'mailto:equity@inflowcash.com' : '/signup')}>{plan.buttonText}</Link>
                    </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
    );
}
