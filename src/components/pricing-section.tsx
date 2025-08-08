
'use client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Script from 'next/script';
import { useAuth } from '@/hooks/use-auth';
import { getFunctions, httpsCallable } from 'firebase/functions';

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
    buttonText: 'Current Plan',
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
    priceId: 'PRO_PLAN',
  },
];

type Plan = (typeof plans)[0];

export function PricingSection() {
    const { toast } = useToast();
    const { user } = useAuth();
    const [isLoading, setIsLoading] = useState<string | null>(null);
    const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
    const paypalRef = useRef<HTMLDivElement>(null);

    const handlePlanClick = async (plan: Plan) => {
        if (!user) {
            toast({
                title: 'Authentication Required',
                description: 'Please log in to upgrade your plan.',
                variant: 'destructive',
            });
            return;
        }
        if (plan.isCurrent) return;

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
                  
                  const functions = getFunctions();
                  const paypalPaymentSuccess = httpsCallable(functions, 'paypalPaymentSuccess');

                  try {
                    await paypalPaymentSuccess({
                        uid: user?.uid,
                        plan: 'Pro',
                        expires: new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString()
                    });

                    toast({
                        title: 'Payment Successful',
                        description: 'Your Pro plan has been activated.',
                    });

                  } catch (error) {
                     console.error('Payment processing error:', error);
                     toast({
                        variant: 'destructive',
                        title: 'Payment Failed',
                        description: 'There was an error activating your plan. Please contact support.',
                    });
                  } finally {
                    setSelectedPlanId(null);
                    setIsLoading(null);
                  }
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
              setIsLoading(null);
          },
          onCancel: () => {
              setSelectedPlanId(null);
              setIsLoading(null);
          }
        }).render(paypalRef.current).catch((err: any) => {
          console.error('PayPal render error:', err);
          setIsLoading(null);
        }).finally(() => {
          // Note: The loader is handled in onApprove/onError/onCancel
        });
    }

    useEffect(() => {
      const plan = plans.find(p => p.priceId === selectedPlanId);
      if (plan && window.paypal) {
        renderPayPalButtons(plan);
      }
    }, [selectedPlanId, user]);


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
            Unlock Natalie’s full business growth power 🚀
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={cn('flex flex-col', {
                  'border-primary': selectedPlanId === plan.priceId,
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
                <CardFooter className="flex-col items-stretch">
                   {selectedPlanId === plan.priceId ? (
                    <div ref={paypalRef} className="w-full">
                      {isLoading === plan.priceId && (
                        <div className="flex justify-center items-center p-4">
                          <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                      )}
                    </div>
                  ) : (
                    <Button 
                      className="w-full" 
                      variant={plan.isCurrent ? 'outline' : 'default'} 
                      onClick={() => handlePlanClick(plan)}
                      disabled={!!isLoading && isLoading !== plan.priceId || plan.isCurrent}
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
