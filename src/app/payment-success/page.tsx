
'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import Link from 'next/link';

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Processing your payment...');

  useEffect(() => {
    const orderID = searchParams.get('token');
    const planName = localStorage.getItem('selectedPlan');

    if (!orderID || !planName) {
      setMessage('Invalid payment details. Please try again.');
      setStatus('error');
      router.push('/#pricing');
      return;
    }

    const processPayment = async () => {
      try {
        const functions = getFunctions();
        const paypalPaymentSuccess = httpsCallable(functions, 'paypalPaymentSuccess');
        
        await paypalPaymentSuccess({ orderID, planName });

        toast({
          title: 'Payment Successful!',
          description: `Your subscription to the ${planName} is now active.`,
        });
        setMessage(`Your purchase was successful! Welcome to the ${planName}.`);
        setStatus('success');
        localStorage.removeItem('selectedPlan');
      } catch (error: any) {
        console.error('Payment capture failed:', error);
        toast({
          variant: 'destructive',
          title: 'Payment Failed',
          description: error.message || 'There was an issue processing your payment. Please contact support.',
        });
        setMessage('There was an error processing your payment. Please contact support.');
        setStatus('error');
      }
    };

    processPayment();
  }, [searchParams, router, toast]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-md mx-4 text-center">
        <CardHeader>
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
        <CardContent>
            <Button asChild>
                <Link href="/">Return to Homepage</Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
