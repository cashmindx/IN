
'use client';

import { Suspense } from 'react';
import { PaymentSuccessContent } from '@/components/payment-success-content';

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen bg-background text-foreground"><div className="text-lg">Loading payment details...</div></div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
