
'use client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Script from 'next/script';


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

type Plan = (typeof plans)[0];

export function PricingSection() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState<string | null>(null);
    const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
    const paypalRef = useRef<HTMLDivElement>(null);

    const handlePlanClick = async (plan: Plan) => {
        if (!plan.priceId) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        if (selectedPlanId === plan.priceId) {
            setSelectedPlanId(null);
            return;
        }
        
        setSelectedPlanId(plan.priceId);
    };

    const renderPayPalButtons = (plan: Plan) => {
      if (!paypalRef.current || !window.paypal) return;
      
      setIsLoading(plan.priceId);
      paypalRef.current.innerHTML = '';
      
      window.paypal.Buttons({
          style: {
              layout: 'vertical',
              color: 'gold',
              shape: 'rect',
              label: 'pay'
          },
          createOrder: (data: any, actions: any) => {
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
          onApprove: async (data: any, actions: any) => {
              if (actions.order) {
                  const details = await actions.order.capture();
                  console.log('Payment successful:', details);
                  toast({
                      title: 'Payment Successful',
                      description: 'Your plan has been activated.',
                  });
                  setSelectedPlanId(null);
              }
          },
          onError: (err: any) => {
              console.error('PayPal Error:', err);
              toast({
                  variant: 'destructive',
                  title: 'Payment Failed',
                  description: 'There was an error processing your payment. Please try again.',
              });
              setSelectedPlanId(null);
          },
          onCancel: () => {
              setSelectedPlanId(null);
          }
        }).render(paypalRef.current).catch((err: any) => {
          console.error('PayPal render error:', err);
          setIsLoading(null);
        }).finally(() => {
          setIsLoading(null);
        });
    }

    useEffect(() => {
      const plan = plans.find(p => p.priceId === selectedPlanId);
      if (plan && window.paypal) {
        renderPayPalButtons(plan);
      }
    }, [selectedPlanId]);


    return (
      <>
       <Script 
          src={`https://www.paypal.com/sdk/js?client-id=${process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || 'AdPrczcDw7Pi_U-InZM8FqupTyyCEXQEdCGii3Jnkxg1wy_ijVqoCzmMsK-vAgNC5Bt3vRNPYPsPSYg4'}&currency=USD&disable-funding=paylater,venmo`}
          strategy="afterInteractive"
          onLoad={() => {
            const plan = plans.find(p => p.priceId === selectedPlanId);
            if (plan) {
              renderPayPalButtons(plan);
            }
          }}
          onError={(e) => {
            console.error("PayPal script failed to load", e);
             toast({
                variant: 'destructive',
                title: 'An error occurred',
                description: 'Could not connect to PayPal. Please try again later.',
            });
          }}
        />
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
                className={cn('flex flex-col', {
                  'border-primary ring-2 ring-primary': plan.popular,
                  'border-primary': selectedPlanId === plan.priceId,
                })}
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
                <CardFooter className="flex-col items-stretch">
                  {selectedPlanId === plan.priceId ? (
                    <div ref={paypalRef} className="w-full">
                      {isLoading === plan.priceId && (
                        <div className="flex justify-center items-center p-8">
                          <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                      )}
                    </div>
                  ) : (
                    <Button 
                      className="w-full" 
                      variant={plan.popular ? 'default' : 'outline'} 
                      onClick={() => handlePlanClick(plan)}
                      disabled={!!isLoading && isLoading !== plan.priceId}
                    >
                      {isLoading === plan.priceId ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                      {plan.buttonText}
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </>
    );
}
