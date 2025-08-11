
'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Check, Crown } from 'lucide-react';
import Link from 'next/link';
import { LogIn, Phone, Zap } from 'lucide-react';
import { ClientOnly } from './client-only';
import { useEffect, useState } from 'react';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { Card, CardContent, CardHeader } from './ui/card';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'elevenlabs-convai': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        'agent-id'?: string;
      };
    }
  }
}

export function HeroSection() {
  const [user, setUser] = useState<User | null>(null);
  const [subscriptionPlan, setSubscriptionPlan] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // User is signed in, check for subscription
        const subDocRef = doc(db, 'subscriptions', currentUser.uid);
        const subDocSnap = await getDoc(subDocRef);
        if (subDocSnap.exists()) {
          setSubscriptionPlan(subDocSnap.data().plan);
        } else {
          // Default to Free plan for logged-in users without a subscription document
          setSubscriptionPlan('Free');
        }
      } else {
        // User is signed out
        setSubscriptionPlan(null);
      }
      setIsLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const canChat = subscriptionPlan === 'Free' || (subscriptionPlan && subscriptionPlan !== 'Free');
  const isFreePlan = subscriptionPlan === 'Free';

  const renderChatWidget = () => {
    if (isLoading) {
      return (
        <div className="w-full max-w-md p-8 flex items-center justify-center bg-muted rounded-lg h-[200px]">
          <p>Loading chat...</p>
        </div>
      );
    }

    if (!user) {
      return (
        <Card className="w-full max-w-md text-center">
            <CardHeader className="pb-2">
                <Crown className="mx-auto h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold">Exclusive Access</h3>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">Please log in to chat with Natalie and unlock personalized strategies.</p>
                <Button asChild>
                    <Link href="/login">
                        <LogIn className="mr-2" />
                        Log In to Chat
                    </Link>
                </Button>
            </CardContent>
        </Card>
      )
    }

    if (canChat) {
      return (
        <>
          <ClientOnly>
            <elevenlabs-convai agent-id="agent_3101k2b18dr1f7yrd5gq0bzm1ppq"></elevenlabs-convai>
          </ClientOnly>
          {isFreePlan && (
            <Card className="mt-4 text-center border-primary/50">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-2">You're using your one-time free strategy session.</p>
                 <Button size="sm" asChild>
                    <Link href="/#pricing">
                       <Zap className="mr-2 h-4 w-4" />
                       Upgrade for Unlimited Access
                    </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </>
      );
    }
    
    // This case now primarily applies if there's an issue or a non-chat plan exists
    return (
       <Card className="w-full max-w-md text-center">
            <CardHeader className="pb-2">
                <Crown className="mx-auto h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold">Upgrade to Chat</h3>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">Unlock direct chat with Natalie by choosing a plan that fits your growth needs.</p>
                <Button asChild>
                    <Link href="/#pricing">
                        View Pricing Plans
                    </Link>
                </Button>
            </CardContent>
        </Card>
    )
  }

  return (
      <section className="flex flex-col lg:flex-row gap-12 items-center py-16 sm:py-24 section-with-text">
        <div className="flex flex-col gap-6 items-center lg:items-start text-center lg:text-left mb-24 lg:mb-0 text-container">
          <h1 className="text-4xl md:text-6xl font-bold hero-heading">
            Turn Your Vision into a{' '}
            <span className="bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
              Thriving Business
            </span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Meet Natalie, your personal business strategist. Get personalized, data-driven advice 24/7 to launch, grow, and scale your venture. Let's build your success story, together.
          </p>
          <ul className="space-y-2 text-muted-foreground self-center lg:self-start">
            <li className="flex items-center gap-2 checklist-item"><Check className="w-5 h-5 text-primary flex-shrink-0" /> <span>Transform your interests into profitable ventures</span></li>
            <li className="flex items-center gap-2 checklist-item"><Check className="w-5 h-5 text-primary flex-shrink-0" /> <span>Drive customer acquisition and revenue growth</span></li>
            <li className="flex items-center gap-2 checklist-item"><Check className="w-5 h-5 text-primary flex-shrink-0" /> <span>Develop sustainable passive income streams</span></li>
            <li className="flex items-center gap-2 checklist-item"><Check className="w-5 h-5 text-primary flex-shrink-0" /> <span>Receive proven, tailor-made business strategies</span></li>
          </ul>
          <div className="flex gap-4">
            <Button size="lg" asChild>
                <Link href="/login">
                    <Phone className="mr-2" />
                    Consult Natalie
                </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
                <Link href="/#pricing">See Plans</Link>
            </Button>
           </div>
        </div>
        <div className="relative flex flex-col items-center justify-center gap-4 w-full lg:w-auto">
            <div className="w-full max-w-md overflow-hidden rounded-lg shadow-2xl shadow-primary/20">
              <Image
                  src="/natalie.jpg"
                  alt="Natalie - InFlowCash Business Strategist"
                  width={600}
                  height={800}
                  className="object-cover w-full h-auto"
                  data-ai-hint="woman business professional"
                  priority
                />
            </div>
            <div className="text-center mt-4">
              <p className="text-lg font-semibold text-accent">Natalie Sterling</p>
              <p className="text-sm text-muted-foreground">Your Personal Business Strategist</p>
            </div>
             <div id="chat" className="w-full mt-4">
              {renderChatWidget()}
            </div>
        </div>
      </section>
  );
}
