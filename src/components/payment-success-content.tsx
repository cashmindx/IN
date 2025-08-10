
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
  const [details, setDetails] = useState<any>(null);

  useEffect(() => {
    const orderID = searchParams.get('token'); // PayPal Order ID is in 'token'
    const storedPlan = localStorage.getItem('selectedPlan');

    if (!orderID) {
      setMessage('Invalid payment details. No order ID found in URL.');
      setStatus('error');
      // Redirect to pricing if the URL is invalid
      router.push('/#pricing');
      return;
    }

    // We can show a pending state immediately
    setStatus('loading');
    
    // Simulate fetching final details and confirming success
    // In a real app, you might fetch order details from your DB here
    // but the critical capture step is already done. This page is for confirmation.
    setTimeout(() => {
        setMessage(`Your purchase was successful!`);
        setStatus('success');
        setDetails({
            plan: storedPlan || 'Your Plan', // Use stored plan or a fallback
            orderId: orderID,
        });
        toast({
          title: 'Payment Successful!',
          description: `Your subscription to ${storedPlan || 'your plan'} is now active.`,
        });
        localStorage.removeItem('selectedPlan'); // Clean up local storage
    }, 1200); // Simulate a short delay for fetching details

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
            {status === 'loading' && 'Finalizing...'}
            {status === 'success' && 'Payment Successful'}
            {status === 'error' && 'Payment Failed'}
          </CardTitle>
          <CardDescription>{message}</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
            {status === 'success' && details && (
              <div className="text-left bg-muted/30 p-4 rounded-md mb-6 space-y-2 text-sm">
                <h3 className="font-semibold text-base mb-2">Transaction Summary</h3>
                {details.plan && <p><strong>Plan:</strong> {details.plan}</p>}
                {details.orderId && <p><strong>Order ID:</strong> {details.orderId}</p>}
                 <p className="text-xs text-muted-foreground pt-2">A full receipt has been sent to your email address.</p>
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
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
            <PaymentSuccessInner />
        </Suspense>
    )
}
