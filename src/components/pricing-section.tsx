
'use client';
import React, { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import { ClientOnly } from './client-only';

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
      action: '/#consult'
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
      hostedButtonId: "EBFCWEZT9LS9L"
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
      hostedButtonId: "78KPB8LCKPCY8"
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
      hostedButtonId: "5WC4B29XV8YYL"
    },
];


function PlanButton({ plan }: { plan: (typeof plans)[0] }) {

    useEffect(() => {
        if (plan.hostedButtonId && window.paypal) {
            window.paypal.HostedButtons({
                hostedButtonId: plan.hostedButtonId,
            }).render(`#paypal-container-${plan.hostedButtonId}`);
        }
    }, [plan.hostedButtonId]);

    if (plan.action) {
        return (
            <Button asChild className="w-full">
                <Link href={plan.action}>{plan.buttonText}</Link>
            </Button>
        );
    }

    if (plan.hostedButtonId) {
        return <div id={`paypal-container-${plan.hostedButtonId}`} className="w-full" />;
    }

    return (
        <Button className="w-full" disabled>
            Not available
        </Button>
    );
}


export function PricingSection() {
    return (
        <ClientOnly>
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
                                    <PlanButton plan={plan} />
                                </div>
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
        </ClientOnly>
    );
}
