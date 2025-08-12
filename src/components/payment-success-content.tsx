
'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle, Loader2 } from 'lucide-react';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { add } from 'date-fns';

export function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const [orderDetails, setOrderDetails] = useState<{ orderID: string | null; plan: string | null }>({
    orderID: null,
    plan: null,
  });

  useEffect(() => {
    // For hosted buttons, PayPal doesn't return orderID in the URL.
    // We'll rely on the custom data we can pass through.
    const plan = searchParams.get('plan');
    const orderID = searchParams.get('orderID') ?? 'N/A (Hosted Button)';


    if (!plan) {
      setError('Could not retrieve your plan details. Please check your account for transaction status or contact support.');
      setIsLoading(false);
      return;
    }
    
    setOrderDetails({ orderID, plan });
      
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        try {
          const startDate = new Date();
          const endDate = add(startDate, { days: 30 });
          // Save subscription to Firestore
          await setDoc(doc(db, 'subscriptions', user.uid), {
            plan: plan,
            orderId: orderID,
            userId: user.uid,
            status: 'active',
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
            freeSessionUsed: true, // Mark free session as used/irrelevant for paid plans
          }, { merge: true }); // Use merge to update existing doc or create if not exists
          toast({ title: "Success", description: "Your subscription has been activated!" });
        } catch (firestoreError: any) {
          console.error("Error saving subscription to Firestore:", firestoreError);
          setError("Your payment was successful, but we couldn't activate your subscription. Please contact support.");
          toast({ variant: "destructive", title: "Activation Error", description: "Could not activate your subscription. Please contact support." });
        }
      } else {
         setError("You are not logged in. Please log in to activate your subscription.");
         toast({ variant: "destructive", title: "Authentication Error", description: "Please log in to activate your subscription." });
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
    
  }, [searchParams, toast]);

  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-grow flex items-center justify-center container mx-auto px-4">
        <Card className="w-full max-w-lg text-center shadow-lg">
          <CardHeader>
            <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
               <CheckCircle className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="text-3xl mt-4">Payment Successful!</CardTitle>
            <CardDescription>Thank you for your purchase.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isLoading && (
              <div className="flex justify-center items-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-4">Activating your plan...</span>
              </div>
            )}
            {error && <p className="text-destructive p-4 bg-destructive/10 rounded-md">{error}</p>}
            {!isLoading && !error && (
              <div className="text-left bg-muted p-4 rounded-lg space-y-2">
                <p>
                  <strong>Plan:</strong> {orderDetails.plan}
                </p>
                <p>
                  <strong>Order ID:</strong> <span className="text-xs">{orderDetails.orderID}</span>
                </p>
                <p className="text-sm text-muted-foreground pt-2">
                  Your plan has been activated. You can now access your new features. A confirmation has been sent to your email.
                </p>
              </div>
            )}
            <Button asChild className="w-full mt-6">
              <Link href="/">Return to Homepage</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
      <SiteFooter />
    </div>
  );
}
