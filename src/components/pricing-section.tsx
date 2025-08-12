
'use client';
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { ClientOnly } from './client-only';
import { PayPalButtons, usePayPalScriptReducer, PayPalScriptProvider } from '@paypal/react-paypal-js';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

const plans = [
    {
      name: 'Free',
      price: '$0',
      description: "Perfect for getting started.",
      features: [
        { text: "15-minute Strategy Session (one-time)", included: true },
        { text: "Access to basic tools", included: true },
      ],
      buttonText: 'Get Started',
      action: '/login'
    },
    {
      name: 'Starter',
      price: '$29',
      period: '/ month',
      description: "For solopreneurs ready to grow.",
      features: [
        { text: "Weekly 15-minute strategy sessions", included: true },
        { text: "Full access to all tools", included: true },
      ],
      buttonText: 'Select Plan',
      planId: "P-8PA92965GU3023246MX754OI"
    },
    {
      name: 'Growth',
      price: '$49',
      period: '/ month',
      description: "For businesses aiming to scale.",
      features: [
        { text: "Weekly 30-minute strategy sessions", included: true },
        { text: "Priority Support", included: true },
        { text: "Advanced analytics", included: true },
      ],
      buttonText: 'Select Plan',
      isPopular: true,
      planId: "P-1R477964B6232402UMX754YY"
    },
    {
      name: 'VIP',
      price: '$99',
      period: '/ month',
      description: "For established businesses needing dedicated support.",
      features: [
        { text: "Weekly 60-minute strategy sessions", included: true },
        { text: "Dedicated Account Manager", included: true },
        { text: "24/7 Priority Support", included: true },
      ],
      buttonText: 'Select Plan',
      planId: "P-3G014295EV366324DMX755EY"
    },
];

interface PayPalButtonWrapperProps {
  planId: string;
  planName: string;
}

const PayPalButtonWrapper: React.FC<PayPalButtonWrapperProps> = ({ planId, planName }) => {
  const [{ isPending, isRejected }] = usePayPalScriptReducer();
  const { toast } = useToast();
  const router = useRouter();
  const [user, setUser] = React.useState<User | null>(null);
  
  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleCreateSubscription = (data: any, actions: any) => {
    if (!user) {
        toast({
            variant: "destructive",
            title: "Authentication Required",
            description: "You must be logged in to purchase a plan.",
        });
        router.push('/login');
        return Promise.reject(new Error("User not logged in"));
    }
    return actions.subscription.create({
      plan_id: planId,
    });
  };

  const handleOnApprove = (data: any, actions: any) => {
    toast({
        title: "Processing Payment...",
        description: "Please wait while we confirm your subscription.",
    });
    // This will redirect to the success page with the orderID and plan name.
    router.push(`/payment-success?orderID=${data.orderID}&plan=${planName}`);
    return Promise.resolve();
  };

  const handleError = (err: any) => {
     toast({
        variant: "destructive",
        title: "Payment Error",
        description: "Something went wrong with the payment. Please try again.",
      });
      console.error("PayPal Error:", err);
  };
  
  return (
    <>
      {isPending && <div className="text-center">Loading PayPal...</div>}
      {isRejected && <div className="text-center text-destructive">Failed to load PayPal script. Please refresh.</div>}
      {!isPending && !isRejected && (
        <PayPalButtons
            style={{ layout: "vertical", label: "subscribe" }}
            createSubscription={handleCreateSubscription}
            onApprove={handleOnApprove}
            onError={handleError}
            disabled={!user}
        />
      )}
      {!user && <p className="text-xs text-center text-muted-foreground mt-2">Please log in to subscribe.</p>}
    </>
  );
};


const initialOptions = {
    "client-id": "AdPrczcDw7Pi_U-InZM8FqupTyyCEXQEdCGii3Jnkxg1wy_ijVqoCzmMsK-vAgNC5Bt3vRNPYPsPSYg4",
    currency: "USD",
    intent: "subscription",
};

export function PricingSection() {
    return (
        <ClientOnly>
          <PayPalScriptProvider options={initialOptions}>
            <section id="pricing" className="py-16 sm:py-24">
                <h2 className="text-4xl font-bold text-center mb-2">
                    Choose Your
                    <span className="bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
                        {' '}
                        Growth Plan
                    </span>
                </h2>
                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Flexible plans designed for every stage of your entrepreneurial journey. Select the right tier to unlock your business's full potential.
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center max-w-7xl mx-auto">
                    {plans.map((plan) => (
                        <Card
                            key={plan.name}
                            className={cn('flex flex-col border-muted hover:border-primary transition-colors duration-300', {
                                'border-primary shadow-lg shadow-primary/20': plan.isPopular,
                            })}
                        >
                            <CardHeader>
                                <CardTitle>{plan.name}</CardTitle>
                                <div className="flex items-baseline">
                                    <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                                    {plan.period && <span className="text-muted-foreground ml-1">{plan.period}</span>}
                                </div>
                                <CardDescription>{plan.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <ul className="space-y-4">
                                    {plan.features.map((feature) => (
                                        <li key={feature.text} className="flex items-center">
                                            <Check className="w-5 h-5 text-primary mr-2" />
                                            {feature.text}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter className="mt-auto pt-6">
                                <div className="w-full">
                                    {plan.planId ? (
                                       <PayPalButtonWrapper planId={plan.planId} planName={plan.name} />
                                    ) : plan.action ? (
                                        <Button asChild className="w-full">
                                            <Link href={plan.action}>{plan.buttonText}</Link>
                                        </Button>
                                    ) : (
                                        <Button className="w-full" disabled>
                                            Not available
                                        </Button>
                                    )}
                                </div>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </section>
          </PayPalScriptProvider>
        </ClientOnly>
    );
}
