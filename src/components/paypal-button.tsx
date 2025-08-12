
'use client';

import React, { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

interface PayPalButtonProps {
  hostedButtonId: string;
}

export function PayPalButton({ hostedButtonId }: PayPalButtonProps) {
  const router = useRouter();
  const paypalContainerRef = useRef<HTMLDivElement | null>(null);
  const isRendered = useRef(false);

  useEffect(() => {
    if (!hostedButtonId) {
      console.error("PayPal hostedButtonId is missing.");
      return;
    }
    
    const renderButton = () => {
      const container = paypalContainerRef.current;
      if (container && !isRendered.current && window.paypal && window.paypal.HostedButtons) {
        isRendered.current = true;
        const planNameMap: { [key: string]: string } = {
          "EBFCWEZT9LS9L": "Starter",
          "78KPB8LCKPCY8": "Growth",
          "5WC4B29XV8YYL": "VIP",
        };
        const planName = planNameMap[hostedButtonId] || "Unknown Plan";

        window.paypal.HostedButtons({
          hostedButtonId: hostedButtonId,
          onApprove: (data: { orderID: string }) => {
            router.push(`/payment-success?orderID=${data.orderID}&plan=${encodeURIComponent(planName)}`);
          },
        }).render(container).catch((err: any) => {
            console.error("PayPal render error:", err);
            isRendered.current = false; // Allow re-render on error
        });
      }
    };
    
    const script = document.querySelector('script[src*="paypal.com/sdk/js"]');
    
    if (window.paypal && window.paypal.HostedButtons) {
      renderButton();
    } else if (script) {
      const loadListener = () => renderButton();
      script.addEventListener('load', loadListener);
      return () => {
        script.removeEventListener('load', loadListener);
      };
    }
    
  }, [hostedButtonId, router]);

  return <div ref={paypalContainerRef} className="w-full min-h-[44px] relative" id={`paypal-button-container-${hostedButtonId}`}></div>;
}
