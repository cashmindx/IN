
'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import Link from 'next/link';
import { app } from '@/lib/firebase';

export function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Processing your payment...');
  const [details, setDetails] = useState<any>(null);

  useEffect(() => {
    const orderID = searchParams.get('token'); // This is the PayPal Order ID
    const planName = localStorage.getItem('selectedPlan');

    if (!orderID) {
      setMessage('Invalid payment details. No order ID found.');
      setStatus('error');
      router.push('/#pricing');
      return;
    }
     if (!planName) {
      setMessage('Could not determine the purchased plan. Please check your account or contact support.');
      // We can still try to capture, but the details might be incomplete.
    }


    const capturePayment = async () => {
      try {
        const functions = getFunctions(app);
        const captureOrder = httpsCallable(functions, 'captureOrder');
        
        const result: any = await captureOrder({ orderID, planName: planName || 'Unknown Plan' });

        if (result.data.success) {
            const capturedPlan = result.data.captureDetails?.plan || planName;
            toast({
              title: 'Payment Successful!',
              description: `Your subscription to the ${capturedPlan} plan is now active.`,
            });
            setMessage(`Your purchase of the ${capturedPlan} plan was successful!`);
            setStatus('success');
            setDetails(result.data.captureDetails); 
            localStorage.removeItem('selectedPlan');
        } else {
             throw new Error(result.data.message || 'An unknown error occurred during payment capture.');
        }
      } catch (error: any) {
        console.error('Payment capture failed:', error);
        const errorMessage = error.details?.message || error.message || 'There was an issue capturing your payment. Please contact support.';
        toast({
          variant: 'destructive',
          title: 'Payment Failed',
          description: errorMessage,
        });
        setMessage(errorMessage);
        setStatus('error');
      }
    };

    capturePayment();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-md mx-4">
        <CardHeader className="text-center">
          {status === 'loading' && <Loader2 className="w-16 h-16 mx-auto animate-spin text-primary" />}
          {status === 'success' && <CheckCircle2 className="w-16 h-16 mx-auto text-green-500" />}
          {status === 'error' && <XCircle className="w-16 h-16 mx-auto text-destructive" />}
          <CardTitle className="text-2xl mt-4">
            {status === 'loading' && 'Processing...'}
            {status === 'success' && 'Payment Successful'}
            {status === 'error' && 'Payment Failed'}
          </CardTitle>
          <CardDescription>{message}</CardDescription>
        </CardHeader>
        <CardContent className="text-center">
            {status === 'success' && details && (
              <div className="text-left bg-muted/30 p-4 rounded-md mb-6 space-y-2 text-sm">
                <h3 className="font-semibold text-base mb-2">Transaction Details</h3>
                {details.plan && <p><strong>Plan:</strong> {details.plan}</p>}
                {details.amount && <p><strong>Amount:</strong> {details.amount}</p>}
                {details.orderId && <p><strong>Order ID:</strong> {details.orderId}</p>}
                {details.payerEmail && <p><strong>Email:</strong> {details.payerEmail}</p>}
                
                {details.paymentMethod === 'card' && details.cardBrand && (
                    <p><strong>Payment Method:</strong> {details.cardBrand} ending in {details.cardLast4}</p>
                )}
                {details.paymentMethod === 'paypal' && (
                    <p><strong>Payment Method:</strong> PayPal</p>
                )}
                 {details.paymentMethod && details.paymentMethod !== 'card' && details.paymentMethod !== 'paypal' && (
                    <p><strong>Payment Method:</strong> {details.paymentMethod.charAt(0).toUpperCase() + details.paymentMethod.slice(1)}</p>
                )}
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
