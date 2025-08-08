
'use client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const plans = [
  {
    name: 'Free',
    price: '$0',
    features: [
      { text: '5 free sessions', included: true },
      { text: 'Basic business tips', included: true },
      { text: 'Passive income guides', included: false },
      { text: 'Unlimited chat with Natalie', included: false },
    ],
    buttonText: 'Get Started',
    isCurrent: true,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/ month',
    features: [
      { text: 'Unlimited sessions', included: true },
      { text: 'Passive income strategies', included: true },
      { text: 'Hobby-to-income guides', included: true },
      { text: 'Step-by-step business growth plan', included: true },
    ],
    buttonText: 'Upgrade to Pro',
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
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 justify-center max-w-4xl mx-auto">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={cn('flex flex-col', {
                  'border-primary': plan.name === 'Pro',
                })}
              >
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                   <CardDescription>
                    <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                    {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                  </CardDescription>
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
                      variant={plan.name === 'Free' ? 'outline' : 'default'} 
                      asChild
                    >
                      <Link href="#consult">{plan.buttonText}</Link>
                    </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
    );
}
