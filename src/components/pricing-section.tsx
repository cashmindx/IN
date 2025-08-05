import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'one-time',
    features: [
      'One 15-minute call',
      'Basic Business Analysis',
      'Email Support',
    ],
    buttonText: 'Get Started',
    popular: false,
  },
  {
    name: 'Starter',
    price: '$10',
    period: '/week',
    features: [
      '15 minutes weekly call',
      'Advanced AI Strategies',
      'Priority Support',
      'AI-Assisted Prompts',
    ],
    buttonText: 'Choose Plan',
    popular: true,
  },
  {
    name: 'Professional',
    price: '$25',
    period: '/week',
    features: [
      '30 minutes weekly call',
      'Dedicated AI Agent',
      '24/7 Phone Support',
      'Full ElevenLabs Integration',
    ],
    buttonText: 'Choose Plan',
    popular: false,
  },
   {
    name: 'Enterprise',
    price: '$99',
    period: '/week',
    features: [
      '1 hour weekly call',
      'Dedicated AI Agent',
      '24/7 Phone Support',
      'Full ElevenLabs Integration',
    ],
    buttonText: 'Contact Us',
    popular: false,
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
        Choose a plan that fits your business needs.
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`flex flex-col ${plan.popular ? 'border-primary ring-2 ring-primary' : ''}`}
          >
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>
                <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className="w-5 h-5 text-primary mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={plan.popular ? 'default' : 'outline'}>
                {plan.buttonText}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
