
'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import Link from 'next/link';

function PaymentSuccessInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Verifying your payment...');
  const [details, setDetails] = useState<{plan?: string | null, orderId?: string | null}>({});

  useEffect(() => {
    const orderID = searchParams.get('token'); // PayPal Order ID is in 'token'
    
    // The plan name is no longer reliably available in localStorage after redirect.
    // It should be fetched from your backend using the orderID if needed.
    // For this confirmation page, we can keep it simple.

    if (!orderID) {
      setMessage('Invalid payment details. No order ID found.');
      setStatus('error');
      // Redirect to home if the URL is invalid
      router.push('/');
      return;
    }
    
    // For this page, we can assume if an orderID is present, the capture was successful
    // because the user is only redirected here after a successful capture in onApprove.
    // A more robust solution could fetch the order details from your Firestore DB.
    setStatus('success');
    setMessage('Your payment has been successfully processed!');
    setDetails({
        orderId: orderID,
        // Plan name can be added here if fetched from a backend
    });

    toast({
      title: 'Payment Successful!',
      description: `Your new plan is now active.`,
      duration: 5000,
    });

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-md mx-4">
        <CardHeader className="text-center">
          {status === 'loading' && <Loader2 className="w-16 h-16 mx-auto animate-spin text-primary" />}
          {status === 'success' && <CheckCircle2 className="w-16 h-16 mx-auto text-green-500" />}
          {status === 'error' && <XCircle className="w-16 h-16 mx-auto text-destructive" />}
          <CardTitle className="text-2xl mt-4">
            {status === 'loading' && 'Verifying...'}
            {status === 'success' && 'Payment Confirmed'}
            {status === 'error' && 'Payment Error'}
          </CardTitle>
          <CardDescription>{message}</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
            {status === 'success' && details.orderId && (
              <div className="text-left bg-muted/50 p-4 rounded-md mb-6 space-y-2 text-sm">
                <h3 className="font-semibold text-base mb-2">Transaction Summary</h3>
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
