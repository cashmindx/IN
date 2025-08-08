
'use client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { functions } from '@/lib/firebase';
import { httpsCallable } from 'firebase/functions';
import React, { useEffect, useState, useRef } from 'react';
import { Loader2 } from 'lucide-react';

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
  },
  {
    name: 'Basic',
    price: '$9',
    period: '/ month',
    features: [
      { text: '20 sessions per month', included: true },
      { text: 'Advanced business tips', included: true },
      { text: 'Passive income guides', included: true },
      { text: 'Unlimited chat with Natalie', included: false },
    ],
    buttonText: 'Get Started',
    paypalPlanId: 'P-YOUR_BASIC_PLAN_ID' // Replace with your actual PayPal Plan ID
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
    paypalPlanId: 'P-1B1796582A292182CMWJ23ZY' // Replace with your actual PayPal Plan ID
  },
  {
    name: 'Enterprise',
    price: 'Contact Us',
    features: [
      { text: 'Everything in Pro', included: true },
      { text: 'Dedicated account manager', included: true },
      { text: 'Custom feature development', included: true },
      { text: '24/7 priority support', included: true },
    ],
    buttonText: 'Contact Sales',
  },
];

const PayPalButton = ({ plan }: { plan: any }) => {
    const { user } = useAuth();
    const { toast } = useToast();
    const [sdkReady, setSdkReady] = useState(false);
    const buttonContainer = useRef<HTMLDivElement>(null);

    const createSubscription = async (data: { subscriptionID: string }, planName: string) => {
        if (!user) {
            toast({ variant: 'destructive', title: 'You must be logged in to subscribe.' });
            return;
        }

        try {
            const upgradeFunction = httpsCallable(functions, 'paypalPaymentSuccess');
            await upgradeFunction({
                uid: user.uid,
                plan: planName,
                subscriptionId: data.subscriptionID,
                expires: new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString(),
            });
            toast({ title: 'Success!', description: `You have successfully upgraded to ${planName}.` });
        } catch (error) {
            console.error("Error upgrading subscription:", error);
            toast({ variant: 'destructive', title: 'An error occurred during upgrade.' });
        }
    };

    useEffect(() => {
      if (!user) return;
      
      const script = document.createElement('script');
      script.src = `https://www.paypal.com/sdk/js?client-id=${process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID}&vault=true&intent=subscription`;
      script.addEventListener('load', () => setSdkReady(true));
      document.body.appendChild(script);

      return () => {
          if (document.body.contains(script)) {
            document.body.removeChild(script);
          }
      }
    }, [user]);

    useEffect(() => {
        if (sdkReady && buttonContainer.current && window.paypal) {
            buttonContainer.current.innerHTML = ''; // Clear previous button
            const paypalButtons = window.paypal.Buttons({
                createSubscription: function(data: any, actions: any) {
                    return actions.subscription.create({
                        'plan_id': plan.paypalPlanId
                    });
                },
                onApprove: function(data: any, actions: any) {
                    createSubscription(data, plan.name);
                },
                onError: (err: any) => {
                    console.error("PayPal button error:", err);
                    toast({ variant: 'destructive', title: 'An error occurred with PayPal.' });
                }
            });
            
            if (paypalButtons.isEligible()) {
                paypalButtons.render(buttonContainer.current);
            }
        }
    }, [sdkReady, plan.paypalPlanId, plan.name]);

    if (!user) {
        return <Button className="w-full" onClick={() => toast({ title: 'Please log in to upgrade.' })}>{plan.buttonText}</Button>;
    }

    if (!sdkReady) {
        return <Button className="w-full" disabled><Loader2 className="animate-spin" /> Loading...</Button>;
    }
    
    return <div ref={buttonContainer} id={`paypal-button-container-${plan.name}`} />;
};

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
                  {plan.paypalPlanId ? (
                      <PayPalButton plan={plan} />
                  ) : (
                    <Button 
                      className="w-full" 
                      variant={plan.name === 'Enterprise' ? 'default' : 'outline'}
                      asChild
                    >
                      <Link href={plan.name === 'Enterprise' ? 'mailto:sales@inflowcash.com' : '#consult'}>{plan.buttonText}</Link>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
    );
}
