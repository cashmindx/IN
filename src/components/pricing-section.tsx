
'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { PayPalScriptProvider, PayPalButtons, PayPalCardFields } from '@paypal/react-paypal-js';
import { useToast } from '@/hooks/use-toast';
import { getFunctions, httpsCallable } from 'firebase/functions';
import Image from 'next/image';
import { ClientOnly } from './client-only';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import type { OnApproveData, OnApproveActions, CreateOrderActions, CreateOrderData } from "@paypal/paypal-js";
import { app } from '@/lib/firebase';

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

function CheckoutForm({ planName, priceAmount }: { planName: string, priceAmount: string }) {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const cardFieldsRef = React.useRef<any>(null);

    const createOrder = async (paymentSource: 'paypal' | 'card') => {
        setIsLoading(true);
        setErrorMessage(null);
        try {
            const functions = getFunctions(app);
            const createOrderFunction = httpsCallable(functions, 'createOrder');
            
            const result: any = await createOrderFunction({ 
              planName, 
              price: priceAmount,
              paymentSource
            });

            if (result.data.orderID) {
                localStorage.setItem('selectedPlan', planName);
                return result.data.orderID;
            } else {
                throw new Error('No order ID returned from server');
            }
        } catch (error: any) {
            console.error('Error creating PayPal order:', error);
            const message = error.details?.message || error.message || 'Could not initiate checkout. Please try again.';
            setErrorMessage(message);
            toast({ variant: 'destructive', title: 'Error', description: message });
            throw error; // Propagate error to PayPal SDK
        } finally {
          setIsLoading(false);
        }
    };
    
    const onApprove = (data: OnApproveData, actions: OnApproveActions) => {
        setIsLoading(true);
        toast({ title: 'Payment Approved', description: 'Finalizing your transaction...' });
        // The capture is done on the server-side in the payment-success page
        window.location.href = `/payment-success?token=${data.orderID}`;
        return Promise.resolve();
    };

    const onCancel = () => {
        toast({ title: 'Checkout Cancelled', description: 'Your checkout process was cancelled.' });
    };

    const onError = (err: any) => {
        console.error('PayPal Checkout Error:', err);
        let message = "An error occurred during the transaction. Please try again.";
        // Check for specific error messages from PayPal
        if (err && err.message && err.message.includes("INSTRUMENT_DECLINED")) {
          message = "Your payment method was declined. Please try a different card or funding source.";
        }
        setErrorMessage(message);
        toast({ variant: 'destructive', title: 'Payment Error', description: message });
        setIsLoading(false);
    };

    const handleCardSubmit = async () => {
      if (!cardFieldsRef.current || isLoading) return;

      const cardFieldsState = await cardFieldsRef.current.getState();
      if (!cardFieldsState.isFormValid) {
          setErrorMessage("The card information is incomplete or invalid.");
          toast({ variant: 'destructive', title: 'Invalid Card', description: 'Please check your card details and try again.' });
          return;
      }
      
      setIsLoading(true);
      setErrorMessage(null);

      try {
          await cardFieldsRef.current.submit();
          // onApprove will be called by the CardFields component if the order is approved
      } catch (error: any) {
          console.error("Card processing error", error);
          const message = error.message || "Failed to process card payment.";
          setErrorMessage(message);
          toast({ variant: 'destructive', title: 'Payment Error', description: message });
          setIsLoading(false);
      }
    };

    return (
        <ClientOnly>
          <Tabs defaultValue="paypal" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="paypal">Pay with PayPal</TabsTrigger>
              <TabsTrigger value="card">Pay with Card</TabsTrigger>
            </TabsList>
            <TabsContent value="paypal" className="mt-4">
               {errorMessage && !isLoading && <Alert variant="destructive" className="mb-4"><AlertTitle>Error</AlertTitle><AlertDescription>{errorMessage}</AlertDescription></Alert>}
               {isLoading && !errorMessage && <div className="flex justify-center items-center p-4"><Loader2 className="h-6 w-6 animate-spin" /></div>}
               <div style={{ display: isLoading ? 'none' : 'block' }}>
                  <PayPalButtons
                      style={{ layout: 'vertical', color: 'gold', shape: 'rect', label: 'pay' }}
                      createOrder={() => createOrder('paypal')}
                      onApprove={onApprove}
                      onCancel={onCancel}
                      onError={onError}
                      disabled={isLoading}
                  />
               </div>
            </TabsContent>
            <TabsContent value="card" className="mt-4 space-y-4">
              {errorMessage && <Alert variant="destructive" className="mb-4"><AlertTitle>Error</AlertTitle><AlertDescription>{errorMessage}</AlertDescription></Alert>}
              <div className="p-2 border rounded-md bg-background/50">
                  <PayPalCardFields
                      ref={cardFieldsRef}
                      createOrder={() => createOrder('card')}
                      onApprove={onApprove}
                      onError={onError}
                  />
              </div>
              <Button onClick={handleCardSubmit} disabled={isLoading} className="w-full">
                  {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...</> : `Pay $${priceAmount} USD`}
              </Button>
            </TabsContent>
          </Tabs>
        </ClientOnly>
    );
}

export function PricingSection() {
    return (
      <PayPalScriptProvider options={{ clientId: PAYPAL_CLIENT_ID, currency: 'USD', components: 'buttons,card-fields', intent: 'capture' }}>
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
                        variant={plan.name === 'Pro Plan' ? 'default' : 'outline'}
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
    );
}
