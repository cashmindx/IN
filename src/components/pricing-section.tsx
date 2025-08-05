import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '$49',
    period: '/month',
    features: [
      '1-on-1 AI Consultation',
      'Basic Business Analysis',
      'Email Support',
    ],
    buttonText: 'Choose Plan',
    popular: false,
  },
  {
    name: 'Growth',
    price: '$99',
    period: '/month',
    features: [
      'Everything in Starter',
      'Advanced AI Strategies',
      'Priority Support',
      'AI-Assisted Prompts',
    ],
    buttonText: 'Choose Plan',
    popular: true,
  },
  {
    name: 'Scale',
    price: '$199',
    period: '/month',
    features: [
      'Everything in Growth',
      'Dedicated AI Agent',
      '24/7 Phone Support',
      'Full ElevenLabs Integration',
    ],
    buttonText: 'Choose Plan',
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="container py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
        Our
        <span className="bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text">
          {' '}
          Consultation Plans
        </span>
      </h2>
      <p className="text-center text-muted-foreground mb-12">
        Choose a plan that fits your business needs.
      </p>
      <div className="grid md:grid-cols-3 gap-8">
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
