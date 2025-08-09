
'use client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, X, Clock } from 'lucide-react';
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
    period: '/ month',
    description: "Ideal for solopreneurs or side hustlers.",
    features: [
      { text: "1 strategy session/month", included: true },
    ],
    buttonText: 'Upgrade',
    paypalPlanId: 'P-MICRO_STARTER_ID' // Replace with your actual PayPal Plan ID
  },
  {
    name: 'Starter Plan',
    price: '$29',
    period: '/ month',
    description: "Great for early-stage founders needing consistent support.",
    features: [
      { text: "Weekly 15-minute strategy sessions", included: true },
      { text: "Startup guidance", included: true },
      { text: "Actionable business tips", included: true }
    ],
    buttonText: 'Upgrade',
    paypalPlanId: 'P-STARTER_PLAN_ID' // Replace with your actual PayPal Plan ID
  },
  {
    name: 'Growth Tier',
    price: '$49',
    period: '/ month',
    description: "Designed for growing businesses.",
    features: [
      { text: "Bi-weekly strategy sessions", included: true },
      { text: "Access to templates", included: true }
    ],
    buttonText: 'Upgrade',
    paypalPlanId: 'P-GROWTH_TIER_ID' // Replace with your actual PayPal Plan ID
  },
  {
    name: 'Pro Plan',
    price: '$99',
    period: '/ month',
    description: "Ideal for growing businesses ready to scale.",
    features: [
      { text: "Priority access to Natalie", included: true },
      { text: "Advanced business tools", included: true },
      { text: "Fast replies", included: true },
      { text: "Deeper strategy support", included: true }
    ],
    buttonText: 'Upgrade to Pro',
    paypalPlanId: 'P-PRO_PLAN_ID' // Replace with your actual PayPal Plan ID
  },
  {
    name: 'Team Tier',
    price: '$149',
    period: '/ month',
    description: "Perfect for small teams.",
    features: [
      { text: "Support for up to 3 users", included: true },
      { text: "Shared workspace", included: true },
      { text: "Collaborative planning", included: true }
    ],
    buttonText: 'Choose Team',
    paypalPlanId: 'P-TEAM_TIER_ID' // Replace with your actual PayPal Plan ID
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
            try {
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
            } catch (error) {
                console.error("Failed to render PayPal buttons", error);
                toast({ variant: 'destructive', title: 'Could not load payment options.' });
            }
        }
    }, [sdkReady, plan.paypalPlanId, plan.name, user, toast]);

    if (!user) {
        return <Button className="w-full" onClick={() => toast({ title: 'Please log in to upgrade.' })}>{plan.buttonText}</Button>;
    }

    if (!sdkReady) {
        return <Button className="w-full" disabled><Loader2 className="animate-spin mr-2" /> Loading...</Button>;
    }
    
    return <div ref={buttonContainer} id={`paypal-button-container-${plan.name.replace(/\s+/g, '-')}`} />;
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
                  {plan.paypalPlanId ? (
                      <PayPalButton plan={plan} />
                  ) : (
                    <Button 
                      className="w-full" 
                      variant={plan.name === 'VIP Plan' || plan.name === 'Equity Tier' ? 'default' : 'outline'}
                      asChild
                    >
                      <Link href={plan.name === 'VIP Plan' ? 'mailto:sales@inflowcash.com' : (plan.name === 'Equity Tier' ? 'mailto:equity@inflowcash.com' : '#consult')}>{plan.buttonText}</Link>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-20 text-center">
            <h3 className="text-2xl md:text-3xl font-bold font-headline mb-6">
              Accepted 
              <span className="bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text"> Payment Methods</span>
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-4 max-w-2xl mx-auto">
                <div className="flex items-center gap-2 p-3 border rounded-lg bg-card">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="font-medium">PayPal (credit/debit cards)</span>
                </div>
                <div className="flex items-center gap-2 p-3 border rounded-lg bg-muted/50 text-muted-foreground">
                  <Clock className="w-5 h-5" />
                  <span>Mobile Money (coming soon)</span>
                </div>
                <div className="flex items-center gap-2 p-3 border rounded-lg bg-muted/50 text-muted-foreground">
                  <Clock className="w-5 h-5" />
                  <span>Bank Transfer (coming soon)</span>
                </div>
                <div className="flex items-center gap-2 p-3 border rounded-lg bg-muted/50 text-muted-foreground">
                  <Clock className="w-5 h-5" />
                  <span>Crypto-Friendly Options (coming soon)</span>
                </div>
            </div>
          </div>
        </section>
    );
}
