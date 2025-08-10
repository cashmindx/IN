
'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { PayPalScriptProvider, PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { ClientOnly } from './client-only';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import type { OnApproveData, CreateOrderData, CreateOrderActions, OnCancelledActions } from "@paypal/paypal-js";


// IMPORTANT: Replace with your actual deployed function URL in production.
// This logic correctly switches between local emulator and a deployed URL.
const functionsBaseUrl = (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'))
    ? 'http://127.0.0.1:5001/fir-ui-demo-56291/us-central1'
    : 'https://us-central1-fir-ui-demo-56291.cloudfunctions.net';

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
      action: '/#consult'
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
        { text: "Access to templates", included: true },
        { text: "Bi-weekly strategy sessions", included: true },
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
      isPopular: true,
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
        { text: "Personal business advisor", included: true },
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

function CheckoutForm({ planName, priceAmount }: { planName: string, priceAmount: string }) {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [{ isPending }] = usePayPalScriptReducer();

    const createOrder = async () => {
        setIsLoading(true);
        setErrorMessage(null);
        try {
            const res = await fetch(`${functionsBaseUrl}/paypal/createOrder`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ planName, price: priceAmount }),
            });

            const orderData = await res.json();
            
            if (!res.ok) {
                throw new Error(orderData.error || 'Server error, please try again.');
            }
            
            if (orderData.orderID) {
                localStorage.setItem('selectedPlan', planName); // Store plan name for capture step
                return orderData.orderID;
            } else {
                throw new Error('Could not retrieve order ID.');
            }
        } catch (error: any) {
            console.error('Create Order Error:', error);
            const message = error.message || 'Could not initiate checkout. Please check your connection and try again.';
            setErrorMessage(message);
            toast({ variant: 'destructive', title: 'Checkout Error', description: message });
            setIsLoading(false); // Make sure loading is turned off on error
            throw error; // Propagate to PayPal SDK to stop the flow
        } finally {
            setIsLoading(false); // Ensure loading state is reset
        }
    };
    
    const onApprove = async (data: OnApproveData) => {
        setIsLoading(true);
        setErrorMessage(null);
        toast({ title: 'Payment Approved', description: 'Finalizing your transaction...' });
        
        try {
            const planForCapture = localStorage.getItem('selectedPlan');
            const res = await fetch(`${functionsBaseUrl}/paypal/captureOrder`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderID: data.orderID, planName: planForCapture }),
            });
            
            const captureData = await res.json();
            
            if (!res.ok) {
                throw new Error(captureData.error || 'Payment capture failed.');
            }

            if (captureData.success) {
                toast({
                    title: 'Payment Successful!',
                    description: `Your subscription to ${captureData.captureDetails?.plan} is active.`,
                });
                localStorage.removeItem('selectedPlan');
                // Redirect to success page, passing orderID for confirmation
                window.location.href = `/payment-success?token=${data.orderID}`;
            } else {
                 throw new Error(captureData.error || 'An unknown error occurred during payment capture.');
            }

        } catch (error: any) {
            console.error('Capture Order Error:', error);
            const message = error.message || 'There was an issue finalizing your payment. Please contact support.';
            setErrorMessage(message);
            toast({
              variant: 'destructive',
              title: 'Payment Failed',
              description: message,
            });
            setIsLoading(false);
        }
    };

    const onCancel = () => {
        setIsLoading(false);
        toast({ variant: 'default', title: 'Checkout Cancelled', description: 'Your checkout process was cancelled.' });
    };

    const onError = (err: any) => {
        console.error('PayPal Checkout Error:', err);
        // More specific error messages
        const errString = err.toString();
        let message = "An unknown error occurred. Please try again.";
        if (errString.includes("INSTRUMENT_DECLINED")) {
          message = "Your payment method was declined. Please try a different card or funding source.";
        } else if (errString.includes("card failed validation")) {
            message = "The card details you entered are invalid. Please check the information and try again."
        }
        setErrorMessage(message);
        toast({ variant: 'destructive', title: 'Payment Error', description: message });
        setIsLoading(false);
    };

    return (
        <div className='relative space-y-4'>
            {errorMessage && <Alert variant="destructive" className="mb-4"><AlertTitle>Error</AlertTitle><AlertDescription>{errorMessage}</AlertDescription></Alert>}
            
            {(isLoading || isPending) && (
              <div className="absolute inset-0 flex justify-center items-center bg-background/80 z-10 rounded-md">
                  <Loader2 className="h-6 w-6 animate-spin" /> <span className="ml-2">Loading Payments...</span>
              </div>
            )}
            
            <div style={{ opacity: (isLoading || isPending) ? 0.5 : 1, pointerEvents: (isLoading || isPending) ? 'none' : 'auto' }}>
                <PayPalButtons
                    style={{ layout: 'vertical', color: 'gold', shape: 'rect', label: 'pay', tagline: false }}
                    createOrder={createOrder}
                    onApprove={onApprove}
                    onCancel={onCancel}
                    onError={onError}
                />
            </div>
        </div>
    );
}

export function PricingSection() {
    return (
      <ClientOnly>
        <PayPalScriptProvider options={{ clientId: PAYPAL_CLIENT_ID, currency: 'USD', intent: 'capture', components: 'buttons,card-fields' }}>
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
                      {plan.priceAmount ? (
                        <div className="w-full">
                          <CheckoutForm planName={plan.name} priceAmount={plan.priceAmount} />
                        </div>
                      ) : (
                        <Button 
                          className="w-full" 
                          variant={plan.isPopular ? 'default' : 'outline'}
                          asChild
                        >
                          <Link href={plan.action || '/#consult'}>{plan.buttonText}</Link>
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
      </ClientOnly>
    );
}
