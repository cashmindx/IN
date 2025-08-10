
'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import Link from 'next/link';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { app } from '@/lib/firebase';

function PaymentSuccessInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Finalizing your payment...');
  const [details, setDetails] = useState<{plan?: string | null, orderId?: string | null}>({});

  useEffect(() => {
    const orderID = searchParams.get('token'); // PayPal Order ID is in 'token' from the redirect
    const planName = searchParams.get('plan');

    if (!orderID || !planName) {
      setMessage('Invalid payment details. No order ID found.');
      setStatus('error');
      toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not verify payment due to missing information.',
      });
      // Redirect to home if the URL is invalid to avoid user confusion
      router.push('/');
      return;
    }

    const captureUserOrder = async () => {
        try {
            const functions = getFunctions(app);
            // Ensure you have a 'captureOrder' callable function in your Firebase backend
            const captureOrder = httpsCallable(functions, 'captureOrder');
            const result: any = await captureOrder({ orderID, planName });

            if (result.data.success) {
                setStatus('success');
                setMessage('Your payment has been successfully processed!');
                setDetails({
                    orderId: orderID,
                    plan: planName
                });
                toast({
                  title: 'Payment Successful!',
                  description: `Your ${planName} plan is now active.`,
                  duration: 5000,
                });
            } else {
                throw new Error(result.data.message || 'Failed to capture payment.');
            }

        } catch (error: any) {
            console.error('Capture error:', error);
            setStatus('error');
            // Provide a user-friendly error message from the backend if available
            const errorMessage = error.details?.message || error.message || 'An error occurred while finalizing your payment.';
            setMessage(errorMessage);
            toast({
                variant: 'destructive',
                title: 'Payment Failed',
                description: 'We were unable to finalize your transaction. Please contact support.',
            });
        }
    };

    captureUserOrder();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-md mx-4">
        <CardHeader className="text-center">
          {status === 'loading' && <Loader2 className="w-16 h-16 mx-auto animate-spin text-primary" />}
          {status === 'success' && <CheckCircle2 className="w-16 h-16 mx-auto text-green-500" />}
          {status === 'error' && <XCircle className="w-16 h-16 mx-auto text-destructive" />}
          <CardTitle className="text-2xl mt-4">
            {status === 'loading' && 'Finalizing...'}
            {status === 'success' && 'Payment Confirmed'}
            {status === 'error' && 'Payment Error'}
          </CardTitle>
          <CardDescription>{message}</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
            {status === 'success' && (
              <div className="text-left bg-muted/50 p-4 rounded-md mb-6 space-y-2 text-sm">
                <h3 className="font-semibold text-base mb-2">Transaction Summary</h3>
                 {details.plan && <p><strong>Plan:</strong> {details.plan}</p>}
                <p><strong>Order ID:</strong> <span className="break-all">{details.orderId}</span></p>
                <p className="text-xs text-muted-foreground pt-2">A full receipt has been sent to your email address on file with PayPal.</p>
              </div>
            )}
            {status !== 'loading' && (
                <Button asChild>
                    <Link href="/">Return to Homepage</Link>
                </Button>
            )}
        </CardContent>
      </Card>
    </div>
  );
}


export function PaymentSuccessContent() {
    return (
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading payment details...</div>}>
            <PaymentSuccessInner />
        </Suspense>
    )
}
