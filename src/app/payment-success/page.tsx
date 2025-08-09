
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { functions } from '@/lib/firebase';
import { httpsCallable } from 'firebase/functions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const { toast } = useToast();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const plan = searchParams.get('plan');
    const paymentId = searchParams.get('paymentId');
    const PayerID = search_params.get('PayerID');
    const planAmount = search_params.get('amount');

    if (user && plan && paymentId && PayerID && planAmount) {
      const processPayment = async () => {
        try {
          const paypalPaymentSuccess = httpsCallable(functions, 'paypalPaymentSuccess');
          
          const expires = new Date();
          expires.setMonth(expires.getMonth() + 1);

          await paypalPaymentSuccess({
            uid: user.uid,
            plan: plan,
            expires: expires.toISOString(),
            paymentId: paymentId,
            payerId: PayerID,
            amount: planAmount,
          });

          setStatus('success');
        } catch (err: any) {
          console.error("Payment processing error:", err);
          setError(err.message || 'An unknown error occurred during payment processing.');
          setStatus('error');
          toast({
            variant: 'destructive',
            title: 'Payment Failed',
            description: 'There was an issue processing your payment. Please contact support.',
          });
        }
      };
      processPayment();
    } else if(!user) {
        // waiting for user to be available
    }
    else {
      setError('Invalid payment details in URL. Please try the checkout process again.');
      setStatus('error');
    }
  }, [searchParams, user, router, toast]);

  if (status === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center text-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary mb-4" />
        <h1 className="text-2xl font-bold">Processing Your Payment...</h1>
        <p className="text-muted-foreground">Please do not close this window.</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="flex flex-col items-center justify-center text-center">
        <XCircle className="h-16 w-16 text-destructive mb-4" />
        <h1 className="text-2xl font-bold">Payment Failed</h1>
        <p className="text-destructive-foreground bg-destructive/80 p-3 rounded-md my-4">{error}</p>
        <Button asChild>
          <Link href="/#pricing">Return to Pricing</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
      <h1 className="text-2xl font-bold">Payment Successful!</h1>
      <p className="text-muted-foreground mb-6">Your plan has been upgraded. Welcome to Pro!</p>
      <Button asChild>
        <Link href="/">Go to Dashboard</Link>
      </Button>
    </div>
  );
}


export default function PaymentSuccessPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <Suspense fallback={<div>Loading...</div>}>
                <PaymentSuccessContent />
            </Suspense>
        </div>
    )
}
