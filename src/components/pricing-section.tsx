
'use client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, X, Clock, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { getFunctions, httpsCallable } from 'firebase/functions';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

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
      action: '/signup'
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
      buttonText: 'Select Plan',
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
      buttonText: 'Select Plan',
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
      buttonText: 'Select Plan',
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
      buttonText: 'Select Plan',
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
      buttonText: 'Select Plan',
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
      action: 'mailto:sales@inflowcash.com'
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
      action: 'mailto:equity@inflowcash.com'
    },
  ];

const PAYPAL_CLIENT_ID = "AdPrczcDw7Pi_U-InZM8FqupTyyCEXQEdCGii3Jnkxg1wy_ijVqoCzmMsK-vAgNC5Bt3vRNPYPsPSYg4";

function CheckoutButton({ planName, priceAmount }: { planName: string, priceAmount: string }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const createOrder = async () => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Authentication Required',
        description: 'Please sign up or log in to select a plan.',
      });
      router.push('/login');
      return '';
    }
    setIsLoading(true);
    try {
      const functions = getFunctions();
      const createPaypalCheckout = httpsCallable(functions, 'createPaypalCheckout');
      const result: any = await createPaypalCheckout({ planName, price: priceAmount });
      localStorage.setItem('selectedPlan', planName);
      return result.data.orderID;
    } catch (error: any) {
      console.error('Error creating PayPal order:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not initiate checkout. Please try again.',
      });
      return '';
    } finally {
        setIsLoading(false);
    }
  };

  const onApprove = async (data: any) => {
    // The redirection to payment-success page will handle the capture
    // This is handled by PayPal's return_url
    return Promise.resolve();
  };

  const onError = (err: any) => {
    console.error('PayPal Checkout Error:', err);
    toast({
      variant: 'destructive',
      title: 'Payment Error',
      description: 'An error occurred with PayPal. Please try again.',
    });
  };

  return (
    <div className="w-full relative">
        {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80 z-10">
                <Loader2 className="w-6 h-6 animate-spin" />
            </div>
        )}
        <PayPalButtons
            style={{ layout: 'vertical', color: 'gold', shape: 'rect', label: 'pay' }}
            createOrder={createOrder}
            onApprove={onApprove}
            onError={onError}
            disabled={isLoading}
        />
    </div>
  );
}


export function PricingSection() {
    return (
      <PayPalScriptProvider options={{ clientId: PAYPAL_CLIENT_ID }}>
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
                  'border-primary shadow-lg shadow-primary/20': plan.name === 'Pro Plan',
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
                        <Check className="w-5 h-5 text-primary mr-2" />
                        {feature.text}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="mt-auto">
                    {plan.priceAmount ? (
                      <CheckoutButton planName={plan.name} priceAmount={plan.priceAmount} />
                    ) : (
                      <Button 
                        className="w-full" 
                        variant={plan.name === 'Pro Plan' ? 'default' : 'outline'}
                        asChild
                      >
                        <Link href={plan.action || '/signup'}>{plan.buttonText}</Link>
                      </Button>
                    )}
                </CardFooter>
              </Card>
            ))}
          </div>
            <div className="mt-12 text-center">
                <p className="text-muted-foreground mb-2">Accepted Payment Methods</p>
                <div className="flex justify-center items-center gap-4">
                    <Image src="https://storage.googleapis.com/fsm-studio-template-assets/paypal-logo.png" alt="PayPal" width={100} height={26} data-ai-hint="paypal logo" />
                    <div className="flex gap-2">
                        <Image src="https://storage.googleapis.com/fsm-studio-template-assets/visa-logo.png" alt="Visa" width={40} height={26} data-ai-hint="visa logo" />
                        <Image src="https://storage.googleapis.com/fsm-studio-template-assets/mastercard-logo.png" alt="Mastercard" width={40} height={26} data-ai-hint="mastercard logo" />
                        <Image src="https://storage.googleapis.com/fsm-studio-template-assets/amex-logo.png" alt="American Express" width={40} height={26} data-ai-hint="amex logo" />
                    </div>
                </div>
            </div>
        </section>
      </PayPalScriptProvider>
    );
}
