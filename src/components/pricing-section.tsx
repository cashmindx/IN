
'use client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { loadScript } from '@paypal/paypal-js';
import { useToast } from '@/hooks/use-toast';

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
    priceId: '',
  },
  {
    name: 'Starter',
    price: '$10',
    period: '/week',
    features: [
      '15 minutes weekly call',
      'Advanced Strategies',
      'Priority Support',
      'Assisted Prompts',
    ],
    buttonText: 'Choose Plan',
    priceId: 'P-STARTER',
    popular: true,
  },
  {
    name: 'Professional',
    price: '$25',
    period: '/week',
    features: [
      '30 minutes weekly call',
      'Dedicated Agent',
      '24/7 Phone Support',
    ],
    buttonText: 'Choose Plan',
    priceId: 'P-PRO',
    popular: false,
  },
   {
    name: 'Enterprise',
    price: '$99',
    period: '/week',
    features: [
      '1 hour weekly call',
      'Dedicated Agent',
      '24/7 Phone Support',
    ],
    buttonText: 'Choose Plan',
    priceId: 'P-ENTERPRISE',
    popular: false,
  },
];

export function PricingSection() {
    const { toast } = useToast();

    const handlePlanClick = async (plan: (typeof plans)[0]) => {
        if (!plan.priceId) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        try {
            const paypal = await loadScript({
                clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID!,
                currency: 'USD',
                'disable-funding': 'paylater,venmo,card',
                'enable-funding': 'paypal'
            });

            if (!paypal || !paypal.Buttons) {
                console.error('PayPal SDK not loaded correctly.');
                toast({
                    variant: 'destructive',
                    title: 'PayPal Error',
                    description: 'Could not load PayPal SDK. Please try again later.',
                });
                return;
            }

            const tempContainerId = `paypal-button-container-${plan.priceId}`;
            let tempContainer = document.getElementById(tempContainerId);
            if (tempContainer) {
              tempContainer.innerHTML = '';
            } else {
              tempContainer = document.createElement('div');
              tempContainer.id = tempContainerId;
              tempContainer.style.display = 'none';
              document.body.appendChild(tempContainer);
            }

            paypal.Buttons({
                createOrder: (data, actions) => {
                    return actions.order.create({
                        purchase_units: [
                            {
                                description: `${plan.name} Plan`,
                                amount: {
                                    value: plan.price.replace('$', ''),
                                    currency_code: 'USD',
                                },
                            },
                        ],
                    });
                },
                onApprove: async (data, actions) => {
                    if (actions.order) {
                        const details = await actions.order.capture();
                        console.log('Payment successful:', details);
                        toast({
                            title: 'Payment Successful',
                            description: 'Your plan has been activated.',
                        });
                        document.body.removeChild(tempContainer!);
                    }
                },
                onError: (err) => {
                    console.error('PayPal Error:', err);
                    toast({
                        variant: 'destructive',
                        title: 'Payment Failed',
                        description: 'There was an error processing your payment. Please try again.',
                    });
                    document.body.removeChild(tempContainer!);
                },
                onCancel: () => {
                    document.body.removeChild(tempContainer!);
                }
            }).render(`#${tempContainerId}`).then(() => {
                const button = tempContainer?.querySelector<HTMLElement>('[role="button"]');
                if (button) {
                    button.click();
                }
            });

        } catch (error) {
            console.error('PayPal Error:', error);
            toast({
                variant: 'destructive',
                title: 'An error occurred',
                description: 'Could not connect to PayPal. Please try again later.',
            });
        }
    };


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
              <Button className="w-full" variant={plan.popular ? 'default' : 'outline'} onClick={() => handlePlanClick(plan)}>
                {plan.buttonText}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
